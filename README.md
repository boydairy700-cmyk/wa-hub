# WA Studio hub

Static PWA served by a Cloudflare Worker (wa-hub, account boydairy700.workers.dev).

- index.html, app.css, app.js, data.js, sw.js, manifest.webmanifest, icon-*.png, fonts/, img/: the app.
- data.js: PROGRAMS (the cards) and MONEY (the business data; no page shows it now, app.js still has money() for it).
- build.py: inlines everything into worker.js (the deployable Worker). Set SRC at the top to this folder.
- worker.js: generated Worker script, upload as worker.mjs with content type application/javascript+module.
- process.py: crops the screenshots into img/*.webp.
- ?embed=1 hides the bottom bar, for the Android wrapper.

## Links

- Live site: https://wa-hub.boydairy700.workers.dev
- Android app (wrapper): https://github.com/boydairy700-cmyk/wa-studio-app

## Deploy

- `worker.js` is the deployable Worker. Upload it as `worker.mjs` with content type `application/javascript+module`.
- After editing any file in this folder, run `build.py` (set `SRC` at the top to this folder) to regenerate `worker.js`.
- No tokens, secrets or KV namespace ids belong in this repo.

## حالة المستودع

نسخة كاملة من مصدر الموقع كما هو اليوم 14 ديسمبر 2026: الصفحة، التصميم، البيانات، الصور، وسكربت الوركر.
