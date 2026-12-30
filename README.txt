ShopLimit v3.5.2 Beta
Fix: separate receipt scanner session from product scanner session to prevent startup redeclaration error. Versioned scripts and cache updated. Automatic receipt import, optional cropping and PDF support retained. Upload all 11 files to the existing GitHub Pages repository. Do not clear browser data.
Validation: Chromium DOM test with simulated localStorage and OCR; both sample receipts and history save passed. Live OCR/PDF and service worker deployment still require testing.
