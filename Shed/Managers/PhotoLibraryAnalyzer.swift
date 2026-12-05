import Foundation
import Photos
import CryptoKit
import Vision
import UIKit
import os

struct AssetGroup: Identifiable {
    let id = UUID()
    let assets: [GalleryAsset]
}

actor PhotoLibraryAnalyzer {
    
    private let logger = Logger(subsystem: "com.priyanshunamdev.shed", category: "PhotoLibraryAnalyzer")
    /// Cleared after the first Vision failure, so the rest of the scan uses thumbnail fingerprints
    private var visionAvailable = true
    
    // MARK: - Photos
    func fetchPhotos() -> [GalleryAsset] {
        let options = PHFetchOptions()
        options.includeHiddenAssets = false
        options.sortDescriptors = [NSSortDescriptor(key: "creationDate", ascending: false)]
        
        let result = PHAsset.fetchAssets(with: .image, options: options)
        var assets: [GalleryAsset] = []
        for i in 0..<result.count {
            let asset = result.object(at: i)
            assets.append(GalleryAsset(asset: asset, fileSize: getFileSize(for: asset)))
        }
        return assets
    }
    
    // MARK: - Screenshots
    func fetchScreenshots() -> [GalleryAsset] {
        let options = PHFetchOptions()
        options.includeHiddenAssets = false
        options.predicate = NSPredicate(format: "(mediaSubtype & %d) != 0", PHAssetMediaSubtype.photoScreenshot.rawValue)
        options.sortDescriptors = [NSSortDescriptor(key: "creationDate", ascending: false)]
        
        let result = PHAsset.fetchAssets(with: .image, options: options)
        var assets: [GalleryAsset] = []
        for i in 0..<result.count {
            let asset = result.object(at: i)
            assets.append(GalleryAsset(asset: asset, fileSize: getFileSize(for: asset)))
        }
        return assets
    }
    
    // MARK: - Videos
    func fetchVideos() -> [GalleryAsset] {
        let options = PHFetchOptions()
        options.includeHiddenAssets = false
        options.sortDescriptors = [NSSortDescriptor(key: "creationDate", ascending: false)]
        
        let result = PHAsset.fetchAssets(with: .video, options: options)
        var assets: [GalleryAsset] = []
        for i in 0..<result.count {
            let asset = result.object(at: i)
            assets.append(GalleryAsset(asset: asset, fileSize: getFileSize(for: asset)))
        }
        return assets
    }
    
    // MARK: - Large Videos
    func fetchLargeVideos() -> [GalleryAsset] {
        let options = PHFetchOptions()
        options.includeHiddenAssets = false
        let result = PHAsset.fetchAssets(with: .video, options: options)
        
        var assetsWithSizes: [GalleryAsset] = []
        for i in 0..<result.count {
            let asset = result.object(at: i)
            let size = getFileSize(for: asset)
            if size >= MediaCategory.largeVideoThreshold {
                assetsWithSizes.append(GalleryAsset(asset: asset, fileSize: size))
            }
        }
        
        assetsWithSizes.sort { $0.fileSize > $1.fileSize }
        return assetsWithSizes
    }
    
    // MARK: - Exact Duplicates
    func findExactDuplicates(mediaType: PHAssetMediaType) async -> [AssetGroup] {
        let options = PHFetchOptions()
        options.includeHiddenAssets = false
        let result = PHAsset.fetchAssets(with: mediaType, options: options)
        
        var candidateGroups: [String: [PHAsset]] = [:]
        
        let dateFormatter = DateFormatter()
        dateFormatter.dateFormat = "yyyy-MM-dd-HH-mm-ss"
        
        for i in 0..<result.count {
            let asset = result.object(at: i)
            let dateStr = asset.creationDate != nil ? dateFormatter.string(from: asset.creationDate!) : "nodate"
            let key = "\(dateStr)_\(asset.pixelWidth)x\(asset.pixelHeight)"
            candidateGroups[key, default: []].append(asset)
        }
        
        var duplicateGroups: [AssetGroup] = []
        let candidates = candidateGroups.values.filter { $0.count > 1 }
        
        let imageManager = PHImageManager.default()
        let requestOptions = PHImageRequestOptions()
        requestOptions.isSynchronous = true
        requestOptions.isNetworkAccessAllowed = true
        requestOptions.deliveryMode = .highQualityFormat
        
        for group in candidates {
            var hashDict: [String: [PHAsset]] = [:]
            
            for asset in group {
                var hashValue = UUID().uuidString
                if mediaType == .image {
                    imageManager.requestImageDataAndOrientation(for: asset, options: requestOptions) { data, _, _, _ in
                        if let data = data {
                            let hash = SHA256.hash(data: data)
                            hashValue = hash.compactMap { String(format: "%02x", $0) }.joined()
                        }
                    }
                } else if let videoHash = await contentHash(ofVideo: asset) {
                    hashValue = videoHash
                }
                hashDict[hashValue, default: []].append(asset)
            }
            
            for (_, matches) in hashDict where matches.count > 1 {
                let wrapped = matches.map { GalleryAsset(asset: $0, fileSize: getFileSize(for: $0)) }
                duplicateGroups.append(AssetGroup(assets: wrapped))
            }
        }
        
        return duplicateGroups
    }
    
    /// SHA-256 of the video's file, streamed in chunks so large videos never sit fully in memory.
    /// Returns nil when the file can't be read locally (e.g. iCloud-only), so the asset is never
    /// grouped as a duplicate on weak evidence.
    private func contentHash(ofVideo asset: PHAsset) async -> String? {
        let resources = PHAssetResource.assetResources(for: asset)
        guard let resource = resources.first(where: { $0.type == .fullSizeVideo })
                ?? resources.first(where: { $0.type == .video }) else { return nil }
        
        let options = PHAssetResourceRequestOptions()
        options.isNetworkAccessAllowed = false
        let hasher = StreamingHasher()
        
        return await withCheckedContinuation { continuation in
            PHAssetResourceManager.default().requestData(for: resource, options: options, dataReceivedHandler: { chunk in
                hasher.update(chunk)
            }, completionHandler: { error in
                continuation.resume(returning: error == nil ? hasher.finalize() : nil)
            })
        }
    }
    
    // MARK: - Similar Photos
    func findSimilarPhotos() -> [AssetGroup] {
        let options = PHFetchOptions()
        options.includeHiddenAssets = false
        let result = PHAsset.fetchAssets(with: .image, options: options)
        
        var buckets: [String: [PHAsset]] = [:]
        let dateFormatter = DateFormatter()
        dateFormatter.dateFormat = "yyyy-MM-dd"
        
        for i in 0..<result.count {
            let asset = result.object(at: i)
            // Filtered here, not by predicate: PhotoKit mistranslates "(mediaSubtype & x) == 0" and returned 1 of 35 photos
            if asset.mediaSubtypes.contains(.photoScreenshot) { continue }
            let ratio = asset.pixelHeight > 0 ? (Double(asset.pixelWidth) / Double(asset.pixelHeight)) : 1.0
            let ratioStr = String(format: "%.2f", ratio)
            let dateStr = asset.creationDate != nil ? dateFormatter.string(from: asset.creationDate!) : "nodate"
            let bucketKey = "\(dateStr)_\(ratioStr)"
            buckets[bucketKey, default: []].append(asset)
        }
        
        let validBuckets = buckets.values.filter { $0.count > 1 }
        var similarGroups: [AssetGroup] = []
        var unreadable = 0
        
        for bucket in validBuckets {
            var fingerprints: [(PHAsset, Fingerprint)] = []
            
            for asset in bucket {
                if let fingerprint = fingerprint(for: asset) {
                    fingerprints.append((asset, fingerprint))
                } else {
                    unreadable += 1
                }
            }
            
            var processed = Set<String>()
            for i in 0..<fingerprints.count {
                let a1 = fingerprints[i]
                if processed.contains(a1.0.localIdentifier) { continue }
                
                var currentGroup = [a1.0]
                processed.insert(a1.0.localIdentifier)
                
                for j in (i + 1)..<fingerprints.count {
                    let a2 = fingerprints[j]
                    if processed.contains(a2.0.localIdentifier) { continue }
                    
                    if a1.1.isSimilar(to: a2.1) {
                        currentGroup.append(a2.0)
                        processed.insert(a2.0.localIdentifier)
                    }
                }
                
                if currentGroup.count > 1 {
                    let wrapped = currentGroup.map { GalleryAsset(asset: $0, fileSize: getFileSize(for: $0)) }
                    similarGroups.append(AssetGroup(assets: wrapped))
                }
            }
        }
        
        if unreadable > 0 {
            logger.error("Similar Photos left out \(unreadable) photos with no readable thumbnail")
        }
        return similarGroups
    }
    
    /// Vision's feature print, or a thumbnail fingerprint once Vision can't run (the iOS Simulator fails with
    /// "Failed to create espresso context", and forcing the CPU there returns the same print for every image).
    private func fingerprint(for asset: PHAsset) -> Fingerprint? {
        guard let image = fingerprintImage(for: asset) else { return nil }
        
        if visionAvailable {
            let request = VNGenerateImageFeaturePrintRequest()
            request.revision = VNGenerateImageFeaturePrintRequestRevision2 // Pinned: the threshold depends on its distance scale
            do {
                try VNImageRequestHandler(cgImage: image).perform([request])
                if let print = request.results?.first { return .featurePrint(print) }
            } catch {
                visionAvailable = false
                logger.error("Vision feature prints unavailable, comparing thumbnails instead: \(error.localizedDescription)")
            }
        }
        return Fingerprint(thumbnailOf: image)
    }
    
    /// A ~256 px image of the photo. The cached fast thumbnail can be missing (PHPhotosError 3303) or much smaller
    /// than asked, which skews distances, so fall back to a high-quality render at the same size.
    private func fingerprintImage(for asset: PHAsset) -> CGImage? {
        func request(_ deliveryMode: PHImageRequestOptionsDeliveryMode) -> CGImage? {
            let options = PHImageRequestOptions()
            options.isSynchronous = true
            options.isNetworkAccessAllowed = true
            options.deliveryMode = deliveryMode
            options.resizeMode = .fast
            var image: CGImage?
            PHImageManager.default().requestImage(for: asset, targetSize: CGSize(width: 256, height: 256), contentMode: .aspectFit, options: options) { result, _ in
                image = result?.cgImage
            }
            return image
        }
        
        if let image = request(.fastFormat), max(image.width, image.height) >= 192 { return image }
        return request(.highQualityFormat)
    }
    
    // MARK: - Helpers
    func calculateTotalLibrarySize() -> Int64 {
        let options = PHFetchOptions()
        options.includeHiddenAssets = false
        let allAssets = PHAsset.fetchAssets(with: options)
        var totalSize: Int64 = 0
        for i in 0..<allAssets.count {
            let asset = allAssets.object(at: i)
            let resources = PHAssetResource.assetResources(for: asset)
            if let primary = resources.first(where: { $0.type == .video || $0.type == .photo }) ?? resources.first {
                totalSize += (primary.value(forKey: "fileSize") as? Int64) ?? 0
            }
        }
        return totalSize
    }
    
    private func getFileSize(for asset: PHAsset) -> Int64 {
        let resources = PHAssetResource.assetResources(for: asset)
        if let primary = resources.first(where: { $0.type == .video || $0.type == .photo }) ?? resources.first {
            return (primary.value(forKey: "fileSize") as? Int64) ?? 0
        }
        return 0
    }
}

/// What look-alike photos are compared by. Thresholds were measured on burst frames vs. different scenes:
/// feature prints put bursts 0.13–0.24 apart and the closest unrelated pair 0.73 (two different waterfalls 0.74);
/// thumbnails put bursts 0.11–0.53 apart and those waterfalls 1.38.
nonisolated private enum Fingerprint {
    /// Vision feature print, revision 2: unit-length vectors, distances 0 to ~1.4
    case featurePrint(VNFeaturePrintObservation)
    /// 8×8 RGB thumbnail, zero mean and unit length: distances 0 to 2. Used only where Vision can't run.
    case thumbnail([Float])
    
    static let featurePrintThreshold: Float = 0.45
    static let thumbnailThreshold: Float = 0.6
    
    func isSimilar(to other: Fingerprint) -> Bool {
        switch (self, other) {
        case let (.featurePrint(a), .featurePrint(b)):
            var distance: Float = 0
            guard (try? a.computeDistance(&distance, to: b)) != nil else { return false }
            return distance < Self.featurePrintThreshold
        case let (.thumbnail(a), .thumbnail(b)):
            let distance = zip(a, b).reduce(Float(0)) { $0 + ($1.0 - $1.1) * ($1.0 - $1.1) }.squareRoot()
            return distance < Self.thumbnailThreshold
        default:
            return false
        }
    }
    
    /// Shrinks the image to 8×8 and removes its overall brightness, so only layout and colour count.
    init?(thumbnailOf image: CGImage) {
        let side = 8
        var pixels = [UInt8](repeating: 0, count: side * side * 4)
        let drawn = pixels.withUnsafeMutableBytes { buffer -> Bool in
            guard let context = CGContext(data: buffer.baseAddress, width: side, height: side, bitsPerComponent: 8, bytesPerRow: side * 4, space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue) else { return false }
            context.interpolationQuality = .high
            context.draw(image, in: CGRect(x: 0, y: 0, width: side, height: side))
            return true
        }
        guard drawn else { return nil }
        
        var vector: [Float] = []
        vector.reserveCapacity(side * side * 3)
        for i in stride(from: 0, to: pixels.count, by: 4) {
            vector += [Float(pixels[i]), Float(pixels[i + 1]), Float(pixels[i + 2])]
        }
        let mean = vector.reduce(0, +) / Float(vector.count)
        vector = vector.map { $0 - mean }
        let length = vector.reduce(0) { $0 + $1 * $1 }.squareRoot()
        self = .thumbnail(length > 0 ? vector.map { $0 / length } : vector)
    }
}

/// PhotoKit delivers resource chunks serially, so a plain box around SHA256 is safe to share with its callbacks.
private final class StreamingHasher: @unchecked Sendable {
    private var hasher = SHA256()
    
    func update(_ data: Data) {
        hasher.update(data: data)
    }
    
    func finalize() -> String {
        hasher.finalize().map { String(format: "%02x", $0) }.joined()
    }
}
