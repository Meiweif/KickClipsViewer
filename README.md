# 🎬 Kick Clips Viewer

A lightweight Chrome extension for browsing public clips from any [Kick.com](https://kick.com) channel on a dedicated dashboard.

Browse, search, sort, watch, and manage clips with convenient pagination, a built-in player, high-quality downloads, and advanced filtering.

Supports:
- 🇬🇧 English
- 🇷🇺 Russian
- 🇹🇷 Turkish

---

## ✨ Features

- 🚀 **Deep clip browsing** — explore large public clip collections from Kick channels in one organized interface
- 🛑 **Loading control** — cancel long-running loading at any time; already loaded clips remain available, and you can continue later
- 🗂️ **Flexible sorting**
  - Oldest first
  - Newest first
  - Most viewed
  - Least viewed
- 🔍 **Smart search** — instantly filter clips by title, creator username, or game/category
- 🎬 **Built-in HLS player** — watch clips inside the extension with selectable video quality
- 📥 **High-quality downloads** — save available clips in the highest provided source quality
- 👤 **Creator profile card** — view creator details in a draggable popover
- 🎯 **Username filtering** — filter clips by a specific clipper/creator username
- 📄 **Page size control** — choose how many clips are shown per page (30–100)
- 🌐 **Multilingual interface** — English, Russian, and Turkish
- ⚙️ **Settings panel** — language, channel, analytics, and notifications from the clips page
- 🔔 **Optional notifications** — short update notices; disabled by default
- 🛡️ **Privacy-friendly analytics** — optional anonymous usage statistics; disabled by default
- 🔒 **Transparency & Privacy** — built-in Transparency Report and Privacy Policy

---

## 🛠️ Installation

### ✅ Method 1 — Chrome Web Store (Recommended)

1. Open the extension page:  
   [Kick Clips Viewer on Chrome Web Store](https://chrome.google.com/webstore/detail/meoibohhadloigepepfdnmgbelhlocgp)
2. Click **Add to Chrome**
3. Confirm the installation

> **Note:** This is the easiest and safest method. Store updates may appear slightly later due to Chrome Web Store review.

---

### ⚡ Method 2 — Manual Installation (Development / Testing)

1. Open `chrome://extensions/`
2. Enable **Developer mode** (top-right)
3. Click **Load unpacked**
4. Select the project folder (for example, `KickClipsViewer`)

> Manual installation is mainly for testing development builds.

---

## 💡 Usage

On first launch, a short onboarding wizard helps you configure:
- Preferred language
- Analytics preferences
- Notification preferences

### Method 1 — Popup

1. Click the extension icon in your browser toolbar
2. Enter a Kick channel name (for example, `Meiweif`) or paste a full Kick channel URL
3. Click **Open clips**

### Method 2 — Direct Dashboard Access

Open the clips dashboard directly:

```text
chrome-extension://<EXTENSION_ID>/pages/tracking.html?channel=CHANNEL_NAME
```

Replace:
- `<EXTENSION_ID>` with your extension ID from `chrome://extensions/`
- `CHANNEL_NAME` with the Kick channel slug

---

## 🔑 API

The extension uses publicly available Kick JSON endpoints:

```text
https://kick.com/api/v2/...
```

No API key, developer account, token, or registration is required. It works out of the box with public Kick data.

---

## 🔒 Privacy

User preferences are stored locally with Chrome Storage.

Stored settings may include:
- Language
- Last opened channel
- Analytics preference
- Notification preference

Anonymous analytics are:
- Disabled by default
- Enabled only with explicit user consent
- Used only to improve the extension

For more details, open the built-in pages in the extension:
- Privacy Policy (`pages/privacy.html`)
- Transparency Report (`pages/transparency.html`)

---

## 📦 Latest Release

**Version 1.3.1**

### What's new
- 🚀 Improved loading for large clip collections
- 🎯 Added creator username filtering
- 📄 Added page size selector (30–100)
- 🌐 Added Turkish language support
- 🔔 Added optional product/update notifications
- 📊 Improved loading accuracy
- 🧩 Improved pagination handling
- 📬 Added GitHub and support links
- 🏷️ Updated extension branding

---

## 🐛 Troubleshooting

If clips are not loading:
1. Make sure the Kick channel name/slug is correct
2. Try refreshing the dashboard (**Refresh**)
3. Confirm the extension is enabled in `chrome://extensions/`
4. Open an Issue if the problem continues

When reporting a problem, please include:
- Browser version
- Extension version
- Kick channel name
- Console errors (if available)

---

## ✉️ Contact

Found a bug or have a suggestion?

- Open an [Issue](https://github.com/Meiweif/KickClipsViewer/issues) in this repository
- Email: [meiweif@proton.me](mailto:meiweif@proton.me)

Feedback, bug reports, and feature requests are welcome.

---

## 📄 License

This project is distributed under the MIT License unless stated otherwise.
