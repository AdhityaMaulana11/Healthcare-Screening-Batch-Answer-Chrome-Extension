# 🏥 Healthcare Screening Batch Answer Extension

A lightweight Chrome Extension designed to automate health screening form submissions efficiently and consistently.

This tool enables batch answering (YES / NO), automatic navigation, and auto-filling physical data fields to streamline repetitive screening workflows.

---

## 🚀 Features

- ✅ Batch answer all questions (YES / NO)
- 🔁 Automatic “Next” button navigation
- ⚖ Auto-fill physical data (weight & height)
- 🧮 Smart detection of BMI (IMT) & interpretation before continuing
- 🛡 Professional two-version manifest system (public & private)
- ⚡ Lightweight — no external dependencies

---

## 📂 Project Structure

```
.
├── content.js
├── manifest.public.json   # Safe for GitHub (no sensitive domain)
├── manifest.json          # Local/private (ignored by git)
├── .gitignore
└── README.md
```

---

## 🔐 Security & Privacy Design

This repository uses a **Two-Version Manifest System** to protect sensitive target domains.

### Public Version (Safe for GitHub)

`manifest.public.json`

- Uses `<all_urls>`
- Does NOT expose any internal domain
- Safe for open-source publication

### Local Version (Private Use Only)

`manifest.json` _(ignored via .gitignore)_

Contains the actual target domain:

```json
"matches": ["https://your-private-domain.com/*"]
```

This file is never committed to GitHub.

---

## 🛠 Installation (Developer Mode)

1. Clone this repository:

   ```bash
   git clone https://github.com/your-username/your-repo.git
   ```

2. Prepare your local manifest:
   - Copy `manifest.public.json`
   - Rename it to `manifest.json`
   - Replace the target domain with your private domain

3. Open Chrome and navigate to:

   ```
   chrome://extensions/
   ```

4. Enable **Developer Mode**

5. Click **Load unpacked**

6. Select the project folder

Extension is now active.

---

## ⚙ How It Works

1. Extension loads when a page matches the configured domain.
2. A floating control panel appears in the top-right corner.
3. User selects:
   - **YA (YES)** → all answers set to YES
   - **TIDAK (NO)** → all answers set to NO
4. Script automatically:
   - Clicks “Next”
   - Detects physical data fields
   - Fills weight & height
   - Waits for BMI (IMT) result
   - Continues navigation

---

## 🧠 Technical Overview

- Chrome Extension Manifest V3
- Vanilla JavaScript (no framework)
- DOM manipulation & event dispatching
- Intelligent interval-based state detection
- Guard-based hostname filtering

---

## 🛡 Extra Safety Layer

Even when using `<all_urls>` in the public manifest, execution is guarded inside `content.js`:

```javascript
function isTargetWebsite() {
  if (!TARGET_HOSTNAME) return true;
  return location.hostname.includes(TARGET_HOSTNAME);
}
```

This ensures controlled execution even if manifest is broad.

---

## 📌 Version Information

- Extension Version: 4.0
- Manifest Version: 3
- Browser Support: Google Chrome (MV3 compatible)

---

## ⚠ Disclaimer

This extension is built for workflow automation purposes only.  
Use responsibly and in accordance with the policies and terms of the target website.

The author is not responsible for misuse.

---

## 📄 License

This project is released for educational and automation research purposes.  
You may modify and adapt it for internal use.

---

## 👨‍💻 Author

Developed as a lightweight automation utility to improve repetitive screening workflows.
Developed by **Adhitya Maulana Wijaya**  
GitHub: https://github.com/AdhityaMaulana11  
LinkedIn: https://www.linkedin.com/in/adhitya-maulana-wijaya-b11534292/

---
