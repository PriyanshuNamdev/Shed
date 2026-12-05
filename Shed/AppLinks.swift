import Foundation

/// Web pages the app links to, served by GitHub Pages from docs/. App Review requires a privacy policy link inside the app.
enum AppLinks {
    static let privacyPolicy = URL(string: "https://priyanshunamdev.github.io/Shed/privacy.html")!
    static let support = URL(string: "https://priyanshunamdev.github.io/Shed/support.html")!

    /// "1.0 (1)", read from the bundle so it always matches the build
    static var version: String {
        let info = Bundle.main.infoDictionary
        let version = info?["CFBundleShortVersionString"] as? String ?? "–"
        let build = info?["CFBundleVersion"] as? String ?? "–"
        return "\(version) (\(build))"
    }
}
