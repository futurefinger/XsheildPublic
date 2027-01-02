/**
 * Kavaxor Antivirus — Official Website Configuration
 * Single Source of Truth for product metadata, downloads, and specifications.
 * Owner: Future Finger Technologies | New Delhi, Delhi, India
 */

const KAVAXOR_CONFIG = {
    productName: "Kavaxor Antivirus",
    brandName: "Kavaxor",
    tagline: "Your Digital World. Protected by Kavaxor.",
    subTagline: "Smart Security. Strong Protection. Complete Confidence.",
    description: "Kavaxor Antivirus helps protect your digital environment with security tools designed to detect threats, scan files, and help safeguard your Windows computer.",
    
    // Release Metadata
    version: "3.0.4",
    tag: "v3.0.4",
    releaseDate: "January 1, 2027",
    
    // Installer Specifications
    installerName: "KAVAXOR_Setup.exe",
    installerSize: "52.9 MB",
    installerSizeBytes: 55471832,
    downloadUrl: "https://github.com/futurefinger/XsheildPublic/releases/download/v3.0.4/KAVAXOR_Setup.exe",
    portableName: "KAVAXOR_Portable.zip",
    portableSize: "52.8 MB",
    portableUrl: "https://github.com/futurefinger/XsheildPublic/releases/download/v3.0.4/KAVAXOR_Portable.zip",
    
    // Cryptographic Checksums
    sha256: "539fd4c23e196af4d5cfe11e263ce784cc336eaacec3e8351e73cc02339c2a98",
    portableSha256: "39aadebc92ced200c183680ad4ed31f809cdccdfa185ab001c3eeedf0697e375",
    
    // Compatibility & Architecture
    windowsCompatibility: "Windows 11, Windows 10, Windows Server 2022 / 2019 (64-bit)",
    minRam: "2 GB RAM (Engine uses <25 MB)",
    minDisk: "120 MB free disk space",
    architecture: "x64 (AMD64 / Intel 64-bit)",
    
    // Publisher & Legal Information
    publisher: "Future Finger Technologies",
    publisherLocation: "New Delhi, Delhi, India",
    supportEmail: "futurefingerindia@gmail.com",
    jurisdiction: "New Delhi, Delhi, India (Indian IT Act 2000 Section 65B Compliant)",
    
    // Repository & Navigation Links
    githubRepoUrl: "https://github.com/futurefinger/XsheildPublic",
    githubReleasesUrl: "https://github.com/futurefinger/XsheildPublic/releases",
    coreRepoUrl: "https://github.com/futurefinger/XSHEILD",
    liveWebsiteUrl: "https://kavaxor.futurefingertech.com/",
    cloudApiUrl: "https://kavaxor.futurefingertech.com",
    adminPortalUrl: "https://kavaxor.futurefingertech.com/admin",
    
    // Relative Document Paths
    installationGuideUrl: "docs/installation.html",
    privacyPolicyUrl: "docs/privacy.html",
    termsUrl: "docs/terms.html",
    
    // Release Changelog
    releaseNotes: [
        "v3.0.4 AI Voice Anti-Flood Guard: Per-category speech cooldowns, single-slot dispatch, and removal of duplicate JS/Python alert speech during threat detections",
        "v3.0.4 Authenticode Trust & False-Positive Shield: WinVerifyTrust verification prevents heuristic quarantine of legitimate vendor-signed utilities",
        "v3.0.4 Zero-Stall Telemetry & Audits: Native Windows Registry firewall audits + TTL-cached IPC getters eliminate >5s dashboard waits",
        "Clean GitHub Releases + VPS CDN Distribution: Moved >50 MB setup binaries to GitHub Releases & HTTPS CDN with Microsoft WDSI submission manifest",
        "v3.0.3 USB Autorun & Worm Defense: Deep detection & neutralization for malicious autorun.inf exploits, RECYCLER/System payloads, folder-masquerade executables, nested .lnk shortcut worms, and recursive hidden victim folder recovery",
        "Zero False-Positive USB Quarantine & ReadError Guard: Fixed Clean (Cached) and transient FileNotFoundError misclassifications during USB and real-time scans",
        "v3.0.3 Stability Hotfix: Eliminated WebView2 restore deadlocks, background JS evaluation storms, and slow cold-boot cache wipes",
        "Instant Hide & Responsive Exit: Fixed hung window closing with reliable Alt+F4 double-close force exit, Shift+Click Close, Sidebar Exit button, and fail-safe Tray Exit",
        "Smart GPU & UI Watchdog Self-Healing: Auto-expiring software GPU fallback + tray-paused animations keep idle CPU & RAM minimal",
        "Global Multi-Currency Sovereign Pricing & Intelligent Country Currency Auto-Detection",
        "Ultra-Compact Sacred Meditation Sentry HUD (116x110) with 3D/4D/5D Perspective Rings & 7 Jewel Chakras",
        "Bulletproof Instant Boot Failsafe: zero-freeze startup with immediate 1s dismissal on click or keypress",
        "Resolved Startup Splash Unload Exception with seamless background system tray defense",
        "Zero-Tolerance USB Removable Media Auto-Shield with deep disinfection and autorun immunization",
        "On-Device 3-Layer Neural Zero-Day Structural Anomaly Classifier (<10ms offline execution)",
        "B2B Enterprise Fleet Management & Section 65B Cyber Compliance Certificates",
        "Viral Growth Referral Rewards (Invite 3 colleagues to unlock 6 Months Pro Free)",
        "Digitally Signed with Future Finger Technologies Authenticode Certificate"
    ],

    // Multi-Currency Sovereign Pricing Catalog (Purchasing Power Parity)
    currencyPricing: {
        INR: {
            code: "INR",
            symbol: "₹",
            name: "Indian Rupee",
            flag: "🇮🇳",
            plans: {
                pro: { price: "999", period: "/ year", label: "₹999 / year", inquiryText: "₹999 INR" },
                fleet: { price: "2,499", period: "/ year", label: "₹2,499 / year", inquiryText: "5 Licenses - ₹2,499 INR" },
                lifetime: { price: "4,999", period: "one-time", label: "₹4,999 one-time", inquiryText: "₹4,999 INR" }
            }
        },
        USD: {
            code: "USD",
            symbol: "$",
            name: "US Dollar",
            flag: "🇺🇸",
            plans: {
                pro: { price: "14.99", period: "/ year", label: "$14.99 / year", inquiryText: "$14.99 USD" },
                fleet: { price: "34.99", period: "/ year", label: "$34.99 / year", inquiryText: "5 Licenses - $34.99 USD" },
                lifetime: { price: "69.99", period: "one-time", label: "$69.99 one-time", inquiryText: "$69.99 USD" }
            }
        },
        EUR: {
            code: "EUR",
            symbol: "€",
            name: "Euro",
            flag: "🇪🇺",
            plans: {
                pro: { price: "12.99", period: "/ year", label: "€12.99 / year", inquiryText: "€12.99 EUR" },
                fleet: { price: "31.99", period: "/ year", label: "€31.99 / year", inquiryText: "5 Licenses - €31.99 EUR" },
                lifetime: { price: "64.99", period: "one-time", label: "€64.99 one-time", inquiryText: "€64.99 EUR" }
            }
        },
        GBP: {
            code: "GBP",
            symbol: "£",
            name: "British Pound",
            flag: "🇬🇧",
            plans: {
                pro: { price: "11.99", period: "/ year", label: "£11.99 / year", inquiryText: "£11.99 GBP" },
                fleet: { price: "27.99", period: "/ year", label: "£27.99 / year", inquiryText: "5 Licenses - £27.99 GBP" },
                lifetime: { price: "54.99", period: "one-time", label: "£54.99 one-time", inquiryText: "£54.99 GBP" }
            }
        },
        CAD: {
            code: "CAD",
            symbol: "C$",
            name: "Canadian Dollar",
            flag: "🇨🇦",
            plans: {
                pro: { price: "19.99", period: "/ year", label: "C$19.99 / year", inquiryText: "C$19.99 CAD" },
                fleet: { price: "44.99", period: "/ year", label: "C$44.99 / year", inquiryText: "5 Licenses - C$44.99 CAD" },
                lifetime: { price: "89.99", period: "one-time", label: "C$89.99 one-time", inquiryText: "C$89.99 CAD" }
            }
        },
        AUD: {
            code: "AUD",
            symbol: "A$",
            name: "Australian Dollar",
            flag: "🇦🇺",
            plans: {
                pro: { price: "22.99", period: "/ year", label: "A$22.99 / year", inquiryText: "A$22.99 AUD" },
                fleet: { price: "49.99", period: "/ year", label: "A$49.99 / year", inquiryText: "5 Licenses - A$49.99 AUD" },
                lifetime: { price: "99.99", period: "one-time", label: "A$99.99 one-time", inquiryText: "A$99.99 AUD" }
            }
        },
        AED: {
            code: "AED",
            symbol: "AED ",
            name: "UAE Dirham",
            flag: "🇦🇪",
            plans: {
                pro: { price: "49.99", period: "/ year", label: "AED 49.99 / year", inquiryText: "AED 49.99" },
                fleet: { price: "129.99", period: "/ year", label: "AED 129.99 / year", inquiryText: "5 Licenses - AED 129.99" },
                lifetime: { price: "259.99", period: "one-time", label: "AED 259.99 one-time", inquiryText: "AED 259.99" }
            }
        },
        SGD: {
            code: "SGD",
            symbol: "S$",
            name: "Singapore Dollar",
            flag: "🇸🇬",
            plans: {
                pro: { price: "19.99", period: "/ year", label: "S$19.99 / year", inquiryText: "S$19.99 SGD" },
                fleet: { price: "44.99", period: "/ year", label: "S$44.99 / year", inquiryText: "5 Licenses - S$44.99 SGD" },
                lifetime: { price: "89.99", period: "one-time", label: "S$89.99 one-time", inquiryText: "S$89.99 SGD" }
            }
        },
        JPY: {
            code: "JPY",
            symbol: "¥",
            name: "Japanese Yen",
            flag: "🇯🇵",
            plans: {
                pro: { price: "2,200", period: "/ year", label: "¥2,200 / year", inquiryText: "¥2,200 JPY" },
                fleet: { price: "4,900", period: "/ year", label: "¥4,900 / year", inquiryText: "5 Licenses - ¥4,900 JPY" },
                lifetime: { price: "9,900", period: "one-time", label: "¥9,900 one-time", inquiryText: "¥9,900 JPY" }
            }
        },
        SAR: {
            code: "SAR",
            symbol: "SAR ",
            name: "Saudi Riyal",
            flag: "🇸🇦",
            plans: {
                pro: { price: "54.99", period: "/ year", label: "SAR 54.99 / year", inquiryText: "SAR 54.99" },
                fleet: { price: "139.99", period: "/ year", label: "SAR 139.99 / year", inquiryText: "5 Licenses - SAR 139.99" },
                lifetime: { price: "259.99", period: "one-time", label: "SAR 259.99 one-time", inquiryText: "SAR 259.99" }
            }
        }
    }
};

// Export for module environments if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = KAVAXOR_CONFIG;
}
