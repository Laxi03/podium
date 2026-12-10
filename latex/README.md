# podium.sty – speaker notes hidden inside the PDF

`podium.sty` stores your Beamer notes **inside the PDF**, invisibly. You compile once and get one PDF:

- in Preview, Acrobat, browsers, on the projector or in a submission system it looks exactly like your slides, with no icons, pages or margins added;
- in [Podium](../README.md) the notes appear next to the slides.

## Install

Copy `podium.sty` next to your `.tex` file, or into your local texmf tree
(macOS: `~/Library/texmf/tex/latex/podium/`, Linux: `~/texmf/tex/latex/podium/`, then run `texhash` if needed). On Overleaf, upload it to the project.

## Use

```latex
\documentclass{beamer}
\usepackage{podium}
```

Then write notes as you always did:

| You write | Podium shows |
|---|---|
| `\note{Say hello.}` | the note on that frame |
| `\note[item]{First point}` | a bullet point |
| `\note<2>{Only now}` | the note only on overlay step 2 |
| `\note{Line one\\ line two}` | a line break |
| `\note{\textbf{bold}, \emph{italic}}` | **bold**, *italic* |
| `\note{**bold**, *italic*, - list}` | Markdown works too |

`\podiumnote{...}` does the same as `\note{...}` if you'd rather keep Beamer's own `\note` untouched (`\podiumnote<2>{...}` takes overlays too).

### Options

```latex
\usepackage[hide]{podium}   % compile a PDF without any notes in it
```

## How it works

Each note becomes a zero-size, borderless, hidden link annotation whose content is the note text in UTF-8, hex-encoded with a `podium:` prefix. PDF viewers never draw link annotations, so nothing is visible. Podium reads them with PDF.js.

This also avoids the problem with pdfpc's `\pdfpcnote`: its text annotations are flagged as hidden, but Preview and some other viewers ignore the flag and show a sticky-note icon.

Tested with pdfLaTeX, LuaLaTeX and XeLaTeX, including accented characters.

## Beamer template

[`template/`](template) is a complete, neutral Beamer theme built for Podium:

- title page with logo slot, footer with institution, short title and slide number, automatic section dividers, closing slide;
- one accent colour that drives everything: `\definecolor{accent}{RGB}{0,90,160}`;
- your logo: `\podiumlogo{my-logo.png}` (or replace `logo.pdf`), footer text: `\podiumfooter{...}`;
- options: `\usetheme[nonumbers,nologo]{Podium}`;
- `podium.sty` is loaded automatically, so `\note{...}` just works.

Upload the folder to Overleaf (New Project → Upload Project, as a zip) or copy it next to your talk. `main.tex` shows every feature.

## Example

[`example/demo.tex`](example/demo.tex) → [`example/demo.pdf`](example/demo.pdf). Open the PDF in any viewer (no notes visible), then in Podium.
