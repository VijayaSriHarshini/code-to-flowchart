# Code to Flowchart

An interactive, single-page web application that turns source code into clean, high-contrast control-flow diagrams automatically.

**Live App:** https://code-to-flowchart-495995506120.asia-southeast1.run.app

## Features

- **Multi-language auto-detection**: Parses **Python** (`def`, `class`, `if/elif/else`, `for`/`while`, `match/case`, `try/except/finally`, `with`) and **brace languages** (**JavaScript/TypeScript**, **C/C++**, **Java**, **C#**, **Go**, **Rust** — functions, arrow functions, methods, `if/else if/else`, `switch/case/default`, `for`/`while`/`do..while`, `try/catch/finally`, `break`/`continue`/`return`/`throw`).
- **Standard flowchart shapes & vivid colors**: Color-coded pills (**Start / End**), rectangles (**Process**), diamonds (**Decision / Loop**), parallelograms (**Input / Output**), hexagons (**Throw / Raise**), **Return**, and **Break / Continue** nodes with distinct **Yes** / **No** / **Loop** / **Error** connectors. Switch live between **Vivid**, **Print**, and **Theme** palettes.
- **Auto-fit preview**: Starts empty with a **Paste code to visualize** prompt and automatically fits the entire diagram cleanly in view with no scrolling or resizing needed.
- **Interactive Code ↔ Flowchart sync**: Click any node to highlight its source lines and inspect details, or click a line in the editor to highlight its node.
- **Step-by-step Trace mode**: Walk through execution node by node, choosing which branch to follow at decision diamonds.
- **Metrics & controls**: Live node count, branch count, cyclomatic complexity (`M = decisions + 1`), multi-function scope selector, **Compact** statement grouping toggle, and live legend.
- **Full-resolution exports**: Download vector **SVG**, **2× HD PNG**, or copy **Mermaid** (`flowchart TD`) syntax for GitHub, Notion, or docs.

## Run Locally

Requires Node.js 22+ (zero external dependencies):

```bash
npm start
```

Then open `http://localhost:8080` in your browser.

## Deploy

Also works directly as a static site (just serve `index.html`) or deploy to Google Cloud Run via `server.js` (listens on `PORT`, defaults to `8080`).
