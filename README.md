# Foam Capital Lite (GitHub Pages)

Minimal 2-page static site intended as a temporary, clean presence while the full website is being built.

## Files
- `index.html` (Home)
- `advisory.html` (For Advisors)
- `assets/styles.css` (shared styling)
- `assets/site.js` (mobile menu toggle)
- `assets/gantt.js` + `assets/gantt.css` (adaptive fundraising timeline)

## Setup
1. Replace the Tally placeholder on **both** pages:
   - Find: `https://tally.so/r/REPLACE_ME`
   - Replace with your real Tally URL.

2. Update contact details if needed:
   - `contact@foamcapital.com`
   - `+33 6 25 00 28 05`

## Local preview
Open `index.html` in a browser.

## Deploy on GitHub Pages
- Push this folder to a GitHub repo
- Settings -> Pages -> Deploy from `main` branch -> `/ (root)`

## Notes
The timeline uses `frappe-gantt` from a CDN.
