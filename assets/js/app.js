(function () {
  "use strict";

  const STORAGE_THEME = "f01_zed_theme";
  const STORAGE_SIZE = "f01_zed_size";
  const STORAGE_FONT = "f01_zed_heading_font";
  const STORAGE_DONE = "f01_completed_chapters";
  const STORAGE_SIDEBAR = "f01_sidebar_collapsed";
  const STORAGE_GROUPS = "f01_closed_groups";

  const THEMES = [
    { id: "one-dark", label: "One Dark" },
    { id: "one-light", label: "One Light" },
    { id: "zed-paper", label: "Paper" },
  ];

  const data = window.COURSE_DATA;
  if (!data) return;

  // Flatten chapters in order
  const allChapters = [];
  data.groups.forEach((group) => {
    group.chapters.forEach((ch) => {
      allChapters.push({
        ...ch,
        groupId: group.id,
        groupTitle: group.title,
        lpiTopic: group.lpiTopic,
      });
    });
  });

  const allPages = [data.home, ...allChapters];
  const currentId = document.body.getAttribute("data-page") || "index";
  const currentIdx = allPages.findIndex((p) => p.id === currentId);
  const currentPage = allPages[currentIdx] || data.home;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getStoredSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveStoredSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch {
      // ignore storage errors
    }
  }

  function getThemeLabel(themeId) {
    const found = THEMES.find((t) => t.id === themeId);
    return found ? found.label : "One Dark";
  }

  function setTheme(themeId) {
    document.documentElement.setAttribute("data-theme", themeId);
    try {
      localStorage.setItem(STORAGE_THEME, themeId);
    } catch {
      /* noop */
    }
    const label = getThemeLabel(themeId);
    const statusLabel = document.getElementById("themeStatusLabel");
    if (statusLabel) statusLabel.textContent = label;
    document.querySelectorAll("[data-set-theme]").forEach((b) => {
      b.classList.toggle("active", b.dataset.setTheme === themeId);
    });
  }

  function cycleTheme() {
    const current =
      document.documentElement.getAttribute("data-theme") || "one-dark";
    const idx = THEMES.findIndex((t) => t.id === current);
    const next = THEMES[(idx + 1) % THEMES.length];
    setTheme(next.id);
  }

  function applySavedPrefs() {
    const theme = localStorage.getItem(STORAGE_THEME) || "one-dark";
    const size = localStorage.getItem(STORAGE_SIZE) || "md";
    const font = localStorage.getItem(STORAGE_FONT) || "technical";
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-size", size);
    document.documentElement.setAttribute("data-font", font);

    if (
      window.innerWidth > 1024 &&
      localStorage.getItem(STORAGE_SIDEBAR) === "1"
    ) {
      document.body.classList.add("sidebar-collapsed");
    }
  }

  function toggleDock() {
    if (window.innerWidth <= 1024) {
      document.body.classList.toggle("sidebar-mobile-open");
    } else {
      document.body.classList.toggle("sidebar-collapsed");
      try {
        localStorage.setItem(
          STORAGE_SIDEBAR,
          document.body.classList.contains("sidebar-collapsed") ? "1" : "0",
        );
      } catch {
        /* noop */
      }
    }
  }

  function buildShell() {
    const mainEl = document.querySelector("main.book-content");
    if (!mainEl) return;

    const completed = getStoredSet(STORAGE_DONE);
    const closedGroups = getStoredSet(STORAGE_GROUPS);
    const activeTheme =
      document.documentElement.getAttribute("data-theme") || "one-dark";

    const shell = document.createElement("div");
    shell.className = "book-shell";

    // Left Project Dock (Zed Project Panel)
    const sidebar = document.createElement("aside");
    sidebar.className = "book-sidebar";
    sidebar.setAttribute("aria-label", "Project Panel — Daftar Materi");

    let navHtml = `
      <div class="sidebar-brand">
        <a href="index.html">
          <span class="zed-mark">01</span>
          <h2 class="sidebar-brand-title">linux-essentials</h2>
        </a>
        <span class="sidebar-version-tag">LPI 2.0</span>
      </div>
      <div class="sidebar-search">
        <div class="search-input-wrap">
          <input type="search" id="courseSearchInput" class="search-input" placeholder="Filter bab atau perintah..." autocomplete="off" />
          <kbd class="z-kbd search-kbd">/</kbd>
        </div>
        <div id="courseSearchResults" class="search-results" role="listbox"></div>
      </div>
      <div class="sidebar-progress">
        <div class="progress-row">
          <span>progress</span>
          <strong id="progressLabel">0/${allChapters.length}</strong>
        </div>
        <div class="progress-track">
          <div id="progressFill" class="progress-fill"></div>
        </div>
      </div>
      <nav class="sidebar-nav">
        <a href="${data.home.file}" class="nav-home-link ${currentId === "index" ? "active" : ""}">
          <span>README.md</span>
          <span style="color: var(--text-subtle); font-size: 11px; margin-left: auto;">Pengantar</span>
        </a>
    `;

    data.groups.forEach((group) => {
      const containsActive = group.chapters.some((c) => c.id === currentId);
      const isOpen = containsActive || !closedGroups.has(group.id);
      navHtml += `
        <div class="nav-group ${isOpen ? "open" : ""}" data-group-id="${group.id}">
          <button type="button" class="nav-group-toggle" aria-expanded="${isOpen ? "true" : "false"}">
            <span class="nav-chevron">&#8250;</span>
            <span class="nav-group-label">${escapeHtml(group.title)}</span>
          </button>
          <ul class="nav-list">
      `;
      group.chapters.forEach((ch) => {
        const isActive = ch.id === currentId;
        const isDone = completed.has(ch.id);
        navHtml += `
            <li>
              <a href="${ch.file}" data-ch-id="${ch.id}" class="nav-link ${isActive ? "active" : ""} ${isDone ? "completed" : ""}">
                <span><span class="nav-link-code">${escapeHtml(ch.code)}</span> ${escapeHtml(ch.title)}</span>
                <span class="nav-done-dot" title="Selesai">&#10003;</span>
              </a>
            </li>
        `;
      });
      navHtml += `</ul></div>`;
    });

    navHtml += `
      </nav>
      <div class="sidebar-footer">${escapeHtml(data.sourceNote)}</div>
    `;
    sidebar.innerHTML = navHtml;

    const backdrop = document.createElement("div");
    backdrop.className = "sidebar-backdrop";
    backdrop.id = "sidebarBackdrop";

    // Center Workspace Body
    const bookBody = document.createElement("div");
    bookBody.className = "book-body";

    const prevPage = currentIdx > 0 ? allPages[currentIdx - 1] : null;
    const nextPage =
      currentIdx >= 0 && currentIdx < allPages.length - 1
        ? allPages[currentIdx + 1]
        : null;

    const topbar = document.createElement("header");
    topbar.className = "book-topbar";

    const crumbHtml =
      currentId === "index"
        ? `<span class="crumb-parent"><span>fase-01</span><span class="crumb-sep">/</span></span><span class="crumb-active">README.md</span>`
        : `<span class="crumb-parent"><span>fase-01</span><span class="crumb-sep">/</span><span>${escapeHtml((currentPage.lpiTopic || "").toLowerCase().replace(/\s+/g, "-"))}</span><span class="crumb-sep">/</span></span><span class="crumb-active">${escapeHtml(currentPage.code)} ${escapeHtml(currentPage.title)}</span>`;

    const prevBtnHtml = prevPage
      ? `<a href="${prevPage.file}" class="nav-step-btn" title="Sebelumnya: ${escapeHtml(prevPage.code)} ${escapeHtml(prevPage.title)}" aria-label="Bab Sebelumnya"><span class="step-arrow">&lsaquo;</span><span class="step-text">Prev</span></a>`
      : `<span class="nav-step-btn disabled" aria-disabled="true"><span class="step-arrow">&lsaquo;</span><span class="step-text">Prev</span></span>`;

    const nextBtnHtml = nextPage
      ? `<a href="${nextPage.file}" class="nav-step-btn" title="Berikutnya: ${escapeHtml(nextPage.code)} ${escapeHtml(nextPage.title)}" aria-label="Bab Berikutnya"><span class="step-text">Next</span><span class="step-arrow">&rsaquo;</span></a>`
      : `<span class="nav-step-btn disabled" aria-disabled="true"><span class="step-text">Next</span><span class="step-arrow">&rsaquo;</span></span>`;

    topbar.innerHTML = `
      <div class="topbar-left">
        <button type="button" id="toggleSidebarBtn" class="icon-btn" title="Toggle Project Panel ([)" aria-label="Toggle Project Panel">&#9776;</button>
        <div class="topbar-breadcrumbs" title="${escapeHtml(currentPage.title)}">${crumbHtml}</div>
      </div>
      <div class="topbar-right">
        <div class="nav-step-group" role="navigation" aria-label="Navigasi Bab">
          ${prevBtnHtml}
          ${nextBtnHtml}
        </div>
        <button type="button" id="openPaletteBtn" class="cmd-trigger-btn" title="Buka Command Palette (Ctrl+K atau /)" aria-label="Buka Pencarian">
          <span class="cmd-search-icon" aria-hidden="true">&#8981;</span>
          <span class="cmd-label">Cari...</span>
          <kbd class="z-kbd cmd-kbd">Ctrl K</kbd>
        </button>
        <div class="font-settings-wrap">
          <button type="button" id="fontSettingsBtn" class="icon-btn" title="Pengaturan Tema &amp; Tipografi" aria-label="Pengaturan Tampilan">Aa</button>
          <div id="fontPopover" class="font-popover" role="dialog" aria-label="Pengaturan Tampilan">
            <div class="popover-section">
              <span class="popover-label">Zed Theme</span>
              <div class="btn-group">
                <button type="button" class="seg-btn" data-set-theme="one-dark">One Dark</button>
                <button type="button" class="seg-btn" data-set-theme="one-light">One Light</button>
                <button type="button" class="seg-btn" data-set-theme="zed-paper">Paper</button>
              </div>
            </div>
            <div class="popover-section">
              <span class="popover-label">Buffer Font Size</span>
              <div class="btn-group">
                <button type="button" class="seg-btn" data-set-size="sm">14px</button>
                <button type="button" class="seg-btn" data-set-size="md">15.5px</button>
                <button type="button" class="seg-btn" data-set-size="lg">17px</button>
              </div>
            </div>
            <div class="popover-section">
              <span class="popover-label">Heading Style</span>
              <div class="btn-group two-col">
                <button type="button" class="seg-btn" data-set-font="technical">IBM Plex Sans</button>
                <button type="button" class="seg-btn" data-set-font="editorial">IBM Plex Serif</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const stage = document.createElement("div");
    stage.className = "book-stage";

    mainEl.parentNode.insertBefore(shell, mainEl);
    stage.appendChild(mainEl);

    // Right Outline Dock
    const tocAside = document.createElement("aside");
    tocAside.className = "page-toc";
    tocAside.setAttribute("aria-label", "Outline");
    tocAside.innerHTML = `<p class="page-toc-title">Outline</p><ul class="page-toc-list" id="pageTocList"></ul>`;
    stage.appendChild(tocAside);

    bookBody.appendChild(topbar);
    bookBody.appendChild(stage);

    shell.appendChild(sidebar);
    shell.appendChild(backdrop);
    shell.appendChild(bookBody);

    // Bottom Zed Status Bar (Zero duplication: page context + scroll depth + theme)
    const statusBar = document.createElement("footer");
    statusBar.className = "zed-statusbar";
    const objStatus = currentPage.objective
      ? `Objective ${currentPage.objective}`
      : "Overview";
    const chapterPos =
      currentId === "index"
        ? `${allChapters.length} bab`
        : `Bab ${currentIdx}/${allChapters.length}`;

    statusBar.innerHTML = `
      <div class="status-group">
        <span class="status-item status-branch">${escapeHtml(objStatus)}</span>
        <span class="status-sep">&middot;</span>
        <span class="status-item">${escapeHtml(chapterPos)}</span>
      </div>
      <div class="status-group">
        <span class="status-item" id="readPercentStatus">0% read</span>
        <span class="status-sep status-hide-xs">&middot;</span>
        <button type="button" id="statusThemeBtn" class="status-btn" title="Klik untuk mengganti tema">
          <span class="theme-dot"></span>
          <span id="themeStatusLabel">${escapeHtml(getThemeLabel(activeTheme))}</span>
        </button>
      </div>
    `;
    document.body.appendChild(statusBar);

    // Command Palette Modal
    const cmdBackdrop = document.createElement("div");
    cmdBackdrop.className = "cmd-backdrop";
    cmdBackdrop.id = "cmdBackdrop";
    cmdBackdrop.innerHTML = `
      <div class="cmd-modal" role="dialog" aria-modal="true" aria-label="Command Palette">
        <div class="cmd-input-row">
          <span class="cmd-prompt-icon">&gt;</span>
          <input type="text" id="cmdInput" class="cmd-input" placeholder="Cari bab, perintah Linux (chmod, tar, ss), atau aksi tema..." autocomplete="off" />
          <kbd class="z-kbd">Esc</kbd>
        </div>
        <div id="cmdList" class="cmd-list" role="listbox"></div>
        <div class="cmd-footer">
          <span><kbd class="z-kbd">&uarr;</kbd> <kbd class="z-kbd">&darr;</kbd> pilih &nbsp;&middot;&nbsp; <kbd class="z-kbd">Enter</kbd> buka</span>
          <span>Command Palette</span>
        </div>
      </div>
    `;
    document.body.appendChild(cmdBackdrop);

    // Completion bar + Bottom Pager

    if (currentId !== "index") {
      const doneBar = document.createElement("div");
      doneBar.className = "chapter-complete-bar";
      const isDoneNow = completed.has(currentId);
      doneBar.innerHTML = `
        <span class="complete-text">Selesai membaca dan mencoba praktik bab <strong>${escapeHtml(currentPage.code)}</strong>?</span>
        <button type="button" id="markCompleteBtn" class="complete-btn ${isDoneNow ? "done" : ""}">
          ${isDoneNow ? "&#10003; completed" : "mark as done"}
        </button>
      `;
      mainEl.appendChild(doneBar);
    }

    const pager = document.createElement("nav");
    pager.className = "chapter-pager";
    pager.setAttribute("aria-label", "Navigasi Bab");
    pager.innerHTML = `
      ${
        prevPage
          ? `<a class="pager-card prev" href="${prevPage.file}">
             <span class="pager-dir">&larr; previous</span>
             <span class="pager-title">${escapeHtml(prevPage.code)} ${escapeHtml(prevPage.title)}</span>
           </a>`
          : `<div></div>`
      }
      ${
        nextPage
          ? `<a class="pager-card next" href="${nextPage.file}">
             <span class="pager-dir">next &rarr;</span>
             <span class="pager-title">${escapeHtml(nextPage.code)} ${escapeHtml(nextPage.title)}</span>
           </a>`
          : `<div></div>`
      }
    `;
    mainEl.appendChild(pager);

    const activeLink = sidebar.querySelector(".nav-link.active");
    if (activeLink) {
      activeLink.scrollIntoView({ block: "center" });
    }
  }

  function updateProgressUI() {
    const completed = getStoredSet(STORAGE_DONE);
    const doneCount = allChapters.filter((ch) => completed.has(ch.id)).length;
    const pct = Math.round((doneCount / allChapters.length) * 100);
    const label = document.getElementById("progressLabel");
    const fill = document.getElementById("progressFill");
    if (label)
      label.textContent = `${doneCount}/${allChapters.length} (${pct}%)`;
    if (fill) fill.style.width = `${pct}%`;

    document.querySelectorAll(".nav-link[data-ch-id]").forEach((el) => {
      const id = el.getAttribute("data-ch-id");
      el.classList.toggle("completed", completed.has(id));
    });

    const completeBtn = document.getElementById("markCompleteBtn");
    if (completeBtn && currentId !== "index") {
      const isDone = completed.has(currentId);
      completeBtn.classList.toggle("done", isDone);
      completeBtn.innerHTML = isDone ? "&#10003; completed" : "mark as done";
    }
  }

  function toggleCurrentChapterDone() {
    if (currentId === "index") return;
    const set = getStoredSet(STORAGE_DONE);
    if (set.has(currentId)) set.delete(currentId);
    else set.add(currentId);
    saveStoredSet(STORAGE_DONE, set);
    updateProgressUI();
  }

  function buildPageToc() {
    const tocList = document.getElementById("pageTocList");
    const tocAside = document.querySelector(".page-toc");
    const mainEl = document.querySelector("main.book-content");
    if (!tocList || !mainEl) return;

    const headings = Array.from(mainEl.querySelectorAll("h2, h3")).filter(
      (h) =>
        !h.closest(".objectives-box") &&
        !h.closest(".syllabus-card") &&
        !h.closest("details"),
    );

    if (headings.length < 2) {
      if (tocAside) tocAside.style.display = "none";
      return;
    }

    headings.forEach((h, idx) => {
      if (!h.id) {
        const slug = h.textContent
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .trim()
          .replace(/\s+/g, "-")
          .slice(0, 48);
        h.id = slug || `bagian-${idx + 1}`;
      }
      const li = document.createElement("li");
      li.className = h.tagName === "H3" ? "toc-h3" : "toc-h2";
      const a = document.createElement("a");
      a.href = `#${h.id}`;
      a.textContent = h.textContent;
      li.appendChild(a);
      tocList.appendChild(li);
    });

    const tocLinks = Array.from(tocList.querySelectorAll("a"));
    const onScroll = () => {
      let current = headings[0];
      const offset = 96;
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= offset) current = h;
      }
      tocLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${current.id}`,
        );
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Single-pass shell tokenizer (100% safe against double-highlighting)
  function highlightShellLine(line) {
    if (/^\s*#(?!!)/.test(line)) {
      return `<span class="tok-comment">${escapeHtml(line)}</span>`;
    }
    if (/^#!/.test(line)) {
      return `<span class="tok-flag">${escapeHtml(line)}</span>`;
    }

    let prefixHtml = "";
    let rest = line;
    const promptMatch = line.match(
      /^(\s*(?:[\w.-]+@[\w.-]+:[^$#]*[$#]|\$|#)\s+)/,
    );
    if (promptMatch) {
      prefixHtml = `<span class="tok-prompt">${escapeHtml(promptMatch[1])}</span>`;
      rest = line.slice(promptMatch[1].length);
    }

    const tokenRe =
      /("(?:\\.|[^"\\])*"|'[^']*')|(\s+#.*)$|(\$(?:\{[A-Za-z0-9_@#?*!-]+\}|[A-Za-z_][A-Za-z0-9_]*|[0-9@#?*!-]))|((?:^|\s)--?[A-Za-z0-9][A-Za-z0-9-]*)/g;
    let out = prefixHtml;
    let lastIdx = 0;
    let m;

    while ((m = tokenRe.exec(rest)) !== null) {
      if (m.index > lastIdx) {
        out += escapeHtml(rest.slice(lastIdx, m.index));
      }
      if (m[1]) {
        out += `<span class="tok-str">${escapeHtml(m[1])}</span>`;
      } else if (m[2]) {
        out += `<span class="tok-comment">${escapeHtml(m[2])}</span>`;
      } else if (m[3]) {
        out += `<span class="tok-var">${escapeHtml(m[3])}</span>`;
      } else if (m[4]) {
        const leadingSpace = m[4].match(/^\s*/)[0];
        const flagText = m[4].slice(leadingSpace.length);
        out += `${escapeHtml(leadingSpace)}<span class="tok-flag">${escapeHtml(flagText)}</span>`;
      }
      lastIdx = tokenRe.lastIndex;
    }

    if (lastIdx < rest.length) {
      out += escapeHtml(rest.slice(lastIdx));
    }
    return out;
  }

  function highlightShell(raw) {
    return raw.split("\n").map(highlightShellLine).join("\n");
  }

  function enhanceCodeBlocks() {
    const pres = document.querySelectorAll("main.book-content pre");
    pres.forEach((pre) => {
      if (
        pre.parentElement &&
        pre.parentElement.classList.contains("code-wrapper")
      )
        return;

      const codeEl = pre.querySelector("code");
      const rawText = (codeEl ? codeEl.textContent : pre.textContent).replace(
        /\n$/,
        "",
      );
      const langClass = codeEl ? codeEl.className || "" : "";
      let langLabel = "terminal";
      if (
        langClass.includes("language-bash") ||
        langClass.includes("language-sh")
      )
        langLabel = "bash";
      else if (
        langClass.includes("language-output") ||
        langClass.includes("language-text")
      )
        langLabel = "output";
      else if (
        langClass.includes("language-conf") ||
        langClass.includes("language-ini")
      )
        langLabel = "config";

      if (codeEl && (langLabel === "terminal" || langLabel === "bash")) {
        codeEl.innerHTML = highlightShell(rawText);
      }

      const wrapper = document.createElement("div");
      wrapper.className = "code-wrapper";

      const header = document.createElement("div");
      header.className = "code-header";
      const dotColor =
        langLabel === "output"
          ? "var(--text-subtle)"
          : langLabel === "config"
            ? "var(--col-yellow)"
            : "var(--col-green)";
      header.innerHTML = `
        <span class="code-lang-group">
          <span class="code-dot" style="background:${dotColor}"></span>
          <span class="code-lang">${langLabel}</span>
        </span>
      `;

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "copy-btn";
      copyBtn.textContent = "copy";
      copyBtn.addEventListener("click", () => {
        const cleanCopy = rawText
          .split("\n")
          .map((l) => l.replace(/^\s*(?:[\w.-]+@[\w.-]+:[^$#]*[$#]|\$)\s+/, ""))
          .join("\n")
          .trim();

        const doneFeedback = () => {
          copyBtn.textContent = "copied";
          copyBtn.classList.add("copied");
          setTimeout(() => {
            copyBtn.textContent = "copy";
            copyBtn.classList.remove("copied");
          }, 1500);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(cleanCopy)
            .then(doneFeedback)
            .catch(() => fallbackCopy(cleanCopy, doneFeedback));
        } else {
          fallbackCopy(cleanCopy, doneFeedback);
        }
      });

      header.appendChild(copyBtn);

      const bodyWrap = document.createElement("div");
      bodyWrap.className = "code-body";

      // Add Zed-style line-number gutter for multi-line code/config buffers
      const lineCount = rawText.split("\n").length;
      if (lineCount >= 2 && langLabel !== "output") {
        const gutter = document.createElement("div");
        gutter.className = "code-gutter";
        gutter.setAttribute("aria-hidden", "true");
        const nums = [];
        for (let i = 1; i <= lineCount; i++) nums.push(i);
        gutter.textContent = nums.join("\n");
        bodyWrap.appendChild(gutter);
      }

      pre.parentNode.insertBefore(wrapper, pre);
      bodyWrap.appendChild(pre);
      wrapper.appendChild(header);
      wrapper.appendChild(bodyWrap);
    });
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      cb();
    } catch {
      /* noop */
    }
    document.body.removeChild(ta);
  }

  function wrapTables() {
    document.querySelectorAll("main.book-content table").forEach((tbl) => {
      if (
        tbl.parentElement &&
        tbl.parentElement.classList.contains("table-wrap")
      )
        return;
      const div = document.createElement("div");
      div.className = "table-wrap";
      tbl.parentNode.insertBefore(div, tbl);
      div.appendChild(tbl);
    });
  }

  function searchItems(query) {
    const q = query.trim().toLowerCase();
    const actions = [
      {
        type: "action",
        title: "Theme: Zed One Dark",
        sub: "Tema gelap standar Zed IDE (#282c33)",
        tag: "theme",
        run: () => setTheme("one-dark"),
      },
      {
        type: "action",
        title: "Theme: Zed One Light",
        sub: "Tema terang standar Zed IDE (#fafafa)",
        tag: "theme",
        run: () => setTheme("one-light"),
      },
      {
        type: "action",
        title: "Theme: Paper",
        sub: "Estetika blueprint kertas + blok kode gelap",
        tag: "theme",
        run: () => setTheme("zed-paper"),
      },
      {
        type: "action",
        title: "View: Toggle Project Panel",
        sub: "Buka atau sembunyikan sidebar kiri",
        tag: "view",
        run: () => toggleDock(),
      },
    ];
    if (currentId !== "index") {
      actions.push({
        type: "action",
        title: "Progress: Toggle Bab Selesai",
        sub: `Ubah status selesai untuk ${currentPage.code} ${currentPage.title}`,
        tag: "progress",
        run: () => toggleCurrentChapterDone(),
      });
    }

    if (!q) {
      return [
        ...allPages.slice(0, 8).map((p) => ({
          type: "page",
          title: `${p.code} ${p.title}`,
          sub: p.lpiTopic
            ? `${p.lpiTopic} • Objective ${p.objective}`
            : "Pengantar & Peta Belajar",
          tag: p.objective || "home",
          href: p.file,
        })),
        ...actions,
      ];
    }

    const terms = q.split(/\s+/).filter(Boolean);
    const pageHits = allPages
      .filter((p) => {
        const hay =
          `${p.code} ${p.title} ${p.objective || ""} ${p.groupTitle || ""} ${p.keywords || ""} ${(p.headings || []).join(" ")}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
      .map((p) => {
        const matchedSub = (p.headings || []).find((h) =>
          terms.some((t) => h.toLowerCase().includes(t)),
        );
        return {
          type: "page",
          title: `${p.code} ${p.title}`,
          sub: matchedSub
            ? `${p.lpiTopic} • ${matchedSub}`
            : p.lpiTopic
              ? `${p.lpiTopic} • Objective ${p.objective}`
              : "Pengantar",
          tag: p.objective || "home",
          href: p.file,
        };
      });

    const actionHits = actions.filter((a) => {
      const hay = `${a.title} ${a.sub} ${a.tag}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });

    return [...pageHits.slice(0, 10), ...actionHits];
  }

  function bindScrollReadMeter() {
    const meter = document.getElementById("readPercentStatus");
    if (!meter) return;
    const updateMeter = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const pct =
        scrollable <= 0
          ? 100
          : Math.min(100, Math.max(0, Math.round((window.scrollY / scrollable) * 100)));
      meter.textContent = `${pct}% read`;
    };
    window.addEventListener("scroll", updateMeter, { passive: true });
    window.addEventListener("resize", updateMeter, { passive: true });
    updateMeter();
  }

  function bindEvents() {
    const toggleBtn = document.getElementById("toggleSidebarBtn");
    const backdrop = document.getElementById("sidebarBackdrop");
    const fontBtn = document.getElementById("fontSettingsBtn");
    const popover = document.getElementById("fontPopover");
    const statusThemeBtn = document.getElementById("statusThemeBtn");
    const searchInput = document.getElementById("courseSearchInput");
    const searchResults = document.getElementById("courseSearchResults");
    const completeBtn = document.getElementById("markCompleteBtn");

    // Command Palette elements
    const openPaletteBtn = document.getElementById("openPaletteBtn");
    const cmdBackdrop = document.getElementById("cmdBackdrop");
    const cmdInput = document.getElementById("cmdInput");
    const cmdList = document.getElementById("cmdList");
    let cmdItems = [];
    let cmdSelected = 0;

    function renderPalette(query) {
      cmdItems = searchItems(query);
      cmdSelected = 0;
      if (cmdItems.length === 0) {
        cmdList.innerHTML = `<div class="search-empty">Tidak ditemukan hasil untuk "${escapeHtml(query)}".</div>`;
        return;
      }
      cmdList.innerHTML = cmdItems
        .map(
          (item, idx) => `
          <div class="cmd-item ${idx === 0 ? "selected" : ""}" data-cmd-idx="${idx}" role="option">
            <div class="cmd-item-main">
              <span class="cmd-item-title">${escapeHtml(item.title)}</span>
              <span class="cmd-item-sub">${escapeHtml(item.sub)}</span>
            </div>
            <span class="cmd-item-tag">${escapeHtml(item.tag)}</span>
          </div>
        `,
        )
        .join("");
    }

    function openPalette() {
      if (!cmdBackdrop || !cmdInput) return;
      cmdBackdrop.classList.add("open");
      cmdInput.value = "";
      renderPalette("");
      setTimeout(() => cmdInput.focus(), 10);
    }

    function closePalette() {
      if (!cmdBackdrop) return;
      cmdBackdrop.classList.remove("open");
    }

    function executeCmd(idx) {
      const item = cmdItems[idx];
      if (!item) return;
      closePalette();
      if (item.type === "page") {
        window.location.href = item.href;
      } else if (item.run) {
        item.run();
      }
    }

    if (openPaletteBtn) openPaletteBtn.addEventListener("click", openPalette);
    if (cmdBackdrop) {
      cmdBackdrop.addEventListener("click", (e) => {
        if (e.target === cmdBackdrop) closePalette();
      });
    }
    if (cmdInput) {
      cmdInput.addEventListener("input", () => renderPalette(cmdInput.value));
      cmdInput.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          closePalette();
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          if (cmdItems.length) {
            cmdSelected = (cmdSelected + 1) % cmdItems.length;
            syncCmdSelection();
          }
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (cmdItems.length) {
            cmdSelected = (cmdSelected - 1 + cmdItems.length) % cmdItems.length;
            syncCmdSelection();
          }
        } else if (e.key === "Enter") {
          e.preventDefault();
          executeCmd(cmdSelected);
        }
      });
    }
    if (cmdList) {
      cmdList.addEventListener("click", (e) => {
        const el = e.target.closest("[data-cmd-idx]");
        if (el) executeCmd(Number(el.dataset.cmdIdx));
      });
    }

    function syncCmdSelection() {
      const nodes = cmdList.querySelectorAll(".cmd-item");
      nodes.forEach((n, i) =>
        n.classList.toggle("selected", i === cmdSelected),
      );
      if (nodes[cmdSelected])
        nodes[cmdSelected].scrollIntoView({ block: "nearest" });
    }

    // Collapsible Project Tree folders
    document.querySelectorAll(".nav-group-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.closest(".nav-group");
        if (!group) return;
        const isOpen = group.classList.toggle("open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        const closed = getStoredSet(STORAGE_GROUPS);
        const gid = group.dataset.groupId;
        if (isOpen) closed.delete(gid);
        else closed.add(gid);
        saveStoredSet(STORAGE_GROUPS, closed);
      });
    });

    if (toggleBtn) toggleBtn.addEventListener("click", toggleDock);
    if (backdrop)
      backdrop.addEventListener("click", () =>
        document.body.classList.remove("sidebar-mobile-open"),
      );
    if (statusThemeBtn) statusThemeBtn.addEventListener("click", cycleTheme);
    if (completeBtn)
      completeBtn.addEventListener("click", toggleCurrentChapterDone);

    // Appearance Popover
    function syncPopoverButtons() {
      const theme =
        document.documentElement.getAttribute("data-theme") || "one-dark";
      const size = document.documentElement.getAttribute("data-size") || "md";
      const font =
        document.documentElement.getAttribute("data-font") || "technical";
      document
        .querySelectorAll("[data-set-theme]")
        .forEach((b) =>
          b.classList.toggle("active", b.dataset.setTheme === theme),
        );
      document
        .querySelectorAll("[data-set-size]")
        .forEach((b) =>
          b.classList.toggle("active", b.dataset.setSize === size),
        );
      document
        .querySelectorAll("[data-set-font]")
        .forEach((b) =>
          b.classList.toggle("active", b.dataset.setFont === font),
        );
    }

    if (fontBtn && popover) {
      syncPopoverButtons();
      fontBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        popover.classList.toggle("open");
      });
      document.addEventListener("click", (e) => {
        if (!popover.contains(e.target) && e.target !== fontBtn)
          popover.classList.remove("open");
      });

      popover.querySelectorAll("[data-set-theme]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setTheme(btn.dataset.setTheme);
          syncPopoverButtons();
        });
      });
      popover.querySelectorAll("[data-set-size]").forEach((btn) => {
        btn.addEventListener("click", () => {
          document.documentElement.setAttribute(
            "data-size",
            btn.dataset.setSize,
          );
          try {
            localStorage.setItem(STORAGE_SIZE, btn.dataset.setSize);
          } catch {
            /* noop */
          }
          syncPopoverButtons();
        });
      });
      popover.querySelectorAll("[data-set-font]").forEach((btn) => {
        btn.addEventListener("click", () => {
          document.documentElement.setAttribute(
            "data-font",
            btn.dataset.setFont,
          );
          try {
            localStorage.setItem(STORAGE_FONT, btn.dataset.setFont);
          } catch {
            /* noop */
          }
          syncPopoverButtons();
        });
      });
    }

    // Sidebar inline filter
    if (searchInput && searchResults) {
      searchInput.addEventListener("input", () => {
        const q = searchInput.value.trim();
        if (!q) {
          searchResults.classList.remove("open");
          searchResults.innerHTML = "";
          return;
        }
        const hits = searchItems(q).filter((x) => x.type === "page");
        if (hits.length === 0) {
          searchResults.innerHTML = `<div class="search-empty">Tidak cocok untuk "${escapeHtml(q)}".</div>`;
        } else {
          searchResults.innerHTML = hits
            .slice(0, 8)
            .map(
              (m) => `
              <a class="search-result-item" href="${m.href}">
                <span class="search-result-title">${escapeHtml(m.title)}</span>
                <span class="search-result-meta">${escapeHtml(m.sub)}</span>
              </a>
            `,
            )
            .join("");
        }
        searchResults.classList.add("open");
      });

      document.addEventListener("click", (e) => {
        if (!searchResults.contains(e.target) && e.target !== searchInput) {
          searchResults.classList.remove("open");
        }
      });
    }

    // Global Zed Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      // Ctrl+K / Cmd+K opens Command Palette anywhere
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (cmdBackdrop && cmdBackdrop.classList.contains("open"))
          closePalette();
        else openPalette();
        return;
      }

      const tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea") {
        if (e.key === "Escape") {
          e.target.blur();
          closePalette();
          if (searchResults) searchResults.classList.remove("open");
        }
        return;
      }

      if (e.key === "Escape") {
        closePalette();
        if (popover) popover.classList.remove("open");
      } else if (e.key === "/") {
        e.preventDefault();
        openPalette();
      } else if (e.key === "[") {
        e.preventDefault();
        toggleDock();
      } else if (e.key === "ArrowLeft" && currentIdx > 0) {
        window.location.href = allPages[currentIdx - 1].file;
      } else if (
        e.key === "ArrowRight" &&
        currentIdx >= 0 &&
        currentIdx < allPages.length - 1
      ) {
        window.location.href = allPages[currentIdx + 1].file;
      }
    });
  }

  applySavedPrefs();
  document.addEventListener("DOMContentLoaded", () => {
    buildShell();
    updateProgressUI();
    buildPageToc();
    enhanceCodeBlocks();
    wrapTables();
    bindScrollReadMeter();
    bindEvents();
  });
})();
