# 🌾 PCIC Farmer Insurance Automator (v1.1.2)

A high-efficiency, local-first web application developed to streamline the Philippine Crop Insurance Corporation (PCIC) application workflow. This tool bridges the gap between manual field data collection and digital record-keeping.

## 🚀 The Core Solution
In regional insurance operations, manual data entry is often a bottleneck. This application replaces repetitive manual typing with a dynamic, browser-based interface that handles data persistence, document generation, and bulk reporting in one seamless flow.

## 🛠️ Key Features
- **Automated PDF Generation:** Maps captured farmer data directly onto standardized PCIC insurance forms using `jsPDF`.
- **Local-First Database:** Utilizes `Dexie.js` (IndexedDB) to ensure data remains accessible offline and stays securely on the user's machine.
- **Bulk Data Export:** Converts all registered entries into a structured `CSV Summary` for easy integration into main office spreadsheets or databases.
- **Smart Validation:** Replaces older form fields (like Suffix) with mandatory Middle Name fields to comply with updated regional reporting standards.
- **Digital Signatures:** Integrated signature pad for immediate form finalization.

## 💻 Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (Modern ES6+)
- **Storage:** Dexie.js (Wrapper for IndexedDB)
- **Utilities:** PapaParse (CSV), jsPDF (PDF Generation), SignaturePad.js

## 🛡️ Privacy & Security
- **No Cloud Storage:** To protect farmer confidentiality, data never leaves the local browser. There is no backend server, making it inherently private by design.
- **Client-Side Processing:** All PDF and CSV generation happens on the user's CPU, ensuring zero external data leaks.

## 📈 Impact on Workflow
- **Efficiency:** Reduced the time spent filling out individual insurance applications by approximately [Insert %] percent.
- **Accuracy:** Eliminated manual transcription errors by using standardized input fields and automated PDF mapping.
- **Portability:** Works as a standalone local file, requiring no complex server setup for field workers.

---
*Disclaimer: This is an independent tool developed to optimize internal workflow efficiency and is not an official software of the PCIC.*
