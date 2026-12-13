BolKhata 🎙️

A voice-first credit ledger for small shopkeepers. "BolKhata" means "speak your ledger".

Theme: Local Business & Commerce

Who it is for

Kirana stores, milk and vegetable sellers, tailors and repair shops that give goods or services on credit and track it on paper.

Tech used

HTML, CSS and vanilla JavaScript, Web Speech API, localStorage, service worker and web app manifest (PWA), WhatsApp click-to-chat links. No backend. Built with help from an AI coding assistant (Claude).

Features

• Add entries by voice or typing (English, Hinglish, Hindi), with a confirm step before saving
• Tap a customer to see their date-wise history
• Due amount per customer, total due, payments received today
• WhatsApp reminder, CSV export, undo, demo data
• Installable PWA; opens offline after the first online visit

Run

python3 -m http.server 8000

Then open http://localhost:8000 in Chrome.

Deploy (free)

Drag this folder to Netlify Drop (app.netlify.com/drop), or push it to GitHub and enable Settings > Pages.
On your phone, open the HTTPS link and choose "Add to Home screen" in Chrome.

Test

node tests/parser.test.js

Files

File	Purpose
index.html	Page structure
style.css	Styling
app.js	Parser and app logic
sw.js, manifest.json, icon*	Offline support and install
tests/	Parser tests

Limitations

• The parser is rule-based; fix unusual sentences on the confirm screen.
• Data stays in one browser; use CSV export as a backup.
• Voice depends on the Web Speech API (Chrome, internet).
• Two customers with the same name are merged; use full names.
