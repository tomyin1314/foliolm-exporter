(() => {
  /**
   * Update store & contact URLs in ONE place once Chrome Web Store / Edge Add-ons
   * listings are live. Leave empty string "" to scroll smoothly to #install.
   */
  const SITE_CONFIG = {
    version: "v1.0.1",
    chromeStoreUrl: "https://chromewebstore.google.com/detail/mlfmgebinmmlfehjdekpjmelfadeklbh",
    edgeStoreUrl: "https://microsoftedge.microsoft.com/addons/detail/dblkaeffkamagpbndegbjnjblncjdcfn",
    githubUrl: "https://github.com/tomyin1314/foliolm-exporter"
  };

  const I18N = {
    en: {
      // Navigation & shared
      nav_features: "Features",
      nav_formats: "Formats",
      nav_privacy: "Privacy",
      nav_home: "Overview",
      nav_install: "Get Extension",
      footer_copy: "FolioLM Exporter · v1.0.1 · 100% client-side browser extension. Not affiliated with Google.",
      footer_privacy: "Privacy Policy",
      footer_support: "Support",
      footer_formats: "Formats",
      footer_faq: "FAQ",
      footer_install: "Install",

      // Hero
      hero_eyebrow: "v1.0.1 · 248 KB · 100% Local · Zero Login",
      hero_h1: "Own your NotebookLM research. Offline, lossless, forever.",
      hero_lead:
        "Export chats, reports, interactive mind maps, flashcards, and quizzes from NotebookLM and Gemini Notebook into 10 open local formats—without cloud uploads, accounts, or broken CJK typography.",
      hero_cta_primary: "Add to Chrome (Free)",
      hero_cta_edge: "Add to Microsoft Edge",
      hero_cta_privacy: "Read Privacy Policy",
      spec_formats_val: "10 Formats",
      spec_formats_lbl: "Vault · PDF · DOCX · HTML · SVG",
      spec_local_val: "0 Bytes Sent",
      spec_local_lbl: "Pure client-side browser processing",
      spec_domains_val: "2 Domains",
      spec_domains_lbl: "notebooklm.google.com & notebook.google.com",

      // Interactive Workbench
      wb_title: "FolioLM Local Output Preview",
      wb_badge: "Live Interactive Demo",
      wb_tab_mindmap: "Mind Map .html",
      wb_tab_obsidian: "Obsidian .zip",
      wb_tab_pdf: "PDF",
      wb_tab_docx: "Word .docx",
      wb_tab_anki: "Anki .tsv",
      mm_expand_all: "Expand All",
      mm_collapse_all: "Collapse All",
      mm_reset: "Fit",
      mm_hint: "Click any node with a count badge to collapse or expand branches—just like FolioLM's offline HTML export.",
      mm_stats_prefix: "Visible nodes:",
      mm_output_tag: "Standalone offline HTML · zero external scripts",

      // Features Section
      feat_kicker: "Built for real notebooks",
      feat_h2: "Engineered for what other exporters break",
      feat_sub: "Calibrated against live NotebookLM and Gemini Notebook DOMs—not fragile screenshots or half-parsed plain text.",
      cap1_title: "Offline Interactive Mind Maps + 5 Tree Formats",
      cap1_body:
        "Auto-expands collapsed NotebookLM branches before capture, then exports an interactive single-file HTML viewer (expand/collapse + zoom), crisp vector SVG, OPML (XMind / MindNode), Mermaid (.mmd), and Obsidian Canvas.",
      cap2_title: "Multi-Select Merge or Split (.zip) + Obsidian Vault",
      cap2_body:
        "Pick any combination of Chat Q&A, Reports, Mind Maps, Flashcards, and Quizzes. Combine everything into one clean document or split into per-item files inside a .zip with 00-Index.md and [[wikilinks]].",
      cap3_title: "CJK-Safe Direct PDF & Native Word (.docx)",
      cap3_body:
        "Generates binary PDF directly in-browser with clean Chinese/Japanese/Korean typography and automatic Landscape orientation for wide Mind Maps, plus real OOXML .docx with native tables, bold/italic spans, and nested lists.",
      cap4_title: "Deep Gemini Notebook & Virtualized Deck Capture",
      cap4_body:
        "Supports both notebooklm.google.com and notebook.google.com. Automatically steps through 49+ virtualized Flashcards, recovers completed deck screens, captures 6-section Learning Guides, and preserves nested Angular lists.",

      // Formats Section
      fmt_kicker: "10 Open Output Formats",
      fmt_h2: "Every knowledge artifact, in the format you already use",
      fmt_sub: "No proprietary cloud lock-in. Every export downloads straight from browser memory to your local disk.",
      th_format: "Format",
      th_ext: "Output",
      th_best: "Best For",
      th_multi: "Multi-Select Behavior",
      fmt1_name: "Full Notebook Bundle",
      fmt1_best: "Complete Obsidian Vault backup with 00-Index.md, YAML frontmatter, and [[wikilinks]]",
      fmt1_multi: "Packs all selected Q&A, Studio artifacts, and citations into one structured .zip",
      fmt2_name: "Standalone Interactive HTML",
      fmt2_best: "Sharing or archiving expandable/collapsible Mind Maps & documents offline",
      fmt2_multi: "Merge into 1 HTML or split into individual .html files (.zip)",
      fmt3_name: "Direct Binary PDF",
      fmt3_best: "Reading, printing, and clean CJK archival with auto Portrait / Landscape layout",
      fmt3_multi: "Merge into 1 multi-page PDF or split into individual .pdf files (.zip)",
      fmt4_name: "Native Word Document",
      fmt4_best: "Editing reports & study guides in Microsoft Word / WPS with native tables and lists",
      fmt4_multi: "Merge into 1 .docx or split into individual .docx files (.zip)",
      fmt5_name: "Markdown & Obsidian MD",
      fmt5_best: "Clean LaTeX ($...$), nested bullet hierarchy, and Footnote [^1] / Inline / Strip citations",
      fmt5_multi: "Merge into 1 .md or split into individual .md files (.zip)",
      fmt6_name: "Mind Map Vector SVG",
      fmt6_best: "Lossless infinite-zoom vector graphics for Figma, slides, and high-DPI print",
      fmt6_multi: "Auto-packs multiple Mind Maps into a clean .zip",
      fmt7_name: "OPML / XMind Tree",
      fmt7_best: "Re-editing branches natively inside XMind, MindNode, Workflowy, or Dynalist",
      fmt7_multi: "Auto-packs multiple .opml trees into a .zip",
      fmt8_name: "Mermaid Diagram",
      fmt8_best: "Embedding version-controlled mindmap diagrams in GitHub, Notion, or Docs",
      fmt8_multi: "Auto-packs multiple .mmd files into a .zip",
      fmt9_name: "Obsidian Canvas",
      fmt9_best: "Opening spatial node-and-edge maps directly in Obsidian's native Canvas view",
      fmt9_multi: "Auto-packs multiple .canvas files into a .zip",
      fmt10_name: "Anki Flashcards",
      fmt10_best: "Importing full 49+ Flashcard decks and Quiz Q&A straight into Anki spaced repetition",
      fmt10_multi: "Combines selected decks or splits per quiz into tab-separated .tsv",
      scope_note_label: "Transparent scope:",
      scope_note_text:
        "Audio Overviews, Video Overviews, and static Image Infographics remain native inside NotebookLM Studio and are clearly marked as skipped rather than creating empty or broken files.",

      // Privacy Band
      priv_kicker: "Local-first architecture",
      priv_h2: "Zero servers. Zero login. Minimal permissions.",
      priv_lead:
        "Your research notes often contain confidential work documents, unpublished papers, or personal study material. FolioLM was engineered with zero network backends so your content never leaves Chrome.",
      priv_b1: "Zero server uploads, zero third-party analytics SDKs, zero ad pixels.",
      priv_b2: "No account sign-up, no API keys, no remote licensing server calls.",
      priv_b3: "Zero runtime npm dependencies—just a transparent 248 KB extension package.",
      priv_cta: "View Full Privacy Policy →",
      perm_th_key: "Permission / Host",
      perm_th_why: "Why FolioLM requests it",
      perm_activeTab: "Reads the currently open NotebookLM / Gemini Notebook tab only when you click Export.",
      perm_storage: "Stores local UI preferences and hands rendered print HTML to the local preview tab (chrome.storage.local).",
      perm_notebook: "Runs FolioLM on official NotebookLM and Gemini Notebook pages.",
      perm_sandbox: "Captures sandboxed Mind Map, Flashcard, and Quiz iframes rendered by Google inside Studio.",

      // Install Section
      inst_kicker: "Install & Deploy",
      inst_h2: "Ready for Chromium browsers",
      inst_sub: "Works on Google Chrome, Microsoft Edge, Brave, and Arc (Manifest V3). 10 UI languages built-in.",
      inst_store_title: "Chrome Web Store & Microsoft Edge Add-ons",
      inst_store_desc: "Live now on both Chrome Web Store and Microsoft Edge Add-ons for free one-click installation.",
      inst_btn_chrome: "Add to Chrome",
      inst_btn_edge: "Add to Microsoft Edge",
      inst_btn_chrome_live: "Add to Chrome",
      inst_btn_edge_live: "Add to Microsoft Edge",
      inst_local_title: "Load Unpacked Locally (Early Access / QA)",
      inst_local_desc: "Test or run FolioLM v1.0.1 right now from the local extension bundle with zero external dependencies:",
      inst_s1: "Open chrome://extensions (or edge://extensions) and enable Developer Mode.",
      inst_s2: "Click Load unpacked and select the built dist/ folder.",
      inst_s3: "Open any notebook on notebooklm.google.com or notebook.google.com and click the FolioLM toolbar icon.",

      // Privacy Policy Page
      pol_back: "← Back to FolioLM",
      pol_title: "Privacy Policy — FolioLM Exporter",
      pol_effective: "Effective Date: December 5, 2026",
      pol_version: "Extension Version: v1.0.0 (MV3)",
      pol_summary:
        "Short version: FolioLM Exporter runs 100% locally inside your browser. We do not collect, transmit, store, sell, or analyze your notebooks, prompts, notes, mind maps, or exported files on any server.",
      pol_s1_h2: "1. Scope & Architecture",
      pol_s1_p1:
        "FolioLM Exporter (\"FolioLM\") is a strictly client-side browser extension built to export your own conversations, reports, study guides, mind maps, flashcards, and quizzes from notebooklm.google.com and notebook.google.com into local files.",
      pol_s1_p2:
        "Every parser, ZIP packager, OOXML (.docx) generator, SVG/OPML/Mermaid/Canvas serializer, and direct binary PDF renderer executes solely inside your local browser memory.",
      pol_s2_h2: "2. Data Collection & Transmission",
      pol_s2_l1_k: "Zero Server Upload:",
      pol_s2_l1_v: "FolioLM does not operate a backend server and never sends your notebook titles, sources, chat turns, citations, mind maps, flashcards, or generated files over the network.",
      pol_s2_l2_k: "Zero Analytics or Telemetry:",
      pol_s2_l2_v: "FolioLM contains no Google Analytics, Mixpanel, Sentry, ad networks, fingerprinting scripts, or tracking pixels.",
      pol_s2_l3_k: "No Account or Personal Information Required:",
      pol_s2_l3_v: "You do not need to create an account, sign in, or provide an email address to use FolioLM.",
      pol_s3_h2: "3. Browser Permissions Explained",
      pol_s3_p1: "FolioLM requests only the minimal Manifest V3 permissions required to read visible NotebookLM content on user action and save files locally:",
      pol_s3_l1_k: "activeTab:",
      pol_s3_l1_v: "Used only when you interact with FolioLM on an open NotebookLM or Gemini Notebook tab to read the active page DOM and build your requested export locally.",
      pol_s3_l2_k: "storage (chrome.storage.local):",
      pol_s3_l2_v: "Used solely on your local device to temporarily pass rendered Print/PDF HTML to FolioLM's local preview page (print.html) and to store lightweight local preferences (such as selected export options, export count, and UI banner dismissal state). Nothing in storage is synced to external servers.",
      pol_s3_l3_k: "Host Access (notebooklm.google.com, notebook.google.com):",
      pol_s3_l3_v: "Allows FolioLM's content script to discover exportable items (Chat Q&A, Studio artifacts, Notes) inside your open NotebookLM / Gemini Notebook tab.",
      pol_s3_l4_k: "Sandboxed Frame Scope (*.scf.usercontent.goog):",
      pol_s3_l4_v: "NotebookLM renders interactive Mind Maps, Flashcards, and Quizzes inside Google-hosted sandboxed iframes. Scoped frame access allows FolioLM to read those rendered interactive artifacts locally when you trigger an export—without granting access to unrelated websites.",
      pol_s4_h2: "4. Data Retention & Deletion",
      pol_s4_p1:
        "All extracted notebook content is processed transiently in browser memory and written directly to your device via standard browser file downloads. Temporary preview payloads in chrome.storage.local are overwritten on subsequent exports, and all local preferences are permanently removed if you uninstall the extension or clear extension storage.",
      pol_s5_h2: "5. Chrome Web Store User Data Policy Compliance",
      pol_s5_p1:
        "FolioLM Exporter adheres strictly to the Chrome Web Store User Data Policy, including the Limited Use requirements. Because FolioLM performs all processing locally and transmits zero user data off-device, user data is never sold to third parties, never transferred for advertising or lending/creditworthiness purposes, and never used to train external AI models.",
      pol_s6_h2: "6. Changes & Contact",
      pol_s6_p1:
        "If permissions or privacy practices ever change in a future release, this Privacy Policy will be updated with a revised effective date prior to publishing the new extension version. For privacy inquiries or bug reports, please reach out via the extension's official store support tab or project repository.",
      faq_kicker: "Questions",
      faq_h2: "Frequently Asked Questions",
      faq_q1: "What formats can FolioLM Exporter export from NotebookLM?",
      faq_a1:
        "FolioLM supports 10 open local formats: Full Notebook Vault Bundle (.zip with 00-Index.md & [[wikilinks]]), Offline Interactive Mind Map (.html), Direct Binary CJK-safe PDF (.pdf), Native Word (.docx), Markdown & Obsidian Markdown (.md), Vector SVG (.svg), OPML (.opml), Mermaid (.mmd), Obsidian Canvas (.canvas), and Anki Flashcards/Quiz (.tsv).",
      faq_q2: "Does FolioLM support both NotebookLM and Gemini Notebook (notebook.google.com)?",
      faq_a2:
        "Yes. FolioLM runs natively on both notebooklm.google.com and notebook.google.com (Gemini Notebook), plus Google's sandboxed Studio frames (*.scf.usercontent.goog) for Mind Maps, Flashcards, and Quizzes.",
      faq_q3: "How does FolioLM export mind maps without blurry screenshots?",
      faq_a3:
        "Before capturing, FolioLM automatically expands collapsed branches and reconstructs the D3/SVG hierarchy into 5 editable or interactive formats: standalone offline Interactive HTML, lossless vector SVG, OPML for XMind/MindNode/Workflowy, Mermaid (.mmd), and Obsidian Canvas (.canvas).",
      faq_q4: "Does FolioLM preserve CJK characters in PDF, LaTeX math, and inline citations?",
      faq_a4:
        "Yes. Its in-browser PDF generator handles Chinese, Japanese, and Korean typography cleanly with automatic Landscape mode for wide mind maps. Markdown and Obsidian exports preserve $...$ and $$...$$ LaTeX equations and let you switch between Footnotes [^1], Inline [1], or Clean Strip citations.",
      faq_q5: "Is FolioLM free and safe to use without an account or cloud upload?",
      faq_a5:
        "Yes. FolioLM is free (~248 KB, zero runtime npm dependencies), requires no login or API key, contains zero analytics, requests only minimal activeTab and local storage permissions, and performs 100% of parsing and file generation locally inside your browser.",
      faq_q6: "Which NotebookLM Studio items are excluded from export?",
      faq_a6:
        "Audio Overviews, Video Overviews, and static Image Infographics remain native inside NotebookLM Studio for direct download there and are clearly marked as skipped rather than producing empty or broken export files."
    },
    zh: {
      // Navigation & shared
      nav_features: "核心能力",
      nav_formats: "支持格式",
      nav_privacy: "隐私政策",
      nav_home: "产品主页",
      nav_install: "获取扩展",
      footer_copy: "FolioLM Exporter · v1.0.1 · 100% 本地运行的浏览器扩展，与 Google 无隶属关系。",
      footer_privacy: "隐私政策",
      footer_support: "问题反馈",
      footer_formats: "支持格式",
      footer_faq: "常见问题",
      footer_install: "安装方式",

      // Hero
      hero_eyebrow: "v1.0.1 · 仅 248 KB · 100% 本地处理 · 免登录",
      hero_h1: "把 NotebookLM 的研究沉淀，无损归档到本地。",
      hero_lead:
        "一键导出 NotebookLM 与 Gemini Notebook 中的对话、报告、可交互思维导图、闪卡与测验为 10 种开放本地格式——无需上传云端、无需注册账号、中文排版零乱码。",
      hero_cta_primary: "前往 Chrome 商店安装",
      hero_cta_edge: "前往 Edge 商店安装",
      hero_cta_privacy: "查看隐私政策",
      spec_formats_val: "10 种格式",
      spec_formats_lbl: "Vault · PDF · DOCX · 交互导图 · SVG",
      spec_local_val: "0 字节上传",
      spec_local_lbl: "纯浏览器本地解析与生成",
      spec_domains_val: "双域名适配",
      spec_domains_lbl: "notebooklm.google.com 与 notebook.google.com",

      // Interactive Workbench
      wb_title: "FolioLM 本地导出效果预览",
      wb_badge: "可交互实时演示",
      wb_tab_mindmap: "交互导图 .html",
      wb_tab_obsidian: "Obsidian .zip",
      wb_tab_pdf: "直出 PDF",
      wb_tab_docx: "Word .docx",
      wb_tab_anki: "Anki .tsv",
      mm_expand_all: "全部展开",
      mm_collapse_all: "全部折叠",
      mm_reset: "适配",
      mm_hint: "点击带数字角标的节点即可实时展开/折叠分支——这正是 FolioLM 离线 HTML 导图的真实体验。",
      mm_stats_prefix: "当前可见节点：",
      mm_output_tag: "单文件离线 HTML · 零外部脚本依赖",

      // Features Section
      feat_kicker: "专为真实长笔记打造",
      feat_h2: "解决同类导出插件最容易翻车的细节",
      feat_sub: "基于新版 NotebookLM 与 Gemini Notebook 真实页面逐项校准，而不是粗糙截屏或半残纯文本。",
      cap1_title: "离线可交互思维导图 + 5 种专业导图格式",
      cap1_body:
        "导出前自动展开页面中折叠的子分支，支持单文件离线可展开/折叠/缩放 HTML 导图、无损矢量 SVG、OPML（XMind / MindNode 可二次编辑）、Mermaid (.mmd) 与 Obsidian Canvas。",
      cap2_title: "多选「合并 1 份 / 拆分 .zip」+ Obsidian 知识库",
      cap2_body:
        "自由勾选对话、报告、思维导图、闪卡与测验：既可合并为 1 份完整文档，也可拆分为独立文件打包 .zip，并一键生成带 00-Index.md 索引与 [[双链]] 的 Obsidian Vault。",
      cap3_title: "中文零乱码直出 PDF + 原生结构 Word (.docx)",
      cap3_body:
        "浏览器本地直出二进制 PDF，自动匹配中文/日韩字体且宽幅导图自动切换横版；原生 OOXML .docx 完整保留标题层级、原生表格、粗斜体与多级嵌套列表。",
      cap4_title: "深度适配新版 Gemini Notebook 与虚拟化闪卡",
      cap4_body:
        "同时支持 notebooklm.google.com 与 notebook.google.com。自动翻页采集 49+ 虚拟化闪卡、自动恢复总结页、提取 6 板块交互式学习指南并完整保留 Angular 嵌套列表。",

      // Formats Section
      fmt_kicker: "10 种开放本地格式",
      fmt_h2: "每一类知识资产，都落到你顺手的专业工具里",
      fmt_sub: "拒绝云端订阅绑定。所有文件均在浏览器内存中即时生成并直接保存到本地硬盘。",
      th_format: "导出格式",
      th_ext: "文件类型",
      th_best: "适用场景",
      th_multi: "多选导出策略",
      fmt1_name: "整本知识库打包",
      fmt1_best: "一键归档为 Obsidian Vault，内置 00-Index.md 总目录、YAML 元数据与 [[双链]]",
      fmt1_multi: "将所选对话、Studio 产物与引用统一整理进结构化 .zip",
      fmt2_name: "单文件离线交互 HTML",
      fmt2_best: "脱离网络也能自由展开、折叠、缩放查看思维导图与排版文档",
      fmt2_multi: "支持「合并为 1 份 HTML」或「拆分为独立文件 .zip」",
      fmt3_name: "直出二进制 PDF",
      fmt3_best: "中文排版清晰、无方块乱码，宽幅思维导图自动横版防截断",
      fmt3_multi: "支持「合并为 1 份多页 PDF」或「拆分为独立 .pdf 打包 .zip」",
      fmt4_name: "原生 Word 文档",
      fmt4_best: "在 Microsoft Word / WPS 中直接二次编辑报告与指南，保留表格与列表",
      fmt4_multi: "支持「合并为 1 份 .docx」或「拆分为独立 .docx 打包 .zip」",
      fmt5_name: "Markdown / Obsidian MD",
      fmt5_best: "保留 LaTeX ($...$) 公式、多级列表与脚注 [^1] / 行内 / 清除引用模式",
      fmt5_multi: "支持「合并为 1 份 .md」或「拆分为独立 .md 打包 .zip」",
      fmt6_name: "思维导图矢量 SVG",
      fmt6_best: "无限放大不失真，适合插入 PPT、Figma 或高清打印",
      fmt6_multi: "多选导图时自动打包为 .zip 避免文件覆盖",
      fmt7_name: "OPML / XMind 大纲树",
      fmt7_best: "导入 XMind、MindNode、幕布、Workflowy 继续编辑节点",
      fmt7_multi: "多选导图时自动打包为 .zip",
      fmt8_name: "Mermaid 导图代码",
      fmt8_best: "直接粘贴进 GitHub、Notion、飞书或技术文档进行版本管理",
      fmt8_multi: "多选导图时自动打包为 .zip",
      fmt9_name: "Obsidian Canvas 白板",
      fmt9_best: "在 Obsidian 原生白板中以节点连线方式继续发散整理",
      fmt9_multi: "多选导图时自动打包为 .zip",
      fmt10_name: "Anki 记忆卡片",
      fmt10_best: "将 49+ 闪卡组与测验题库清洗去噪后直接导入 Anki 间隔复习",
      fmt10_multi: "自动清洗 UI 杂讯并输出标准制表符分隔 .tsv",
      scope_note_label: "透明能力边界：",
      scope_note_text:
        "音频概览、视频概览与静态信息图属于 NotebookLM Studio 原生媒体，扩展会明确标注跳过而不会生成空白或损坏文件。",

      // Privacy Band
      priv_kicker: "本地优先架构",
      priv_h2: "零服务器 · 零登录 · 最小权限",
      priv_lead:
        "你的 NotebookLM 往往包含公司内部资料、未发表论文或个人核心知识库。FolioLM 从设计之初就没有任何云端服务器，确保你的数据永远只留在本地浏览器中。",
      priv_b1: "零服务器上传，零第三方统计 SDK，零广告追踪代码。",
      priv_b2: "无需注册账号，无需填写 API Key，无任何远程校验请求。",
      priv_b3: "零运行时 npm 外部依赖，打包体积仅 248 KB，干净透明。",
      priv_cta: "阅读完整隐私政策 →",
      perm_th_key: "权限 / 域名范围",
      perm_th_why: "实际用途说明",
      perm_activeTab: "仅在你主动点击导出时读取当前打开的 NotebookLM / Gemini Notebook 标签页内容。",
      perm_storage: "仅使用 chrome.storage.local 本地暂存打印预览 HTML 及界面偏好，绝不上传云端。",
      perm_notebook: "使扩展在 NotebookLM 与 Gemini Notebook 官方页面正常运行。",
      perm_sandbox: "用于采集 Google 沙箱 iframe 内渲染的思维导图、闪卡与测验交互组件。",

      // Install Section
      inst_kicker: "安装与使用",
      inst_h2: "支持主流 Chromium 浏览器",
      inst_sub: "兼容 Google Chrome、Microsoft Edge、Brave 与 Arc（Manifest V3），内置 10 种界面语言自动切换。",
      inst_store_title: "Chrome 应用商店 & Microsoft Edge 加载项",
      inst_store_desc: "现已正式上架 Chrome 应用商店与 Microsoft Edge 加载项商店，点击下方按钮即可免费一键安装。",
      inst_btn_chrome: "前往 Chrome 商店安装",
      inst_btn_edge: "前往 Edge 商店安装",
      inst_btn_chrome_live: "前往 Chrome 商店安装",
      inst_btn_edge_live: "前往 Edge 商店安装",
      inst_local_title: "本地加载体验版（抢先测试 / 自用）",
      inst_local_desc: "无需等待商店审核，可直接从本地构建目录加载 FolioLM v1.0.1：",
      inst_s1: "在浏览器打开 chrome://extensions（或 edge://extensions）并开启「开发者模式」。",
      inst_s2: "点击「加载已解压的扩展程序」，选择项目中的 dist/ 目录。",
      inst_s3: "打开任意 notebooklm.google.com 或 notebook.google.com 笔记本，点击右上角 FolioLM 图标即可导出。",

      // Privacy Policy Page
      pol_back: "← 返回 FolioLM 主页",
      pol_title: "隐私政策 — FolioLM Exporter",
      pol_effective: "生效日期：2026 年 12 月 5 日",
      pol_version: "适用版本：v1.0.0 (Manifest V3)",
      pol_summary:
        "一句话总结：FolioLM Exporter 100% 在你的本地浏览器中运行。我们不会在任何服务器上收集、传输、存储、出售或分析你的笔记本、提问、笔记、思维导图或导出文件。",
      pol_s1_h2: "1. 适用范围与运行架构",
      pol_s1_p1:
        "FolioLM Exporter（以下简称「FolioLM」）是一款完全在客户端本地运行的浏览器扩展，用于将你在 notebooklm.google.com 与 notebook.google.com 中的对话、报告、学习指南、思维导图、闪卡与测验导出为本地文件。",
      pol_s1_p2:
        "所有 DOM 解析、ZIP 打包、原生 Word (.docx) 生成、SVG/OPML/Mermaid/Canvas 转换以及二进制 PDF 渲染均仅在你的本地浏览器内存中完成。",
      pol_s2_h2: "2. 数据收集与网络传输",
      pol_s2_l1_k: "零服务器上传：",
      pol_s2_l1_v: "FolioLM 不运营任何后端服务器，绝不会通过网络发送你的笔记本标题、来源列表、对话内容、引用、思维导图、闪卡或生成的任何文件。",
      pol_s2_l2_k: "零统计与遥测：",
      pol_s2_l2_v: "FolioLM 不包含 Google Analytics、Mixpanel、Sentry、广告网络、设备指纹脚本或任何追踪像素。",
      pol_s2_l3_k: "免账号、不采集个人信息：",
      pol_s2_l3_v: "使用 FolioLM 无需注册账号、无需登录、也无需提供电子邮箱或其他个人身份信息。",
      pol_s3_h2: "3. 浏览器权限说明",
      pol_s3_p1: "FolioLM 仅申请实现本地导出所必需的最小 Manifest V3 权限：",
      pol_s3_l1_k: "activeTab：",
      pol_s3_l1_v: "仅在你于已打开的 NotebookLM 或 Gemini Notebook 标签页主动操作 FolioLM 时使用，用于读取当前页面 DOM 并在本地生成导出文件。",
      pol_s3_l2_k: "storage (chrome.storage.local)：",
      pol_s3_l2_v: "仅在你的本地设备使用，用于向扩展本地预览页（print.html）临时传递排版好的打印/PDF HTML，并保存轻量本地偏好（如导出选项、本地导出计数与评分提示折叠状态），不会同步至任何外部服务器。",
      pol_s3_l3_k: "站点访问权限（notebooklm.google.com、notebook.google.com）：",
      pol_s3_l3_v: "允许内容脚本在你打开的 NotebookLM / Gemini Notebook 页面中识别可导出的对话、Studio 产物与笔记列表。",
      pol_s3_l4_k: "沙箱框架作用域（*.scf.usercontent.goog）：",
      pol_s3_l4_v: "NotebookLM 将可交互思维导图、闪卡与测验渲染在 Google 托管的沙箱 iframe 中。限定该框架域名使 FolioLM 能在你触发导出时于本地提取这些交互内容，同时绝不请求访问无关网站。",
      pol_s4_h2: "4. 数据保留与删除",
      pol_s4_p1:
        "所有提取的笔记内容仅在浏览器内存中临时处理，并通过浏览器标准下载机制直接保存到你的本地设备。chrome.storage.local 中的临时预览数据会在下一次导出时自动覆盖；卸载本扩展或清理浏览器扩展存储即可永久删除全部本地偏好数据。",
      pol_s5_h2: "5. Chrome 应用商店用户数据政策合规声明",
      pol_s5_p1:
        "FolioLM Exporter 严格遵守 Chrome Web Store 用户数据政策（含「有限使用 / Limited Use」条款）。由于所有处理均在设备本地完成且零数据外传，用户数据绝不会被出售给第三方，绝不会用于广告投放或信用评估，也绝不会被用于训练任何外部 AI 模型。",
      pol_s6_h2: "6. 政策更新与联系方式",
      pol_s6_p1:
        "若未来版本涉及权限或隐私实践调整，我们将在发布新版本前更新本隐私政策及生效日期。如有隐私咨询或问题反馈，请通过扩展商店官方支持页或项目仓库与我们联系。",
      faq_kicker: "常见问题",
      faq_h2: "常见问题解答",
      faq_q1: "FolioLM 支持从 NotebookLM 导出哪些本地格式？",
      faq_a1:
        "支持 10 种开放本地格式：整本知识库打包（.zip，含 00-Index.md 与 Obsidian [[双链]]）、离线可交互思维导图（.html）、中日韩不乱码直出 PDF（.pdf）、原生 Word（.docx）、Markdown / Obsidian MD（.md）、矢量 SVG（.svg）、OPML（.opml）、Mermaid（.mmd）、Obsidian Canvas（.canvas）以及 Anki 闪卡/测验（.tsv）。",
      faq_q2: "同时支持经典 NotebookLM 和新版 Gemini Notebook（notebook.google.com）吗？",
      faq_a2:
        "支持。FolioLM 原生适配 notebooklm.google.com 与 notebook.google.com 双域名，并支持读取 Google 沙箱框架（*.scf.usercontent.goog）中的可交互思维导图、闪卡与测验。",
      faq_q3: "导出思维导图不是截图吗？能不能在 XMind / Obsidian 里继续编辑？",
      faq_a3:
        "不是模糊截图。FolioLM 导出前会自动展开折叠分支，并把 D3/SVG 层级树无损重建为 5 种工程/交互格式：单文件离线交互 HTML、无损矢量 SVG、支持 XMind/MindNode/幕布再编辑的 OPML、Mermaid（.mmd）和 Obsidian Canvas（.canvas）。",
      faq_q4: "导出的 PDF 会不会中文乱码？Markdown 能保留公式和引用吗？",
      faq_a4:
        "不会乱码。本地二进制 PDF 渲染器原生支持中文与日韩排版，遇到宽幅导图还会自动切为横向页面。Markdown 与 Obsidian 格式会完整保留 $...$ 与 $$...$$ LaTeX 公式，并支持脚注 [^1] / 行内 [1] / 清除引用三种引用模式切换。",
      faq_q5: "FolioLM 免费吗？用它需要登录或把笔记上传到服务器吗？",
      faq_a5:
        "完全免费（约 248 KB、零运行时第三方依赖），无需注册或登录，不含任何统计埋点；仅申请 activeTab 与本地 storage 最小权限，100% 在浏览器本地完成解析与下载。",
      faq_q6: "哪些 Studio 内容不会包含在导出包里？",
      faq_a6:
        "Audio Overviews（音频概览）、Video Overviews（视频概览）以及静态图片信息图需在 NotebookLM Studio 原生界面直接下载，FolioLM 会在界面上明确提示已跳过，避免导出空文件或损坏文件。"
    }
  };

  // Interactive Mind Map Demo Trees (bilingual)
  const MINDMAP_DATA = {
    en: {
      id: "root",
      label: "NotebookLM Archive",
      children: [
        {
          id: "b1",
          label: "Studio Artifacts",
          children: [
            { id: "b1_1", label: "Interactive Map (56 nodes)" },
            { id: "b1_2", label: "Learning Guide (6 sections)" },
            { id: "b1_3", label: "Flashcards Deck (49 cards)" }
          ]
        },
        {
          id: "b2",
          label: "Multi-Select Mode",
          children: [
            { id: "b2_1", label: "Merge into 1 Document" },
            { id: "b2_2", label: "Split Files (.zip)" },
            { id: "b2_3", label: "Obsidian Vault (Index)" }
          ]
        },
        {
          id: "b3",
          label: "100% Local Output",
          children: [
            { id: "b3_1", label: "CJK-Safe Direct PDF" },
            { id: "b3_2", label: "Native Word (.docx)" },
            { id: "b3_3", label: "SVG · OPML · Mermaid" }
          ]
        }
      ]
    },
    zh: {
      id: "root",
      label: "NotebookLM 研究归档",
      children: [
        {
          id: "b1",
          label: "Studio 产物",
          children: [
            { id: "b1_1", label: "交互思维导图（56 节点）" },
            { id: "b1_2", label: "深度报告与指南（6 板块）" },
            { id: "b1_3", label: "虚拟化闪卡（49 张）" }
          ]
        },
        {
          id: "b2",
          label: "多选导出策略",
          children: [
            { id: "b2_1", label: "合并为 1 份完整文档" },
            { id: "b2_2", label: "拆分为独立文件（.zip）" },
            { id: "b2_3", label: "Obsidian 双链知识库" }
          ]
        },
        {
          id: "b3",
          label: "本地无损输出",
          children: [
            { id: "b3_1", label: "中文零乱码直出 PDF" },
            { id: "b3_2", label: "原生结构 Word（.docx）" },
            { id: "b3_3", label: "SVG · OPML · Mermaid" }
          ]
        }
      ]
    }
  };

  // Format preview contents (bilingual — 100% generic public research sample)
  const PREVIEW_CONTENT = {
    en: {
      obsidianTreeTitle: "llm-research-vault.zip",
      obsidianCode:
        '<span class="code-muted">---</span>\n' +
        '<span class="code-accent">title:</span> "LLM Inference &amp; RAG Study Notes"\n' +
        '<span class="code-accent">source:</span> "https://notebooklm.google.com/notebook/..."\n' +
        '<span class="code-accent">exported_by:</span> "FolioLM Exporter v1.0.0"\n' +
        '<span class="code-accent">tags:</span> [notebooklm, research, local-archive]\n' +
        '<span class="code-muted">---</span>\n\n' +
        '<span class="code-indigo"># 00-Index</span>\n' +
        '- [[01-Chat-QA|Chat Q&amp;A (20 turns · 17 sources)]]\n' +
        '- [[02-Reports/RAG-Evaluation-Guide|RAG Evaluation Guide]]\n' +
        '- [[03-MindMaps/Inference-Systems.canvas|Inference Systems Mind Map]]\n' +
        '- [[04-Study/Flashcards.tsv|Flashcards (49 Anki cards)]]\n\n' +
        '## Key Equation &amp; Citation\n' +
        'Attention complexity scales as $O(N^2 \\cdot d)$ with KV cache reuse [^1].\n\n' +
        '<span class="code-muted">[^1]: Source #4 — Efficient Transformer Inference Survey, Section 3.2</span>',
      pdfMetaLeft: "Direct Binary PDF · Auto Portrait / Landscape",
      pdfMetaRight: "Page 1 / 11 · CJK Ready",
      pdfTitle: "RAG Evaluation & Retrieval Benchmarks Guide",
      pdfBullets: [
        "Zero external font server — embeds crisp local CJK & Latin glyphs cleanly.",
        "Multi-level nested lists preserved accurately without flattening.",
        "Wide Mind Maps automatically render in Landscape orientation so labels never clip."
      ],
      pdfCol1: "Export Mode",
      pdfCol2: "Selected Items",
      pdfCol3: "Generated File",
      pdfRow1: ["Merge 1 Doc", "Chat + Report + Mind Map", "Research-Archive.pdf (11 pages)"],
      pdfRow2: ["Split (.zip)", "4 Studio Artifacts", "Research-Archive-pdfs.zip (4 PDFs)"],
      docxMetaLeft: "Native OOXML (.docx) · Zero External Dependencies",
      docxMetaRight: "Word / WPS Ready",
      docxTitle: "Comparison Matrix — Chunking Strategies",
      docxIntro: "Native Word headings, bold/italic inline runs, nested lists, and editable OOXML tables:",
      docxCol1: "Strategy",
      docxCol2: "Chunk Size",
      docxCol3: "Best Tradeoff",
      docxRow1: ["Fixed Window", "512 tokens", "Fast indexing · predictable latency"],
      docxRow2: ["Semantic Split", "Dynamic", "Higher recall · preserves topic boundaries"],
      ankiCode:
        '<span class="code-muted"># Anki Tab-Separated Import (.tsv) · UI chrome automatically stripped</span>\n' +
        '<span class="code-accent">Why does KV caching speed up autoregressive decoding?</span>\tIt reuses past key/value tensors so each new token avoids recomputing earlier layers.\n' +
        '<span class="code-accent">How does FolioLM capture 49+ NotebookLM flashcards?</span>\tSteps through virtualized carousel slides locally and sorts cards 1..49 cleanly.\n' +
        '<span class="code-accent">Which citation formats are supported in Markdown?</span>\tObsidian footnotes [^1], inline brackets [1], or Clean Strip.'
    },
    zh: {
      obsidianTreeTitle: "AI研究笔记-vault.zip",
      obsidianCode:
        '<span class="code-muted">---</span>\n' +
        '<span class="code-accent">title:</span> "大模型推理与 RAG 研究笔记"\n' +
        '<span class="code-accent">source:</span> "https://notebooklm.google.com/notebook/..."\n' +
        '<span class="code-accent">exported_by:</span> "FolioLM Exporter v1.0.0"\n' +
        '<span class="code-accent">tags:</span> [notebooklm, obsidian, 本地归档]\n' +
        '<span class="code-muted">---</span>\n\n' +
        '<span class="code-indigo"># 00-Index 总索引</span>\n' +
        '- [[01-Chat-QA|对话问答（20 组问答 · 17 个来源）]]\n' +
        '- [[02-Reports/RAG检索评测实战指南|RAG 检索评测实战指南]]\n' +
        '- [[03-MindMaps/推理优化知识图谱.canvas|推理优化思维导图]]\n' +
        '- [[04-Study/论文记忆闪卡.tsv|论文记忆闪卡（49 张 Anki 卡片）]]\n\n' +
        '## 核心公式与脚注引用\n' +
        '自注意力计算复杂度为 $O(N^2 \\cdot d)$，引入 KV Cache 可显著降低解码开销 [^1]。\n\n' +
        '<span class="code-muted">[^1]: 来源 #4 — 高效 Transformer 推理架构综述 第 3.2 节</span>',
      pdfMetaLeft: "本地直出二进制 PDF · 自动横竖版",
      pdfMetaRight: "第 1 / 11 页 · 中文零乱码",
      pdfTitle: "RAG 检索增强与评测体系实战指南",
      pdfBullets: [
        "内置中文排版兼容方案，彻底告别同行常见的中文方块乱码与截断。",
        "完整还原新版 Gemini Notebook 多级嵌套列表结构，层级不塌陷。",
        "导出宽幅思维导图时自动切换为横向页面，节点文字清晰锐利。"
      ],
      pdfCol1: "多选模式",
      pdfCol2: "勾选范围",
      pdfCol3: "本地导出结果",
      pdfRow1: ["合并为 1 份", "对话 + 报告 + 导图", "AI研究笔记.pdf（11 页完整文档）"],
      pdfRow2: ["拆分为独立文件", "4 项 Studio 产物", "AI研究笔记-pdfs.zip（含 4 个独立 PDF）"],
      docxMetaLeft: "原生 OOXML (.docx) · 零外部依赖",
      docxMetaRight: "Word / WPS 直接编辑",
      docxTitle: "文档切分策略对比矩阵",
      docxIntro: "真实生成 Word 原生标题样式、粗斜体文本、嵌套列表与可编辑表格：",
      docxCol1: "切分策略",
      docxCol2: "分块长度",
      docxCol3: "核心优势与取舍",
      docxRow1: ["固定滑窗切分", "512 tokens", "索引构建快 · 延迟可控"],
      docxRow2: ["语义边界切分", "动态自适应", "召回率更高 · 完整保留上下文主题"],
      ankiCode:
        '<span class="code-muted"># Anki 标准制表符导入文件 (.tsv) · 已自动清除按钮与图标杂讯</span>\n' +
        '<span class="code-accent">KV Cache 如何加速自回归解码？</span>\t缓存历史 Token 的 Key/Value 张量，避免生成新 Token 时重复计算前序层。\n' +
        '<span class="code-accent">FolioLM 如何完整导出 49 张虚拟化闪卡？</span>\t自动逐卡步进翻页并在本地按 1..49 题号重排去噪。\n' +
        '<span class="code-accent">Markdown 导出支持哪些引用格式？</span>\t支持 Obsidian 脚注 [^1]、行内标注 [1] 以及纯净无引用模式。'
    }
  };

  let currentLang = "en";
  let currentZoom = 1;
  const collapsedNodes = new Set();

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("lang");
    if (q === "zh" || q === "en") return q;

    try {
      const saved = window.localStorage.getItem("foliolm_site_lang");
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage errors in restricted modes
    }

    // Keep privacy.html in English by default for store reviewers unless zh explicitly requested
    const isPrivacy = document.body.dataset.page === "privacy";
    if (isPrivacy) return "en";

    const navLang = (navigator.language || "").toLowerCase();
    return navLang.startsWith("zh") ? "zh" : "en";
  }

  function applyStoreLinks(lang) {
    const dict = I18N[lang] || I18N.en;
    const chromeLinks = document.querySelectorAll("[data-store-link='chrome']");
    const edgeLinks = document.querySelectorAll("[data-store-link='edge']");

    chromeLinks.forEach((el) => {
      if (SITE_CONFIG.chromeStoreUrl) {
        el.setAttribute("href", SITE_CONFIG.chromeStoreUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        if (el.getAttribute("data-i18n") === "inst_btn_chrome") {
          el.textContent = dict.inst_btn_chrome_live;
        }
      }
    });

    edgeLinks.forEach((el) => {
      if (SITE_CONFIG.edgeStoreUrl) {
        el.setAttribute("href", SITE_CONFIG.edgeStoreUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        if (el.getAttribute("data-i18n") === "inst_btn_edge") {
          el.textContent = dict.inst_btn_edge_live;
        }
      }
    });
  }

  function applyTranslations(lang) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    applyStoreLinks(lang);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    renderFormatPreviews(lang);
    renderDemoMindMap();
  }

  function renderFormatPreviews(lang) {
    const data = PREVIEW_CONTENT[lang] || PREVIEW_CONTENT.en;
    const setHtml = (id, html) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = html;
    };
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText("pv-obsidian-tree-title", data.obsidianTreeTitle);
    setHtml("pv-obsidian-code", data.obsidianCode);

    setText("pv-pdf-meta-left", data.pdfMetaLeft);
    setText("pv-pdf-meta-right", data.pdfMetaRight);
    setText("pv-pdf-title", data.pdfTitle);
    const pdfList = document.getElementById("pv-pdf-list");
    if (pdfList) {
      pdfList.innerHTML = data.pdfBullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    }
    setText("pv-pdf-c1", data.pdfCol1);
    setText("pv-pdf-c2", data.pdfCol2);
    setText("pv-pdf-c3", data.pdfCol3);
    setText("pv-pdf-r1c1", data.pdfRow1[0]);
    setText("pv-pdf-r1c2", data.pdfRow1[1]);
    setText("pv-pdf-r1c3", data.pdfRow1[2]);
    setText("pv-pdf-r2c1", data.pdfRow2[0]);
    setText("pv-pdf-r2c2", data.pdfRow2[1]);
    setText("pv-pdf-r2c3", data.pdfRow2[2]);

    setText("pv-docx-meta-left", data.docxMetaLeft);
    setText("pv-docx-meta-right", data.docxMetaRight);
    setText("pv-docx-title", data.docxTitle);
    setText("pv-docx-intro", data.docxIntro);
    setText("pv-docx-c1", data.docxCol1);
    setText("pv-docx-c2", data.docxCol2);
    setText("pv-docx-c3", data.docxCol3);
    setText("pv-docx-r1c1", data.docxRow1[0]);
    setText("pv-docx-r1c2", data.docxRow1[1]);
    setText("pv-docx-r1c3", data.docxRow1[2]);
    setText("pv-docx-r2c1", data.docxRow2[0]);
    setText("pv-docx-r2c2", data.docxRow2[1]);
    setText("pv-docx-r2c3", data.docxRow2[2]);

    setHtml("pv-anki-code", data.ankiCode);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function countDescendants(node) {
    if (!node.children || !node.children.length) return 0;
    return node.children.reduce((acc, ch) => acc + 1 + countDescendants(ch), 0);
  }

  function estimateBoxWidth(text, hasBadge) {
    let units = 0;
    for (const ch of text) {
      units += ch.charCodeAt(0) > 255 ? 12.6 : 7.0;
    }
    return Math.max(104, Math.ceil(units + 26 + (hasBadge ? 24 : 0)));
  }

  function renderDemoMindMap() {
    const svg = document.getElementById("demo-mindmap-svg");
    if (!svg) return;

    const rootData = MINDMAP_DATA[currentLang] || MINDMAP_DATA.en;
    const totalCount = 1 + countDescendants(rootData);

    const rowHeight = 35;
    const colGap = 28;
    const padX = 14;
    const padY = 14;
    const nodeHeight = 28;

    const nodes = [];
    const edges = [];

    function measureVisible(node, depth) {
      const hasChildren = Array.isArray(node.children) && node.children.length > 0;
      const isCollapsed = collapsedNodes.has(node.id);
      const width = estimateBoxWidth(node.label, hasChildren);

      const layoutNode = {
        id: node.id,
        label: node.label,
        depth,
        width,
        hasChildren,
        isCollapsed,
        childCount: hasChildren ? countDescendants(node) : 0,
        children: []
      };

      if (hasChildren && !isCollapsed) {
        layoutNode.children = node.children.map((ch) => measureVisible(ch, depth + 1));
        layoutNode.span = layoutNode.children.reduce((sum, ch) => sum + ch.span, 0);
      } else {
        layoutNode.span = 1;
      }
      return layoutNode;
    }

    const tree = measureVisible(rootData, 0);

    // Compute max width per depth column for clean column alignment
    const colMaxWidth = [];
    function collectColWidths(n) {
      colMaxWidth[n.depth] = Math.max(colMaxWidth[n.depth] || 0, n.width);
      n.children.forEach(collectColWidths);
    }
    collectColWidths(tree);

    const colX = [];
    let cursorX = padX;
    for (let d = 0; d < colMaxWidth.length; d++) {
      colX[d] = cursorX;
      cursorX += colMaxWidth[d] + colGap;
    }

    let visibleCount = 0;
    let maxRight = 0;
    let maxBottom = 0;

    function assignCoords(n, startRow) {
      visibleCount += 1;
      const x = colX[n.depth];
      let y;
      if (n.children.length === 0) {
        y = padY + startRow * rowHeight;
      } else {
        let childRow = startRow;
        const childYs = [];
        for (const ch of n.children) {
          const cy = assignCoords(ch, childRow);
          childYs.push(cy);
          childRow += ch.span;
        }
        y = (childYs[0] + childYs[childYs.length - 1]) / 2;
      }

      n.x = x;
      n.y = y;
      maxRight = Math.max(maxRight, x + n.width);
      maxBottom = Math.max(maxBottom, y + nodeHeight);
      nodes.push(n);

      for (const ch of n.children) {
        edges.push({ from: n, to: ch });
      }
      return y;
    }

    assignCoords(tree, 0);

    const svgWidth = Math.ceil(maxRight + padX);
    const svgHeight = Math.max(220, Math.ceil(maxBottom + padY));

    const wrap = svg.parentElement;
    const availW = wrap && wrap.clientWidth > 60 ? wrap.clientWidth - 24 : 560;
    const fitScale = Math.min(1, availW / svgWidth);
    const effectiveScale = Number((fitScale * currentZoom).toFixed(3));
    const displayW = Math.round(svgWidth * effectiveScale);
    const displayH = Math.round(svgHeight * effectiveScale);

    svg.setAttribute("viewBox", `0 0 ${svgWidth} ${svgHeight}`);
    svg.setAttribute("width", String(displayW));
    svg.setAttribute("height", String(displayH));
    svg.setAttribute("data-zoom", String(currentZoom));
    svg.style.width = `${displayW}px`;
    svg.style.height = `${displayH}px`;

    const paletteByDepth = [
      { fill: "#0F766E", stroke: "#0B5D57", text: "#FFFFFF", badgeBg: "#115E59", badgeText: "#CCFBF1" },
      { fill: "#E6F5F2", stroke: "#5FB8A9", text: "#0C1618", badgeBg: "#0F766E", badgeText: "#FFFFFF" },
      { fill: "#FFFFFF", stroke: "#CBD6DB", text: "#1E2F34", badgeBg: "#EEF2FF", badgeText: "#3730A3" }
    ];

    const edgeSvg = edges
      .map(({ from, to }) => {
        const x1 = from.x + from.width;
        const y1 = from.y + nodeHeight / 2;
        const x2 = to.x;
        const y2 = to.y + nodeHeight / 2;
        const mid = (x1 + x2) / 2;
        return `<path d="M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}" fill="none" stroke="#9BB6BC" stroke-width="1.5"/>`;
      })
      .join("");

    const nodeSvg = nodes
      .map((n) => {
        const style = paletteByDepth[Math.min(n.depth, paletteByDepth.length - 1)];
        const badgeSvg = n.hasChildren
          ? `<g transform="translate(${n.x + n.width - 21}, ${n.y + 5})">
               <rect width="16" height="18" rx="9" fill="${style.badgeBg}"/>
               <text x="8" y="12.5" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="${style.badgeText}">${n.isCollapsed ? "+" + n.childCount : "−"}</text>
             </g>`
          : "";

        return `<g class="mm-node-group" data-node-id="${escapeHtml(n.id)}" tabindex="${n.hasChildren ? "0" : "-1"}" role="${n.hasChildren ? "button" : "presentation"}" aria-label="${escapeHtml(n.label)}">
          <rect class="mm-node-box" x="${n.x}" y="${n.y}" width="${n.width}" height="${nodeHeight}" rx="7" fill="${style.fill}" stroke="${style.stroke}" stroke-width="1.2"/>
          <text x="${n.x + 11}" y="${n.y + 18}" font-family="var(--font-sans)" font-size="12" font-weight="${n.depth === 0 ? "700" : "600"}" fill="${style.text}">${escapeHtml(n.label)}</text>
          ${badgeSvg}
        </g>`;
      })
      .join("");

    svg.innerHTML = `<g>${edgeSvg}</g><g>${nodeSvg}</g>`;

    const statsEl = document.getElementById("mm-node-stats");
    if (statsEl) {
      const prefix = (I18N[currentLang] || I18N.en).mm_stats_prefix;
      statsEl.textContent = `${prefix} ${visibleCount} / ${totalCount}`;
    }

    const zoomResetBtn = document.getElementById("mm-zoom-reset");
    if (zoomResetBtn) {
      zoomResetBtn.textContent = currentZoom === 1
        ? (I18N[currentLang] || I18N.en).mm_reset
        : `${Math.round(currentZoom * 100)}%`;
    }
  }

  function toggleNode(nodeId) {
    if (!nodeId) return;
    if (collapsedNodes.has(nodeId)) {
      collapsedNodes.delete(nodeId);
    } else {
      collapsedNodes.add(nodeId);
    }
    renderDemoMindMap();
  }

  function setupWorkbench() {
    const tabs = document.querySelectorAll(".wb-tab");
    const panels = document.querySelectorAll(".wb-panel");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        panels.forEach((panel) => {
          panel.classList.toggle("is-active", panel.dataset.panel === target);
        });
      });
    });

    const svg = document.getElementById("demo-mindmap-svg");
    if (svg) {
      svg.addEventListener("click", (evt) => {
        const group = evt.target.closest(".mm-node-group");
        if (!group) return;
        const id = group.getAttribute("data-node-id");
        // Only toggle nodes that have children
        if (group.getAttribute("role") === "button") {
          toggleNode(id);
        }
      });

      svg.addEventListener("keydown", (evt) => {
        if (evt.key !== "Enter" && evt.key !== " ") return;
        const group = evt.target.closest(".mm-node-group");
        if (!group || group.getAttribute("role") !== "button") return;
        evt.preventDefault();
        toggleNode(group.getAttribute("data-node-id"));
      });
    }

    const expandBtn = document.getElementById("mm-expand-all");
    const collapseBtn = document.getElementById("mm-collapse-all");
    const zoomInBtn = document.getElementById("mm-zoom-in");
    const zoomOutBtn = document.getElementById("mm-zoom-out");
    const zoomResetBtn = document.getElementById("mm-zoom-reset");

    if (expandBtn) {
      expandBtn.addEventListener("click", () => {
        collapsedNodes.clear();
        renderDemoMindMap();
      });
    }

    if (collapseBtn) {
      collapseBtn.addEventListener("click", () => {
        collapsedNodes.clear();
        ["b1", "b2", "b3"].forEach((id) => collapsedNodes.add(id));
        renderDemoMindMap();
      });
    }

    if (zoomInBtn) {
      zoomInBtn.addEventListener("click", () => {
        currentZoom = Math.min(1.4, Number((currentZoom + 0.15).toFixed(2)));
        renderDemoMindMap();
      });
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener("click", () => {
        currentZoom = Math.max(0.7, Number((currentZoom - 0.15).toFixed(2)));
        renderDemoMindMap();
      });
    }

    if (zoomResetBtn) {
      zoomResetBtn.addEventListener("click", () => {
        currentZoom = 1;
        renderDemoMindMap();
      });
    }
  }

  function setupLangSwitcher() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.dataset.lang;
        if (lang !== "en" && lang !== "zh") return;
        try {
          window.localStorage.setItem("foliolm_site_lang", lang);
        } catch (_) {
          // Ignore storage errors
        }
        applyTranslations(lang);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupLangSwitcher();
    setupWorkbench();
    applyTranslations(detectInitialLang());
    window.addEventListener("resize", () => {
      renderDemoMindMap();
    });
  });
})();
