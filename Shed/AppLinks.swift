import Foundation

#warning("Replace the placeholder privacy policy and support URLs in AppLinks.swift before submitting to the App Store")

/// Web pages the app links to. App Review requires a privacy policy link inside the app.
enum AppLinks {
    static let privacyPolicy = URL(string: "https://example.com/shed/privacy")!
    static let support = URL(string: "https://example.com/shed/support")!

    /// "1.0 (1)", read from the bundle so it always matches the build
    static var version: String {
        let info = Bundle.main.infoDictionary
        let version = info?["CFBundleShortVersionString"] as? String ?? "–"
        let build = info?["CFBundleVersion"] as? String ?? "–"
        return "\(version) (\(build))"
    }
}
