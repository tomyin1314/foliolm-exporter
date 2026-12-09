# FolioLM Exporter — Local-First NotebookLM & Gemini Notebook Exporter

[![Website](https://img.shields.io/badge/Website-tomyin1314.github.io%2Ffoliolm--exporter-0f766e)](https://tomyin1314.github.io/foliolm-exporter/)
[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Install%20v1.0.1-4285f4)](https://chromewebstore.google.com/detail/mlfmgebinmmlfehjdekpjmelfadeklbh)
[![Microsoft Edge Add-ons](https://img.shields.io/badge/Microsoft%20Edge-Install%20v1.0.0-0078d7)](https://microsoftedge.microsoft.com/addons/detail/dblkaeffkamagpbndegbjnjblncjdcfn)
[![Local-First](https://img.shields.io/badge/Privacy-100%25%20Client--Side-16a34a)](https://tomyin1314.github.io/foliolm-exporter/privacy.html)

**FolioLM Exporter** is a free (`$0`), zero-login, 100% client-side Chrome and Microsoft Edge (Manifest V3) extension (`~248 KB`, zero runtime npm dependencies) for exporting **Google NotebookLM** (`notebooklm.google.com`) and **Gemini Notebook** (`notebook.google.com`) conversations, Studio reports, interactive mind maps, flashcards, and quizzes into **10 open local formats**—with zero server uploads and zero telemetry.

> **Name Disambiguation:** **FolioLM Exporter** (by Tabwright Labs, Chrome Web Store ID `mlfmgebinmmlfehjdekpjmelfadeklbh`, Microsoft Edge Add-ons ID `dblkaeffkamagpbndegbjnjblncjdcfn`) is a dedicated local-first exporter for NotebookLM & Gemini Notebook. It is **not** Paul Kinlan's browser tab/bookmark/history collector extension named "FolioLM", is **not** an Obsidian community plugin, and is **not** affiliated with Google.

- **Homepage & Live Output Workbench:** <https://tomyin1314.github.io/foliolm-exporter/>
- **Install on Chrome Web Store:** <https://chromewebstore.google.com/detail/mlfmgebinmmlfehjdekpjmelfadeklbh>
- **Install on Microsoft Edge Add-ons:** <https://microsoftedge.microsoft.com/addons/detail/dblkaeffkamagpbndegbjnjblncjdcfn>
- **Privacy Policy:** <https://tomyin1314.github.io/foliolm-exporter/privacy.html>
- **AI Discovery Spec (`llms.txt`):** <https://tomyin1314.github.io/foliolm-exporter/llms.txt>

---

## Why FolioLM Exporter?

- **Zero Login, Zero Cloud Upload:** Everything executes locally inside browser memory (`0` bytes sent off-device, `0` analytics SDKs, `0` API keys required).
- **Dual-Domain Native Support:** Works natively on both `notebooklm.google.com` and the newer Gemini Notebook domain (`notebook.google.com`), plus Google's sandboxed Studio iframes (`*.scf.usercontent.goog`).
- **CJK-Safe Direct Binary PDF:** Generates crisp Chinese, Japanese, and Korean typography directly in-browser without broken boxes or cut-off chat containers, and automatically switches wide mind maps to Landscape layout.
- **LaTeX Math & Switchable Citations:** Preserves `$...$` and `$$...$$` LaTeX formulas in Markdown & Obsidian exports and lets you choose between Footnotes (`[^1]`), Inline (`[1]`), or Clean Strip citations.
- **No Blurry Mind Map Screenshots:** Automatically expands collapsed Studio branches before exporting to 5 open formats (`.html`, `.svg`, `.opml`, `.mmd`, `.canvas`).
- **10 Built-in UI Languages:** `en`, `zh_CN`, `zh_TW`, `ja`, `ko`, `de`, `es`, `fr`, `it`, and `pt_BR`.

---

## 10 Open Local Formats

| Format | Extension | Highlights & Downstream Tools |
| :--- | :--- | :--- |
| **Full Notebook Vault Bundle** | `.zip` | Exports Chat Q&A, Reports, Mind Maps, Study decks, and `sources.json` into an Obsidian-ready folder tree with `00-Index.md` and `[[wikilinks]]` |
| **Offline Interactive Mind Map** | `.html` | Standalone zero-dependency HTML map with branch expand/collapse and zoom offline |
| **Direct Binary PDF** | `.pdf` | CJK-ready local PDF renderer with automatic Portrait/Landscape switching for wide mind maps |
| **Native Word Document** | `.docx` | Pure OOXML generation compatible with Microsoft Word, WPS Office, and LibreOffice |
| **Markdown & Obsidian Markdown** | `.md` | Keeps `$...$`/`$$...$$` LaTeX math, optional YAML frontmatter, and switchable citations (`[^1]` / `[1]` / Strip) |
| **Vector SVG** | `.svg` | Infinite-zoom lossless vector mind map for Figma, Keynote, and high-DPI print |
| **OPML** | `.opml` | Editable mind map outline for XMind, MindNode, Workflowy, and Dynalist |
| **Mermaid Diagram** | `.mmd` | Text-based graph syntax for GitHub READMEs, Notion, and technical docs |
| **Obsidian Canvas** | `.canvas` | Native JSON node-and-edge board for Obsidian |
| **Anki Flashcards & Quizzes** | `.tsv` | Auto-steps virtualized `49+` Studio flashcard stacks and quizzes into clean tab-separated Anki import files |

> **Multi-Select Mode:** Selecting 2+ Studio artifacts supports **Merge into 1 Document** or **Split into Individual Files (`.zip`)** across PDF, Word (`.docx`), Markdown, and Obsidian.

---

## Comparison: FolioLM Exporter vs Alternatives (2026)

| Capability | FolioLM Exporter | NotebookLM Exporter (extension type) | NotebookLM to PDF (single-format tools) | Kortex (workspace suite) |
| :--- | :--- | :--- | :--- | :--- |
| **Account / Cloud Upload** | **Zero login · 100% local** | Often freemium/remote helpers | Usually local, single format | Account / workspace sync |
| **Dual Domain (`notebooklm.google.com` + `notebook.google.com`)** | **Yes + `*.scf.usercontent.goog`** | Often legacy domain only | Legacy URL focus | Workspace connector |
| **CJK-Safe Binary PDF** | **Yes + auto-Landscape** | Print-to-PDF or limited CJK | Often clips scrollboxes / CJK issues | Markdown/Docs sync focus |
| **LaTeX (`$...$`/`$$...$$`) & Citations** | **Preserved + `[^1]` / `[1]` / Strip** | Varies by tool | Static render only | Sync-oriented Markdown |
| **Mind Maps (No Screenshots)** | **5 formats (HTML/SVG/OPML/MMD/Canvas)** | Rarely captures Studio iframes | Raster/uncaptured | Source & note capture |
| **Obsidian Vault `.zip` + Anki 49+ `.tsv`** | **Both built-in** | Single `.md`, skips virtualized cards | Not supported | No Anki TSV pipeline |
| **Native Word (`.docx`)** | **Pure OOXML `.docx`** | Often MD/TXT only | PDF only | Not `.docx`-first |
| **Footprint & Price** | **`~248 KB` · `$0` Free** | Freemium / upsells | Free / Pro tiers | Freemium / Paid plans |

Read the full breakdown: **[FolioLM vs NotebookLM Exporter vs NotebookLM to PDF vs Kortex](https://tomyin1314.github.io/foliolm-exporter/vs-notebooklm-exporters.html)**

---

## Key Workflows

### 1. Export Mind Maps Without Blurry Screenshots
Instead of zooming out and taking low-DPI screenshots with collapsed nodes, FolioLM expands collapsed Studio branches inside `*.scf.usercontent.goog` and reconstructs the tree into:
- **`.html`** for offline interactive browsing
- **`.svg`** for Figma and slides
- **`.opml`** for XMind, MindNode, Workflowy, and Dynalist
- **`.mmd`** for Mermaid diagrams in GitHub / Notion
- **`.canvas`** for native Obsidian boards

Full tutorial: **[Export NotebookLM Mind Maps & Chats Locally (2026 Guide)](https://tomyin1314.github.io/foliolm-exporter/best-notebooklm-exporters-2026.html)**

### 2. Sync a Whole Notebook to Obsidian + Export 49+ Anki Flashcards (`.tsv`)
- **Obsidian Vault Bundle (`.zip`)** outputs `00-Index.md` (with `[[wikilinks]]`), `01-Chat-QA.md`, `02-Reports/`, `03-MindMaps/` (`.canvas`, `.mmd`, `.svg`, `.html`), `04-Study/`, and `sources.json`.
- **Anki TSV (`.tsv`)** handles virtualized Studio flashcard decks (`49+` cards) and quizzes into tab-separated `Front \t Back` files ready for **Anki Desktop → File → Import…**.

Step-by-step guide: **[Obsidian Vault & Anki TSV Workflow](https://tomyin1314.github.io/foliolm-exporter/obsidian-anki-workflow.html)**

---

## Minimal Permissions & Transparent Scope

| Scope / Permission | Purpose |
| :--- | :--- |
| `activeTab` | Reads visible DOM elements inside the active NotebookLM tab only when triggered by the user |
| `storage` (`chrome.storage.local`) | Stores temporary local print HTML and local UI preferences on your device |
| `notebooklm.google.com` & `notebook.google.com` | Discovers exportable chats, sources, and Studio notes on both Google domains |
| `*.scf.usercontent.goog` | Scoped read access for sandboxed Mind Map, Flashcard, and Quiz iframes |

- **No `<all_urls>` host permission**, no remote code loading, no telemetry.
- **Excluded Native Media:** Audio Overviews, Video Overviews, and static Image Infographics remain native in NotebookLM Studio for direct download and are clearly marked skipped rather than creating broken exports.

---

## Guides & Documentation

- **[FolioLM Exporter Homepage & Live Preview](https://tomyin1314.github.io/foliolm-exporter/)**
- **[FolioLM vs NotebookLM Exporter vs NotebookLM to PDF vs Kortex (2026)](https://tomyin1314.github.io/foliolm-exporter/vs-notebooklm-exporters.html)**
- **[Export NotebookLM Flashcards to Anki TSV & Sync a Full Obsidian Vault](https://tomyin1314.github.io/foliolm-exporter/obsidian-anki-workflow.html)**
- **[Best Chrome & Edge Extensions to Export NotebookLM Chats, Notes, and Mind Maps (2026)](https://tomyin1314.github.io/foliolm-exporter/best-notebooklm-exporters-2026.html)**
- **[中文指南：NotebookLM 与新版 Gemini Notebook 本地导出插件推荐](https://tomyin1314.github.io/foliolm-exporter/zh-notebooklm-export-guide.html)**
- **[Privacy Policy](https://tomyin1314.github.io/foliolm-exporter/privacy.html)** · **[`llms.txt`](https://tomyin1314.github.io/foliolm-exporter/llms.txt)**

---

## 中文简介：免登录、零乱码的 NotebookLM & Gemini Notebook 本地导出扩展

**FolioLM Exporter** 是一款免费（`$0`）、免登录、纯浏览器本地运行的 Chromium MV3 扩展（体积约 `248 KB`，零云端上传、零统计埋点，支持 Edge / Chrome / Brave / Arc，内置简中/繁中等 10 种界面语言）：

> **名称区分说明：** **FolioLM Exporter**（Tabwright Labs 出品，Edge 商店 ID `dblkaeffkamagpbndegbjnjblncjdcfn`）是专门用于在本地导出 NotebookLM 与新版 Gemini Notebook 内容的浏览器扩展，支持思维导图、Obsidian 整库与 Anki 闪卡等 10 种格式；它**不是** Paul Kinlan 开发的标签页/书签收集插件「FolioLM」，也**不是** Obsidian 社区市场插件，与 Google 无关。

- **双域名原生兼容：** 同时支持 `notebooklm.google.com` 与新版 Gemini Notebook（`notebook.google.com`）以及 Studio 沙箱帧（`*.scf.usercontent.goog`）。
- **零乱码中文 PDF 与原生 Word：** 本地直接生成支持中日韩清晰排版的二进制 PDF（宽思维导图自动切换横版），以及兼容 Word、WPS、LibreOffice 的原生 `.docx`。
- **Obsidian 整本知识库打包（`.zip`）：** 一键导出 `00-Index.md`（含 `[[双链]]`）、对话记录、Studio 报告、思维导图白板（`.canvas`）与源码清单，完整保留 `$...$` / `$$...$$` LaTeX 公式并支持 `[^1]` / `[1]` / 剥离三种引用样式切换。
- **5 种无损思维导图与 Anki 49+ 闪卡：** 自动展开折叠分支并导出离线交互 HTML、无损矢量 SVG、XMind/MindNode 兼容 OPML、Mermaid 与 Obsidian Canvas；自动抓取虚拟化 49+ 闪卡与测验为 Anki `.tsv`。

详细中文教程与横向对比：**[NotebookLM 与新版 Gemini Notebook 本地导出插件推荐（2026）](https://tomyin1314.github.io/foliolm-exporter/zh-notebooklm-export-guide.html)**

---

## Support

- Chrome Web Store: <https://chromewebstore.google.com/detail/mlfmgebinmmlfehjdekpjmelfadeklbh>
- Edge Add-ons: <https://microsoftedge.microsoft.com/addons/detail/dblkaeffkamagpbndegbjnjblncjdcfn>
- Issue Tracker: <https://github.com/tomyin1314/foliolm-exporter/issues>
- Contact: `tabwright.dev@gmail.com`
