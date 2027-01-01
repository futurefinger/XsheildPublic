# KAVAXOR Windows SmartScreen ("Run Anyway") & Microsoft WDSI Registration Guide

## Why Windows SmartScreen Shows "More info -> Run anyway"
When a new Windows PC downloads `KAVAXOR_Setup.exe` from the internet, Windows Defender SmartScreen marks it with `Zone.Identifier` (`ZoneId=3`) and checks **two Microsoft cloud signals**:
1. **Certificate Trust Chain:** Is the Authenticode signature chained to a **Microsoft Trusted Root Program CA** (Azure Trusted Signing, DigiCert, Sectigo, or GlobalSign OV/EV)? Self-signed root certificates (`FutureFingerTechnologies_RootCA.cer`) only establish trust *after* installing the certificate on a local machine—they do **not** bypass SmartScreen on external users' PCs before installation.
2. **SmartScreen Reputation / Microsoft WDSI Whitelisting Verdict:** Has the exact binary SHA-256 or Microsoft-trusted publisher gained clean reputation / WDSI approval?

---

## Step 1: Local & Post-Install Trust (Already Automated in v3.0.4)
- `installer/KavaxorSetup.cs` installs `FutureFingerTechnologies_RootCA.cer` into `Root` + `TrustedPublisher` during installation and strips `:Zone.Identifier` from extracted `KAVAXOR.exe` / `.dll` files so post-install launches and updates run without Publisher warnings.
- `src/core/trust_verifier.py` automatically writes `release/wdsi_submission_manifest.json` on every installer build with the exact release SHA-256 checksums.

---

## Step 2: Register KAVAXOR on Microsoft Defender WDSI (Free)
1. Open the official **Microsoft Security Intelligence File Submission Portal**:
   - URL: `https://www.microsoft.com/en-us/wdsi/filesubmission`
2. Sign in with your Microsoft Work/Organization account and choose **Software developer**.
3. Upload the latest `release/KAVAXOR_Setup.exe` (or provide download URL + SHA-256 from `release/wdsi_submission_manifest.json`).
4. Select **Incorrectly detected / False positive / SmartScreen block** -> **Should be clean / benign software**.
5. Reference details from `release/wdsi_submission_manifest.json` (Product: `KAVAXOR Antivirus & Endpoint Shield`, Publisher: `Future Finger Technologies`).

---

## Step 3: Sign Releases with a Microsoft-Trusted Certificate (Eliminates "Run Anyway" Permanently)
Recommended options (lowest friction to highest):
1. **Microsoft Azure Trusted Signing (Artifact Signing)** — `$9.99/mo` cloud HSM signing backed by Microsoft's own root CA with rapid SmartScreen trust:
   - Portal: `https://portal.azure.com` -> Search **Trusted Signing** -> Create Account -> Complete **Identity Validation** for `Future Finger Technologies`.
2. **DigiCert / Sectigo / GlobalSign OV or EV Code Signing Certificate:**
   - Complete business KYC and obtain `.pfx` or USB HSM token.
   - Sign `release/KAVAXOR_Setup.exe` and `dist/KAVAXOR/KAVAXOR.exe` automatically via:
     ```powershell
     $env:PFX_PATH="C:\path\to\FutureFinger_CodeSigning.pfx"
     $env:PFX_PASSWORD="<your-pfx-password>"
     python installer\sign_release.py --target release\KAVAXOR_Setup.exe
     ```
