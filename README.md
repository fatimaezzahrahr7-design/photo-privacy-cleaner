# 📷 Photo Privacy Cleaner

A browser-based tool that scans a photo for hidden metadata (GPS location, camera model, timestamps) and lets you download a cleaned version with that data removed — before you share it online.

## Why this matters

Photos taken on phones often contain hidden EXIF metadata, including the exact GPS coordinates of where the photo was taken. Most people don't realize this data exists or that it's shared whenever they post a photo. This tool makes that hidden data visible and gives a simple way to remove it.

## Features

- Upload any photo directly in the browser (no data ever leaves your device)
- Detects and displays hidden metadata: GPS location (as a clickable map link), camera brand/model, date taken, and software used
- Generates a cleaned copy of the photo with all metadata stripped, ready to download
- Runs entirely client-side — no server, no account, no data collection

## How it works

- **Metadata reading:** Uses the [exif-js](https://github.com/exif-js/exif-js) library to extract EXIF tags from the uploaded image.
- **Metadata removal:** The photo is redrawn onto an HTML5 `<canvas>` element and re-exported as a new image file. Canvas exports never carry over the original EXIF data, which is what makes the cleaned copy metadata-free.
- **Privacy by design:** Because everything runs in the browser, the original photo is never uploaded to any server — it's processed and stays entirely on your own device.

## Tech stack

- HTML, CSS, JavaScript (vanilla, no frameworks)
- [exif-js](https://github.com/exif-js/exif-js) for metadata extraction
- Deployed as a static site (no backend required)

   ## Try it

   👉 [Live demo](https://fatimaezzahrahr7-design.github.io/photo-privacy-cleaner/)
## What I learned

Building this project taught me how static/client-side web apps get deployed, how EXIF metadata works and why it's a real privacy concern, and how browser features like the Canvas API can be used for a genuine security/privacy purpose — not just graphics.

## Screenshots

**Detecting hidden metadata:**
![Detected metadata](screenshots/demo-detected.png)

**After cleaning — no hidden data remains:**
![Cleaned photo](screenshots/demo-cleaned.png)
