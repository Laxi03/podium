<p align="center">
  <img src="build/icon.png" width="128" alt="Podium icon">
</p>

<h1 align="center">Podium</h1>

<p align="center">
  <b>A PowerPoint-style presenter view for LaTeX Beamer PDFs.</b><br>
  A large timer, the current and next slide, and your speaker notes on the laptop. Only the slide goes to the projector.
</p>

<p align="center">
  <a href="https://github.com/Laxi03/podium/releases/latest"><img src="https://img.shields.io/github/v/release/Laxi03/podium?label=download&color=a8002b" alt="Latest release"></a>
  <img src="https://img.shields.io/badge/macOS-11%2B-111?logo=apple&logoColor=white" alt="macOS 11+">
  <img src="https://img.shields.io/badge/Windows%20%7C%20Linux-app-111" alt="Windows and Linux app">
  <a href="https://ctan.org/pkg/podium"><img src="https://img.shields.io/ctan/v/podium?label=CTAN&color=444" alt="podium on CTAN"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/Laxi03/podium?color=444" alt="MIT license"></a>
</p>

<p align="center">
  <a href="../../releases/latest"><b>Download for Mac</b></a> ·
  <a href="../../releases/latest"><b>Windows &amp; Linux</b></a> ·
  <a href="latex/README.md"><b>Speaker notes in LaTeX</b></a>
</p>

<p align="center">
  <img src="docs/screenshot.png" width="860" alt="Podium presenter view: timer, current slide, next slide and notes">
</p>

---

A free, open-source **presenter console for LaTeX Beamer** and any other PDF slides: a modern alternative to pdfpc, Pympress and Présentation.app, with native apps for **macOS, Windows and Linux** and a no-install **browser version**. Works with PDFs from Overleaf, pdfLaTeX, LuaLaTeX, XeLaTeX and Typst.

## Why

Beamer makes beautiful slides, but presenting a PDF usually means a plain PDF viewer: no timer, no preview of the next slide, nowhere for your notes. The usual workarounds also cost you something:

- **Notes on a second screen** (`show notes on second screen`) gives you a double-width PDF that you can't hand in or send.
- **pdfpc notes** show up as yellow sticky-note icons in Preview and other viewers.
- **Presenter tools** like pdfpc, Pympress or BeamerPresenter work, but they look dated and are hard to install on a Mac or on Windows.

Podium fixes all three. You compile **one PDF**. It looks perfectly clean in every viewer, so you can hand it in, and Podium still finds your notes inside it.

## Features

- **Presenter view, PowerPoint-style.** Large timer, current slide, next slide and notes in a clean dark layout.
- **Timer that helps.** Set the talk length: a progress line fills the header, turns amber near the end and red when you run over. Click the timer to switch between elapsed and remaining time. **T** pauses it.
- **Understands Beamer.** The next-slide preview knows about overlays (`\pause`, `<2->`), and slide numbers follow Beamer's frame numbers.
- **Notes from the PDF itself.** Reads notes written with [`podium.sty`](latex/README.md) (invisible in every viewer), pdfpc notes, and Beamer's notes-on-second-screen pages.
- **Projector handled for you (desktop app).** ⌘↩ (Ctrl+Enter on Windows and Linux) sends the slides full screen to the external display, and the presenter view stays on your laptop. The displays won't go to sleep mid-talk.
- **Clicker-friendly.** Arrow keys, space, Page Up/Down. **B** blacks out the audience screen.
- **Private and offline.** No account, no upload, no tracking. The Mac app works without internet.

## Install

### Mac

1. Download **`Podium-x.y.z-arm64.dmg`** (Apple Silicon, M1 or newer) or **`Podium-x.y.z-x64.dmg`** (Intel) from [Releases](../../releases/latest).
2. Open the `.dmg` and drag **Podium** into **Applications**.
3. **First launch only:** Podium isn't notarized by Apple (that costs a paid developer account), so macOS will warn you.
   - Open Podium once, then go to **System Settings → Privacy & Security**, scroll down and click **Open Anyway**.
   - Or run this in Terminal: `xattr -cr /Applications/Podium.app`

   After that it opens like any other app.

Requires macOS 11 Big Sur or newer.

### Windows

1. Download **`Podium-Setup-x.y.z-x64.exe`** (or `-arm64.exe` for ARM laptops) from [Releases](../../releases/latest) and run it.
2. **First launch only:** the installer isn't signed yet, so Windows SmartScreen may say *"Windows protected your PC"*. Click **More info → Run anyway**.

Podium then appears in the Start menu and on the desktop, and **Open with → Podium** works on PDFs.

### Linux

Download **`Podium-x.y.z-x86_64.AppImage`** (any distribution: `chmod +x` it and run) or **`Podium-x.y.z-amd64.deb`** (Debian, Ubuntu: `sudo apt install ./Podium-*.deb`) from [Releases](../../releases/latest).

### No install: the browser version

Download **`Podium.html`** from [Releases](../../releases/latest) and open it in **Chrome or Edge**, on any system.

- The first time you press **Present**, allow pop-ups for the file. Chrome and Edge also ask to manage windows across your screens. Allow that too, so the slides open on the projector.
- Click the audience window or press **F** to make it full screen.
- The PDF engine loads from the internet, so the first launch needs a connection. Your PDF never leaves your computer.

Firefox and Safari should work too, but they can't put the audience window on the second screen for you, so you drag it there yourself.

## Using Podium

| Action | Keys |
|---|---|
| Open a PDF | **⌘O** / **Ctrl+O**, drag it onto the window, or right-click a PDF → **Open With → Podium** |
| Start / end the show | **⌘↩** / **Ctrl+Enter** (desktop app) · **F5** · **Present** button · **esc** ends it |
| Next / previous | **→ ←**, **space**, **Page Down / Up**, any presentation clicker |
| First / last slide | **Home / End** |
| Black screen | **B** or **.** |
| Pause / resume timer | **T**, or the button next to the timer |
| Elapsed ↔ remaining time | click the timer |
| Notes text size | **A− / A+** above the notes |

The timer starts by itself when you start the show. Podium remembers the talk length and the notes size.

## Speaker notes

```latex
\documentclass{beamer}
\usepackage{podium}

\begin{document}
\begin{frame}{Results}
  ...
  \note{Mention the **sample size** first.}
  \note[item]{Then the main finding}
  \note<2>{Only on the second overlay step}
\end{frame}
\end{document}
```

Keep using `\note` exactly as before. Nothing is drawn in the PDF, and the notes appear in Podium. It works with pdfLaTeX, LuaLaTeX and XeLaTeX, accented characters included. See the [LaTeX guide](latex/README.md) for details.

### Getting `podium.sty`

- **TeX Live and MiKTeX:** `podium` is on [CTAN](https://ctan.org/pkg/podium). Update your distribution (`tlmgr update --self --all`, or *Check for updates* in the MiKTeX console) and `\usepackage{podium}` works in every document, with no file to copy. New CTAN packages reach TeX Live and MiKTeX within a few days.
- **Without updating your distribution** (macOS and Linux):
  ```bash
  dir="$(kpsewhich -var-value TEXMFHOME)/tex/latex/podium"
  mkdir -p "$dir" && curl -fsSL -o "$dir/podium.sty" https://raw.githubusercontent.com/Laxi03/podium/main/latex/podium.sty
  ```
- **One project / Overleaf:** put [`podium.sty`](latex/podium.sty) next to your `.tex` file, or upload it to the Overleaf project. (Overleaf updates its TeX Live once a year, so this stays the way there until then.)

Documentation: [`podium-doc.pdf`](latex/podium-doc.pdf).

**Starting fresh?** [`latex/template`](latex/template) is a clean, ready-to-use Beamer theme with title page, footer, logo slot, section dividers and a closing slide, with `podium.sty` built in. Upload the folder to Overleaf or copy it locally, then change the title, colour and logo.

Already using other note systems? Podium also reads:
- **pdfpc** notes (`\usepackage{pdfpc}` / `\pdfpcnote`)
- Beamer's **`show notes on second screen`**: the double-width page is split automatically

## Build from source

```bash
git clone https://github.com/Laxi03/podium.git
cd podium
npm install
npm start          # run in development
npm run dist       # build Podium.dmg for Apple Silicon and Intel into dist/
```

Or double-click **`scripts/Install Podium.command`**. It builds the app and copies it into Applications. It needs [Node.js](https://nodejs.org) 18 or newer.

`app/index.html` is the whole presenter UI. The same file is the browser version, so one change updates both.

### Releases

Pushing a version tag builds and publishes everything through GitHub Actions:

```bash
git tag v1.0.0
git push origin v1.0.0
```

The release gets the Mac `.dmg` files (Apple Silicon and Intel), `Podium.html`, `podium.sty` and the Beamer template as a zip.

**Optional: signing and notarization.** With an Apple Developer account you can remove the first-launch warning. Add these repository secrets: `MAC_CERT_P12_BASE64` (Developer ID Application certificate, base64-encoded `.p12`), `MAC_CERT_PASSWORD`, `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD` and `APPLE_TEAM_ID`. The workflow uses them when they are present. See the [electron-builder code signing guide](https://www.electron.build/code-signing).

## Project layout

```
app/index.html        presenter UI (also the browser version)
main.js, preload.js   Mac app shell (Electron)
build/                icon and packaging hooks
latex/podium.sty      LaTeX package for hidden speaker notes
latex/example/        minimal demo deck with notes
latex/template/       ready-to-use Beamer theme (Podium theme + podium.sty)
scripts/              one-click local build for macOS
```

## FAQ

**Is my PDF uploaded anywhere?**
No. Everything runs on your computer.

**Does it work with PDFs not made in LaTeX?**
Yes. Any PDF works as slides. Notes need `podium.sty`, pdfpc or Beamer notes pages.

**The slides appeared on my laptop instead of the projector.**
Check that the projector is connected *before* you press ⌘↩, and that the displays are extended, not mirrored. On macOS that's System Settings → Displays → "Use as: Extended display".

**Can I use Typst, PowerPoint exports or other PDFs?**
Yes, any PDF works as slides. Speaker notes currently come from LaTeX (`podium.sty`, pdfpc, Beamer notes pages).

## Contributing

Bug reports and ideas are welcome. Please open an [issue](../../issues). For code changes, open a pull request and keep the UI in `app/index.html` working in both the app and the browser.

## Credits

- PDF rendering by [PDF.js](https://mozilla.github.io/pdf.js/) (Apache 2.0)
- App shell by [Electron](https://www.electronjs.org) (MIT)

## License

[MIT](LICENSE) © 2026 Kun László Ákos
