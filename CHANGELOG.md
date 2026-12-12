# Changelog

## Unreleased

- Security: PDF.js updated from 3.11.174 to 6.2.108 in the desktop apps and the browser version. Versions before 4.2.67 could run JavaScript from a crafted PDF's font data (CVE-2024-4367, [GHSA-wgrm-67xf-hhpq](https://github.com/mozilla/pdf.js/security/advisories/GHSA-wgrm-67xf-hhpq)). Podium also asks PDF.js never to compile font data into code.
- The browser version loads PDF.js from jsDelivr instead of cdnjs.

## 1.1.1

- The Mac app is signed with an Apple Developer ID and notarized by Apple: no more Open Anyway step on first launch.

## podium.sty on CTAN

- `podium.sty` 1.0 is published on CTAN as `podium` (`macros/latex/contrib/beamer-contrib/podium`), and reaches TeX Live and MiKTeX from there.

## 1.1.0

- Native apps for Windows (installer, x64 and ARM) and Linux (AppImage and .deb), built from the same code as the Mac app.
- Double-clicking a PDF while Podium is open loads it in the same window.
- Ctrl+O and Ctrl+Enter on Windows and Linux.

## 1.0.0

First release.

- Presenter view: large timer, current slide, next slide (aware of Beamer overlays), speaker notes.
- Mac app: audience window goes full screen on the external display, displays stay awake during the show, ⌘O / drag and drop / Open With, recent files.
- Browser version (`Podium.html`) for Windows and Linux in Chrome or Edge.
- `podium.sty`: speaker notes hidden inside the PDF, invisible in every PDF viewer.
- Also reads pdfpc notes and Beamer `show notes on second screen` PDFs.
