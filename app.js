/* ==========================================================================
   Đề 01 — Bản đồ số Cấu trúc Chương trình GDPT 2018 (Cấp Tiểu học)
   Minimalist Editorial Controller · Offline GSAP 3.12.5 · Dual Theme
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.GDPT2018_DATA;
  if (!DATA) {
    document.body.innerHTML =
      '<div style="padding:40px;font-family:sans-serif;">Không tìm thấy tệp dữ liệu <code>data.js</code>. Vui lòng đặt <code>data.js</code> cùng thư mục với <code>index.html</code>.</div>';
    return;
  }

  const CLASSES = ["L1", "L2", "L3", "L4", "L5"];
  const CLASS_LABELS = {
    L1: "Lớp 1",
    L2: "Lớp 2",
    L3: "Lớp 3",
    L4: "Lớp 4",
    L5: "Lớp 5",
  };

  const GROUP_ORDER = [
    "Ngôn ngữ",
    "Toán - KHTN - Công nghệ",
    "KHXH - Đạo đức",
    "Nghệ thuật - GDTC - HĐTN",
  ];

  const GROUP_COLOR_VARS = {
    "Ngôn ngữ": "var(--series-lang)",
    "Toán - KHTN - Công nghệ": "var(--series-stem)",
    "KHXH - Đạo đức": "var(--series-soc)",
    "Nghệ thuật - GDTC - HĐTN": "var(--series-art)",
  };

  const SUBJECT_ORDER = [
    "TV",
    "TOAN",
    "NN1",
    "DAO_DUC",
    "TNXH",
    "LSDL",
    "KHOA_HOC",
    "TIN_CN",
    "GDTC",
    "NGHE_THUAT",
    "HDTN",
    "TDTTS",
  ];

  const SUBJECT_COLOR_VARS = {
    TV: "var(--subj-tv)",
    TOAN: "var(--subj-toan)",
    NN1: "var(--subj-nn1)",
    HDTN: "var(--subj-hdtn)",
    GDTC: "var(--subj-gdtc)",
    NGHE_THUAT: "var(--subj-nt)",
    TNXH: "var(--subj-tnxh)",
    TIN_CN: "var(--subj-tincn)",
    KHOA_HOC: "var(--subj-kh)",
    LSDL: "var(--subj-lsdl)",
    DAO_DUC: "var(--subj-daoduc)",
    TDTTS: "var(--subj-tdtts)",
  };

  // Index strands by "Ma_Lop|Ma_Mon"
  const strandsByKey = {};
  DATA.strands.forEach((s) => {
    const key = `${s.Ma_Lop}|${s.Ma_Mon}`;
    if (!strandsByKey[key]) strandsByKey[key] = [];
    strandsByKey[key].push(s);
  });

  // Subject lookup
  const subjectInfoMap = {};
  DATA.timetable.forEach((r) => {
    if (!subjectInfoMap[r.Ma_Mon]) {
      subjectInfoMap[r.Ma_Mon] = {
        Ma_Mon: r.Ma_Mon,
        Ten_Mon_Hoc: r.Ten_Mon_Hoc,
        Nhom_Mon: r.Nhom_Mon,
      };
    }
  });

  // Application State
  const state = {
    selectedClass: "ALL",
    selectedType: "ALL",
    selectedGroup: "ALL",
    selectedSubject: "ALL",
    keyword: "",
    chart4Mode: "strands", // 'strands' | 'periods'
    expandedRows: new Set(),
    allExpanded: false,
    activeTab: "dashboard",
    excelSheet: "01_DanhMucNguon",
    excelSearch: "",
    excelShowFormulas: false,
    excelJumpContext: "",
    returnFromExcel: null,
    kpiPrev: {
      total: 0,
      weekly: 0,
      subjects: 0,
      corePct: 0,
      verPct: 0,
    },
  };

  // GSAP Safe Helper & MatchMedia
  const hasGsap = typeof window.gsap !== "undefined";
  let reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (hasGsap && window.gsap.matchMedia) {
    const mm = window.gsap.matchMedia();
    mm.add("(prefers-reduced-motion: reduce)", () => {
      reduceMotion = true;
      return () => {
        reduceMotion = false;
      };
    });
  }

  function animDur(sec) {
    return reduceMotion || !hasGsap ? 0 : sec;
  }

  // DOM References
  const el = {
    navTabs: document.getElementById("mainNavTabs"),
    navIndicator: document.getElementById("navIndicator"),
    tabBtns: document.querySelectorAll(".tab-btn"),
    tabPanels: document.querySelectorAll(".tab-panel"),

    classPillsWrap: document.getElementById("classPills"),
    segIndicator: document.getElementById("segIndicator"),
    classPills: document.querySelectorAll("#classPills .seg-btn"),

    typeDropdown: document.getElementById("typeDropdown"),
    groupDropdown: document.getElementById("groupDropdown"),
    subjectDropdown: document.getElementById("subjectDropdown"),

    filterKeyword: document.getElementById("filterKeyword"),
    searchKbd: document.getElementById("searchKbd"),
    btnClearKeyword: document.getElementById("btnClearKeyword"),
    activeFiltersBar: document.getElementById("activeFiltersBar"),

    btnThemeToggle: document.getElementById("btnThemeToggle"),
    sunIcon: document.querySelector(".theme-icon-sun"),
    moonIcon: document.querySelector(".theme-icon-moon"),

    kpiTotalPeriods: document.getElementById("kpiTotalPeriods"),
    kpiTotalPeriodsSub: document.getElementById("kpiTotalPeriodsSub"),
    kpiWeeklyPeriods: document.getElementById("kpiWeeklyPeriods"),
    kpiWeeklyPeriodsSub: document.getElementById("kpiWeeklyPeriodsSub"),
    kpiSubjectCount: document.getElementById("kpiSubjectCount"),
    kpiSubjectCountSub: document.getElementById("kpiSubjectCountSub"),
    kpiCoreShare: document.getElementById("kpiCoreShare"),
    kpiCoreShareSub: document.getElementById("kpiCoreShareSub"),
    kpiVerifiedRate: document.getElementById("kpiVerifiedRate"),
    kpiVerifiedRateSub: document.getElementById("kpiVerifiedRateSub"),

    dynamicInsightText: document.getElementById("dynamicInsightText"),
    insightInfoBtn: document.getElementById("insightInfoBtn"),

    stackedLegend: document.getElementById("stackedLegend"),
    chartStackedBar: document.getElementById("chartStackedBar"),
    chartDonut: document.getElementById("chartDonut"),
    chartHeatmap: document.getElementById("chartHeatmap"),
    chartHorizontalBar: document.getElementById("chartHorizontalBar"),
    chart4Title: document.getElementById("chart4Title"),
    chart4Toggles: document.querySelectorAll(".toggle-btn"),

    tableSummary: document.getElementById("tableSummary"),
    traceabilityBody: document.getElementById("traceabilityBody"),
    btnToggleAllStrands: document.getElementById("btnToggleAllStrands"),
    btnExportCsv: document.getElementById("btnExportCsv"),

    sourceSearch: document.getElementById("sourceSearch"),
    sourcesBody: document.getElementById("sourcesBody"),
    auditsBody: document.getElementById("auditsBody"),
    promptsBody: document.getElementById("promptsBody"),
    tabSourceCount: document.getElementById("tabSourceCount"),
    tabAuditCount: document.getElementById("tabAuditCount"),
    tabExcelCount: document.getElementById("tabExcelCount"),

    btnExcelBack: document.getElementById("btnExcelBack"),
    excelSearch: document.getElementById("excelSearch"),
    btnToggleFormula: document.getElementById("btnToggleFormula"),
    btnExportSheetCsv: document.getElementById("btnExportSheetCsv"),
    btnDownloadXlsx: document.getElementById("btnDownloadXlsx"),
    excelSheetTabs: document.querySelectorAll("#excelSheetTabs .sheet-tab-btn"),
    excelJumpBanner: document.getElementById("excelJumpBanner"),
    excelJumpText: document.getElementById("excelJumpText"),
    btnClearExcelJump: document.getElementById("btnClearExcelJump"),
    excelSideSummary: document.getElementById("excelSideSummary"),
    excelGridWrap: document.getElementById("excelGridWrap"),
    excelThead: document.getElementById("excelThead"),
    excelTbody: document.getElementById("excelTbody"),

    detailDrawer: document.getElementById("detailDrawer"),
    drawerPanel: document.getElementById("drawerPanel"),
    drawerBadge: document.getElementById("drawerBadge"),
    drawerTitle: document.getElementById("drawerTitle"),
    drawerBody: document.getElementById("drawerBody"),
    btnCloseDrawer: document.getElementById("btnCloseDrawer"),

    infoPopover: document.getElementById("infoPopover"),
    infoPopoverTitle: document.getElementById("infoPopoverTitle"),
    infoPopoverBody: document.getElementById("infoPopoverBody"),

    tooltip: document.getElementById("chartTooltip"),
  };

  // Info Icon SVG Markup (reused cleanly for dynamic table rows)
  const INFO_SVG =
    '<svg class="info-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="4.2" r="1.25" /><path d="M6.3 6.8h2.5v4.4h1v1.2H6.2v-1.2h1V8h-.9V6.8z" /></svg>';
  const CHECK_SVG =
    '<svg class="dropdown-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>';
  const EXT_SVG =
    '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>';

  // Helpers
  function fmtInt(n) {
    return Math.round(n).toLocaleString("vi-VN");
  }

  function fmtDec(n, digits = 1) {
    return Number(n).toLocaleString("vi-VN", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shortenPageRef(raw) {
    const str = String(raw || "");
    const m = str.match(/Trang\s+([0-9]+(?:[–-][0-9]+)?)/i);
    const matches = str.match(/Trang\s+([0-9]+(?:[–-][0-9]+)?)/gi);
    if (matches && matches.length > 1) {
      const nums = matches.map((s) => s.replace(/Trang\s+/i, ""));
      return `Tr. ${nums[0]}, ${nums[nums.length - 1]}`;
    }
    if (m) return `Tr. ${m[1]}`;
    if (str.length > 26) return `${str.slice(0, 24)}…`;
    return str || "—";
  }

  function getDomainLabel(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return "Văn bản";
    }
  }

  const SHEET_KEYS = [
    "01_DanhMucNguon",
    "02_ThoiLuong_MonHoc",
    "03_Mach_Noi_Dung",
    "04_NhatKy_Prompt",
    "05_KiemChung_AI",
  ];

  const SHEET_KEY_BY_NAME = {
    "01_DanhMucNguon": "01_DanhMucNguon",
    "02_ThoiLuong_MonHoc": "02_ThoiLuong_MonHoc",
    "03_Mach_Noi_Dung": "03_Mach_Noi_Dung",
    "04_NhatKy_Prompt": "04_NhatKy_Prompt",
    "05_KiemChung_AI": "05_KiemChung_AI",
  };

  function linkifySheetRefs(html, contextHint = "") {
    const parts = String(html || "").split(/(<[^>]+>)/g);
    const sheetRegex =
      /\b(?:Sheet\s*0?([1-5])(?:_[A-Za-z0-9_]+)?|(0[1-5]_(?:DanhMucNguon|ThoiLuong_MonHoc|Mach_Noi_Dung|NhatKy_Prompt|KiemChung_AI)))\b/gi;
    return parts
      .map((part) => {
        if (part.startsWith("<")) return part;
        return part.replace(sheetRegex, (match, num, fullName) => {
          const sheetKey = fullName
            ? SHEET_KEY_BY_NAME[fullName] || SHEET_KEYS[Number(fullName.slice(0, 2)) - 1]
            : SHEET_KEYS[Number(num) - 1];
          if (!sheetKey) return match;
          const ctxAttr = contextHint ? ` data-jump-context="${escapeHtml(contextHint)}"` : "";
          return `<button type="button" class="sheet-link" data-jump-sheet="${sheetKey}"${ctxAttr} title="Mở ${sheetKey} trong tab Dữ liệu Excel">${match}</button>`;
        });
      })
      .join("");
  }

  // ========================================================================
  // Theme Manager (Light / Dark Parity)
  // ========================================================================
  function getTheme() {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }

  function applyTheme(mode, animate) {
    document.documentElement.dataset.theme = mode;
    try {
      localStorage.setItem("gdpt2018-theme", mode);
    } catch (e) {}
    const isDark = mode === "dark";
    el.sunIcon.classList.toggle("hidden", !isDark);
    el.moonIcon.classList.toggle("hidden", isDark);
    el.btnThemeToggle.setAttribute(
      "aria-label",
      isDark ? "Chuyển sang chế độ Sáng (phím D)" : "Chuyển sang chế độ Tối (phím D)"
    );
    if (animate && hasGsap && !reduceMotion) {
      const activeIcon = isDark ? el.sunIcon : el.moonIcon;
      window.gsap.fromTo(activeIcon, { rotation: -28, scale: 0.78 }, { rotation: 0, scale: 1, duration: 0.28, ease: "back.out(1.6)" });
    }
  }

  el.btnThemeToggle.addEventListener("click", () => {
    applyTheme(getTheme() === "dark" ? "light" : "dark", true);
  });

  // ========================================================================
  // Floating Chart Tooltip (GSAP quickTo)
  // ========================================================================
  let tipXTo = null;
  let tipYTo = null;
  if (hasGsap && !reduceMotion) {
    tipXTo = window.gsap.quickTo(el.tooltip, "x", { duration: 0.14, ease: "power2.out" });
    tipYTo = window.gsap.quickTo(el.tooltip, "y", { duration: 0.14, ease: "power2.out" });
  }

  function positionTooltip(evt) {
    const pad = 14;
    const w = el.tooltip.offsetWidth || 220;
    const h = el.tooltip.offsetHeight || 80;
    let x = evt.clientX + pad;
    let y = evt.clientY + pad;
    if (x + w > window.innerWidth - 10) x = evt.clientX - w - pad;
    if (y + h > window.innerHeight - 10) y = evt.clientY - h - pad;
    const fx = Math.max(8, x);
    const fy = Math.max(8, y);
    if (tipXTo && tipYTo) {
      tipXTo(fx);
      tipYTo(fy);
    } else {
      el.tooltip.style.transform = `translate3d(${fx}px, ${fy}px, 0)`;
    }
  }

  function showTooltip(evt, html) {
    el.tooltip.innerHTML = html;
    el.tooltip.classList.remove("hidden");
    positionTooltip(evt);
  }

  function moveTooltip(evt) {
    positionTooltip(evt);
  }

  function hideTooltip() {
    el.tooltip.classList.add("hidden");
  }

  // ========================================================================
  // Global Info Popover (ⓘ) — Hover, Focus & Click
  // ========================================================================
  let activeInfoBtn = null;
  let isInfoPinned = false;
  let infoHideTimer = null;

  function openInfoPopover(btn, pinned) {
    clearTimeout(infoHideTimer);
    if (activeInfoBtn && activeInfoBtn !== btn) {
      activeInfoBtn.setAttribute("aria-expanded", "false");
    }
    activeInfoBtn = btn;
    isInfoPinned = Boolean(pinned);
    btn.setAttribute("aria-expanded", "true");

    const title = btn.dataset.infoTitle || "Thông tin chi tiết";
    const body = btn.dataset.infoBody || "";
    el.infoPopoverTitle.innerHTML = linkifySheetRefs(title);
    el.infoPopoverBody.innerHTML = linkifySheetRefs(body);
    el.infoPopover.classList.remove("hidden");

    const rect = btn.getBoundingClientRect();
    const popW = el.infoPopover.offsetWidth || 300;
    const popH = el.infoPopover.offsetHeight || 110;

    let left = rect.left + rect.width / 2 - popW / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - popW - 12));

    let top = rect.bottom + 8;
    let fromY = -4;
    if (top + popH > window.innerHeight - 12) {
      top = Math.max(12, rect.top - popH - 8);
      fromY = 4;
    }

    el.infoPopover.style.left = `${left}px`;
    el.infoPopover.style.top = `${top}px`;

    if (hasGsap && !reduceMotion) {
      window.gsap.fromTo(
        el.infoPopover,
        { autoAlpha: 0, y: fromY },
        { autoAlpha: 1, y: 0, duration: 0.16, ease: "power2.out", overwrite: "auto" }
      );
    } else {
      el.infoPopover.style.opacity = "1";
      el.infoPopover.style.visibility = "visible";
    }
  }

  function closeInfoPopover(force) {
    if (isInfoPinned && !force) return;
    clearTimeout(infoHideTimer);
    if (activeInfoBtn) {
      activeInfoBtn.setAttribute("aria-expanded", "false");
      activeInfoBtn = null;
    }
    isInfoPinned = false;
    el.infoPopover.classList.add("hidden");
  }

  function scheduleInfoClose() {
    if (isInfoPinned) return;
    clearTimeout(infoHideTimer);
    infoHideTimer = setTimeout(() => closeInfoPopover(false), 120);
  }

  document.addEventListener("mouseover", (evt) => {
    const btn = evt.target.closest(".info-trigger");
    if (btn) {
      if (!isInfoPinned || activeInfoBtn === btn) {
        openInfoPopover(btn, isInfoPinned && activeInfoBtn === btn);
      }
      return;
    }
    if (evt.target.closest("#infoPopover")) {
      clearTimeout(infoHideTimer);
    }
  });

  document.addEventListener("mouseout", (evt) => {
    const btn = evt.target.closest(".info-trigger");
    const toEl = evt.relatedTarget;
    if (btn && (!toEl || (!toEl.closest("#infoPopover") && !toEl.closest(".info-trigger")))) {
      scheduleInfoClose();
    } else if (evt.target.closest("#infoPopover") && (!toEl || (!toEl.closest("#infoPopover") && !toEl.closest(".info-trigger")))) {
      scheduleInfoClose();
    }
  });

  document.addEventListener("focusin", (evt) => {
    const btn = evt.target.closest(".info-trigger");
    if (btn) openInfoPopover(btn, false);
  });

  document.addEventListener("focusout", (evt) => {
    const btn = evt.target.closest(".info-trigger");
    if (btn) scheduleInfoClose();
  });

  document.addEventListener("click", (evt) => {
    const btn = evt.target.closest(".info-trigger");
    if (btn) {
      evt.stopPropagation();
      if (activeInfoBtn === btn && isInfoPinned) {
        closeInfoPopover(true);
      } else {
        openInfoPopover(btn, true);
      }
      return;
    }
    if (!evt.target.closest("#infoPopover")) {
      closeInfoPopover(true);
    }
  });

  window.addEventListener("scroll", () => closeInfoPopover(true), { passive: true });
  window.addEventListener("resize", () => {
    closeInfoPopover(true);
    syncIndicator(el.navTabs, el.navIndicator, ".tab-btn.active", false);
    syncIndicator(el.classPillsWrap, el.segIndicator, ".seg-btn.active", false);
  });

  // ========================================================================
  // Sliding Pill Indicators (Tabs & Class Segmented Control)
  // ========================================================================
  function syncIndicator(container, indicator, activeSelector, animate) {
    if (!container || !indicator) return;
    const activeBtn = container.querySelector(activeSelector);
    if (!activeBtn) return;
    const left = activeBtn.offsetLeft;
    const w = activeBtn.offsetWidth;
    indicator.style.width = `${w}px`;
    if (animate && hasGsap && !reduceMotion) {
      window.gsap.to(indicator, { x: left, duration: 0.24, ease: "power2.out", overwrite: "auto" });
    } else if (hasGsap) {
      window.gsap.set(indicator, { x: left });
    } else {
      indicator.style.transform = `translate3d(${left}px, 0, 0)`;
    }
  }

  // ========================================================================
  // Custom Dropdown Engine (Keyboard & Pointer Accessible)
  // ========================================================================
  const dropdownInstances = [];

  function closeAllDropdowns(exceptWrap) {
    dropdownInstances.forEach((dd) => {
      if (dd.wrap !== exceptWrap) dd.close();
    });
  }

  function createDropdown(wrap, { defaultValue, prefixLabel, onSelect }) {
    const trigger = wrap.querySelector(".dropdown-trigger");
    const valNode = wrap.querySelector("[data-dropdown-value]");
    const menu = wrap.querySelector(".dropdown-menu");
    let items = [];
    let currentValue = defaultValue;
    let isOpen = false;
    let focusedIdx = -1;

    function open() {
      closeAllDropdowns(wrap);
      isOpen = true;
      wrap.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      menu.classList.remove("hidden");
      const selIdx = Math.max(0, items.findIndex((it) => it.value === currentValue));
      setFocused(selIdx);
      if (hasGsap && !reduceMotion) {
        window.gsap.fromTo(
          menu,
          { autoAlpha: 0, y: -6, scale: 0.98 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.16, ease: "power2.out", overwrite: "auto" }
        );
      } else {
        menu.style.opacity = "1";
        menu.style.visibility = "visible";
      }
    }

    function close() {
      if (!isOpen) return;
      isOpen = false;
      wrap.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
      menu.classList.add("hidden");
      focusedIdx = -1;
    }

    function setFocused(idx) {
      const btns = menu.querySelectorAll(".dropdown-item");
      btns.forEach((b, i) => b.classList.toggle("is-focused", i === idx));
      focusedIdx = idx;
      if (btns[idx]) btns[idx].scrollIntoView({ block: "nearest" });
    }

    function setOptions(newItems, selectedVal) {
      items = newItems;
      currentValue = selectedVal !== undefined ? selectedVal : currentValue;
      menu.innerHTML = items
        .map((it) => {
          const isSel = it.value === currentValue;
          const dot = it.dotColor ? `<span class="color-dot" style="background:${it.dotColor}"></span>` : "";
          const sub = it.sub ? `<span class="dropdown-item-sub">${escapeHtml(it.sub)}</span>` : "";
          return `
            <button type="button" class="dropdown-item ${isSel ? "is-selected" : ""}" role="option" aria-selected="${isSel}" data-value="${escapeHtml(it.value)}">
              <span class="dropdown-item-main">
                ${dot}
                <span class="dropdown-item-text">
                  <span>${escapeHtml(it.label)}</span>
                  ${sub}
                </span>
              </span>
              ${CHECK_SVG}
            </button>
          `;
        })
        .join("");

      menu.querySelectorAll(".dropdown-item").forEach((btn) => {
        btn.addEventListener("click", (evt) => {
          evt.stopPropagation();
          const val = btn.dataset.value;
          setValue(val);
          close();
          trigger.focus();
          onSelect(val);
        });
      });

      updateTriggerLabel();
    }

    function setValue(val) {
      currentValue = val;
      menu.querySelectorAll(".dropdown-item").forEach((btn) => {
        const isSel = btn.dataset.value === val;
        btn.classList.toggle("is-selected", isSel);
        btn.setAttribute("aria-selected", isSel ? "true" : "false");
      });
      updateTriggerLabel();
    }

    function updateTriggerLabel() {
      const found = items.find((it) => it.value === currentValue);
      valNode.textContent = found ? found.label : prefixLabel || "Chọn";
      wrap.classList.toggle("is-filtered", currentValue !== defaultValue);
    }

    trigger.addEventListener("click", (evt) => {
      evt.stopPropagation();
      if (isOpen) close();
      else open();
    });

    trigger.addEventListener("keydown", (evt) => {
      if (evt.key === "ArrowDown" || evt.key === "ArrowUp") {
        evt.preventDefault();
        if (!isOpen) open();
        else {
          const dir = evt.key === "ArrowDown" ? 1 : -1;
          const next = (focusedIdx + dir + items.length) % items.length;
          setFocused(next);
        }
      } else if (evt.key === "Enter" || evt.key === " ") {
        if (isOpen && focusedIdx >= 0 && items[focusedIdx]) {
          evt.preventDefault();
          const val = items[focusedIdx].value;
          setValue(val);
          close();
          onSelect(val);
        }
      } else if (evt.key === "Escape" && isOpen) {
        evt.preventDefault();
        close();
      }
    });

    const instance = { wrap, open, close, setOptions, setValue };
    dropdownInstances.push(instance);
    return instance;
  }

  document.addEventListener("click", (evt) => {
    if (!evt.target.closest(".dropdown")) {
      closeAllDropdowns(null);
    }
  });

  // Initialize 3 Custom Dropdowns
  const typeDd = createDropdown(el.typeDropdown, {
    defaultValue: "ALL",
    onSelect: (val) => {
      state.selectedType = val;
      syncFilterControls();
      renderAll();
    },
  });
  typeDd.setOptions(
    [
      { value: "ALL", label: "Tất cả" },
      { value: "Bắt buộc", label: "Bắt buộc" },
      { value: "Tự chọn", label: "Tự chọn" },
    ],
    "ALL"
  );

  const groupDd = createDropdown(el.groupDropdown, {
    defaultValue: "ALL",
    onSelect: (val) => {
      state.selectedGroup = val;
      populateSubjectOptions();
      syncFilterControls();
      renderAll();
    },
  });
  groupDd.setOptions(
    [{ value: "ALL", label: "Tất cả" }].concat(
      GROUP_ORDER.map((g) => ({ value: g, label: g, dotColor: GROUP_COLOR_VARS[g] }))
    ),
    "ALL"
  );

  const subjectDd = createDropdown(el.subjectDropdown, {
    defaultValue: "ALL",
    onSelect: (val) => {
      state.selectedSubject = val;
      syncFilterControls();
      renderAll();
    },
  });

  function populateSubjectOptions() {
    const opts = [{ value: "ALL", label: "Tất cả" }];
    let validCurrent = state.selectedSubject === "ALL";
    SUBJECT_ORDER.forEach((code) => {
      const info = subjectInfoMap[code];
      if (!info) return;
      if (state.selectedGroup !== "ALL" && info.Nhom_Mon !== state.selectedGroup) return;
      if (code === state.selectedSubject) validCurrent = true;
      opts.push({
        value: code,
        label: info.Ten_Mon_Hoc,
        dotColor: SUBJECT_COLOR_VARS[code] || GROUP_COLOR_VARS[info.Nhom_Mon],
      });
    });
    if (!validCurrent) state.selectedSubject = "ALL";
    subjectDd.setOptions(opts, state.selectedSubject);
  }

  // ========================================================================
  // Filter Engine (100% Preserved Logic)
  // ========================================================================
  function getFilteredData() {
    const kw = normalizeText(state.keyword.trim());

    const rows = DATA.timetable.filter((r) => {
      if (state.selectedClass !== "ALL" && r.Ma_Lop !== state.selectedClass) return false;
      if (state.selectedType !== "ALL" && r.Tinh_Chat !== state.selectedType) return false;
      if (state.selectedGroup !== "ALL" && r.Nhom_Mon !== state.selectedGroup) return false;
      if (state.selectedSubject !== "ALL" && r.Ma_Mon !== state.selectedSubject) return false;

      if (kw) {
        const rowHay = normalizeText(
          `${r.Ma_Dong} ${r.Lop} ${r.Ten_Mon_Hoc} ${r.Nhom_Mon} ${r.Tinh_Chat} ${r.Trang_Muc_Nguon}`
        );
        if (rowHay.includes(kw)) return true;
        const rowStrands = strandsByKey[`${r.Ma_Lop}|${r.Ma_Mon}`] || [];
        return rowStrands.some((s) =>
          normalizeText(`${s.Ten_Mach_Noi_Dung} ${s.Mo_Ta_Tom_Tat} ${s.Trang_Muc_Nguon} ${s.Ma_Tai_Lieu}`).includes(kw)
        );
      }
      return true;
    });

    const activeKeys = new Set(rows.map((r) => `${r.Ma_Lop}|${r.Ma_Mon}`));
    const strands = DATA.strands.filter((s) => {
      const key = `${s.Ma_Lop}|${s.Ma_Mon}`;
      if (!activeKeys.has(key)) return false;
      if (!kw) return true;
      const parent = rows.find((r) => r.Ma_Lop === s.Ma_Lop && r.Ma_Mon === s.Ma_Mon);
      const parentMatches =
        parent &&
        normalizeText(`${parent.Ma_Dong} ${parent.Lop} ${parent.Ten_Mon_Hoc} ${parent.Nhom_Mon}`).includes(kw);
      if (parentMatches) return true;
      return normalizeText(`${s.Ten_Mach_Noi_Dung} ${s.Mo_Ta_Tom_Tat} ${s.Trang_Muc_Nguon} ${s.Ma_Tai_Lieu}`).includes(kw);
    });

    const rowsAllClasses = DATA.timetable.filter((r) => {
      if (state.selectedType !== "ALL" && r.Tinh_Chat !== state.selectedType) return false;
      if (state.selectedGroup !== "ALL" && r.Nhom_Mon !== state.selectedGroup) return false;
      if (state.selectedSubject !== "ALL" && r.Ma_Mon !== state.selectedSubject) return false;
      if (kw) {
        const rowHay = normalizeText(`${r.Ma_Dong} ${r.Lop} ${r.Ten_Mon_Hoc} ${r.Nhom_Mon} ${r.Tinh_Chat}`);
        if (rowHay.includes(kw)) return true;
        const rowStrands = strandsByKey[`${r.Ma_Lop}|${r.Ma_Mon}`] || [];
        return rowStrands.some((s) =>
          normalizeText(`${s.Ten_Mach_Noi_Dung} ${s.Mo_Ta_Tom_Tat} ${s.Trang_Muc_Nguon} ${s.Ma_Tai_Lieu}`).includes(kw)
        );
      }
      return true;
    });

    return { rows, strands, rowsAllClasses, activeKeys };
  }

  // ========================================================================
  // Active Filter Chips Bar
  // ========================================================================
  function renderActiveChips(rows) {
    const chips = [];
    if (state.selectedClass !== "ALL") {
      chips.push({ key: "class", label: CLASS_LABELS[state.selectedClass] });
    }
    if (state.selectedType !== "ALL") {
      chips.push({ key: "type", label: state.selectedType });
    }
    if (state.selectedGroup !== "ALL") {
      chips.push({ key: "group", label: state.selectedGroup });
    }
    if (state.selectedSubject !== "ALL" && subjectInfoMap[state.selectedSubject]) {
      chips.push({ key: "subject", label: subjectInfoMap[state.selectedSubject].Ten_Mon_Hoc });
    }
    if (state.keyword.trim()) {
      chips.push({ key: "keyword", label: `"${state.keyword.trim()}"` });
    }

    if (!chips.length) {
      el.activeFiltersBar.classList.add("hidden");
      el.activeFiltersBar.innerHTML = "";
      return;
    }

    el.activeFiltersBar.classList.remove("hidden");
    el.activeFiltersBar.innerHTML =
      chips
        .map(
          (c) => `
          <span class="filter-chip">
            ${escapeHtml(c.label)}
            <button type="button" data-clear-chip="${c.key}" aria-label="Bỏ lọc ${escapeHtml(c.label)}">
              <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </span>
        `
        )
        .join("") +
      `<button type="button" class="btn-link-reset" id="btnResetInline">Đặt lại</button>
       <span class="scope-count">${rows.length} / ${DATA.timetable.length} dòng</span>`;

    el.activeFiltersBar.querySelectorAll("[data-clear-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.clearChip;
        if (key === "class") state.selectedClass = "ALL";
        if (key === "type") state.selectedType = "ALL";
        if (key === "group") {
          state.selectedGroup = "ALL";
          populateSubjectOptions();
        }
        if (key === "subject") state.selectedSubject = "ALL";
        if (key === "keyword") state.keyword = "";
        syncFilterControls();
        renderAll();
      });
    });

    const resetBtn = document.getElementById("btnResetInline");
    if (resetBtn) resetBtn.addEventListener("click", resetFilters);
  }

  // ========================================================================
  // KPI Strip with GSAP Number Tweening
  // ========================================================================
  function animateKpiValue(node, prevVal, nextVal, formatter) {
    if (!hasGsap || reduceMotion || prevVal === nextVal) {
      node.textContent = formatter(nextVal);
      return;
    }
    const proxy = { v: prevVal };
    window.gsap.to(proxy, {
      v: nextVal,
      duration: 0.38,
      ease: "power2.out",
      overwrite: "auto",
      onUpdate: () => {
        node.textContent = formatter(proxy.v);
      },
      onComplete: () => {
        node.textContent = formatter(nextVal);
      },
    });
  }

  function renderKPIs(rows, strands) {
    const totalPeriods = rows.reduce((acc, r) => acc + r.So_Tiet_Nam, 0);
    const distinctClasses = new Set(rows.map((r) => r.Ma_Lop));
    const distinctSubjects = new Set(rows.map((r) => r.Ma_Mon));
    const classCount = distinctClasses.size;

    // KPI 1
    animateKpiValue(el.kpiTotalPeriods, state.kpiPrev.total, totalPeriods, (v) => `${fmtInt(v)} tiết`);
    state.kpiPrev.total = totalPeriods;
    const bbPeriods = rows.filter((r) => r.Tinh_Chat === "Bắt buộc").reduce((a, r) => a + r.So_Tiet_Nam, 0);
    const tcPeriods = rows.filter((r) => r.Tinh_Chat === "Tự chọn").reduce((a, r) => a + r.So_Tiet_Nam, 0);
    el.kpiTotalPeriodsSub.textContent =
      classCount > 0 ? `${fmtInt(bbPeriods)} bắt buộc · ${fmtInt(tcPeriods)} tự chọn` : "Không có dữ liệu";

    // KPI 2
    const weeklyAvg = classCount > 0 ? totalPeriods / (35 * classCount) : 0;
    animateKpiValue(el.kpiWeeklyPeriods, state.kpiPrev.weekly, weeklyAvg, (v) => `${fmtDec(v, 1)} tiết`);
    state.kpiPrev.weekly = weeklyAvg;
    if (classCount === 1) {
      const onlyCls = Array.from(distinctClasses)[0];
      el.kpiWeeklyPeriodsSub.textContent = `${CLASS_LABELS[onlyCls]} · 35 tuần/năm`;
    } else if (classCount > 1) {
      el.kpiWeeklyPeriodsSub.textContent = `Mỗi lớp (${classCount} khối lớp)`;
    } else {
      el.kpiWeeklyPeriodsSub.textContent = "—";
    }

    // KPI 3
    animateKpiValue(el.kpiSubjectCount, state.kpiPrev.subjects, distinctSubjects.size, (v) => `${fmtInt(v)} môn`);
    state.kpiPrev.subjects = distinctSubjects.size;
    el.kpiSubjectCountSub.textContent = `${rows.length} dòng · ${strands.length} mạch nội dung`;

    // KPI 4
    const tvPeriods = rows.filter((r) => r.Ma_Mon === "TV").reduce((a, r) => a + r.So_Tiet_Nam, 0);
    const toanPeriods = rows.filter((r) => r.Ma_Mon === "TOAN").reduce((a, r) => a + r.So_Tiet_Nam, 0);
    const coreSum = tvPeriods + toanPeriods;
    const corePct = totalPeriods > 0 ? (coreSum / totalPeriods) * 100 : 0;
    animateKpiValue(el.kpiCoreShare, state.kpiPrev.corePct, corePct, (v) => `${fmtDec(v, 1)}%`);
    state.kpiPrev.corePct = corePct;
    el.kpiCoreShareSub.textContent = totalPeriods > 0 ? `${fmtInt(coreSum)} / ${fmtInt(totalPeriods)} tiết` : "—";

    // KPI 5
    const ttVerified = rows.filter((r) => r.Kiem_Chung === "Đã kiểm chứng").length;
    const stVerified = strands.filter((s) => s.Kiem_Chung === "Đã kiểm chứng").length;
    const allCount = rows.length + strands.length;
    const allVerified = ttVerified + stVerified;
    const verPct = allCount > 0 ? (allVerified / allCount) * 100 : 0;
    animateKpiValue(el.kpiVerifiedRate, state.kpiPrev.verPct, verPct, (v) => `${fmtDec(v, 1)}%`);
    state.kpiPrev.verPct = verPct;
    el.kpiVerifiedRateSub.textContent = `${ttVerified}/${rows.length} thời lượng · ${stVerified}/${strands.length} mạch nội dung`;

    renderDynamicInsight(rows, strands, totalPeriods, corePct);
  }

  // ========================================================================
  // 1-Line Pedagogical Insight + Full Analysis in ⓘ
  // ========================================================================
  function renderDynamicInsight(rows, strands, totalPeriods, corePct) {
    let shortHtml = "";
    let fullHtml = "";

    if (!rows.length) {
      shortHtml = "<strong>Không có bản ghi khớp bộ lọc.</strong> Hãy bỏ bớt điều kiện hoặc đặt lại.";
      fullHtml = "Bộ lọc hiện tại không khớp dòng thời lượng nào trong Sheet 02. Hãy nhấn <em>Đặt lại</em> để khôi phục toàn bộ 50 dòng.";
    } else if (state.selectedClass === "L1" && state.selectedType === "Bắt buộc") {
      shortHtml = "<strong>Lớp 1 ưu tiên môn công cụ:</strong> Tiếng Việt (420 tiết) + Toán (105 tiết) chiếm <strong>60,0%</strong> tổng tiết bắt buộc.";
      fullHtml =
        "Ở Lớp 1 (875 tiết/năm = 25 tiết/tuần), Tiếng Việt (420 tiết = 12 tiết/tuần) và Toán (105 tiết = 3 tiết/tuần) chiếm đúng <strong>60,0%</strong> tổng thời lượng bắt buộc (525/875 tiết), hình thành kỹ năng đọc – viết – tính toán nền tảng trước khi mở rộng môn học từ Lớp 3.";
    } else if (state.selectedClass === "L4" && state.selectedType === "Bắt buộc") {
      shortHtml = "<strong>Lớp 4 phân hóa &amp; cập nhật TT 17/2025:</strong> Đạt đỉnh <strong>1.050 tiết/năm</strong>, Lịch sử &amp; Địa lí còn 6 mạch nội dung.";
      fullHtml =
        "Từ Lớp 4, môn Tự nhiên &amp; Xã hội tách thành <em>Khoa học</em> (70 tiết) và <em>Lịch sử &amp; Địa lí</em> (70 tiết), đưa tổng tiết bắt buộc lên <strong>1.050 tiết/năm (30 tiết/tuần)</strong>. Môn Lịch sử &amp; Địa lí Lớp 4 đã cập nhật 6 mạch nội dung theo TT 17/2025/TT-BGDĐT (hợp nhất Bắc Trung Bộ &amp; Nam Trung Bộ, bãi bỏ mạch Tây Nguyên).";
    } else if (
      state.selectedType === "Bắt buộc" &&
      state.selectedClass === "ALL" &&
      state.selectedGroup === "ALL" &&
      state.selectedSubject === "ALL"
    ) {
      shortHtml = "<strong>Bước nhảy tải bắt buộc 3 bậc:</strong> 875 (Lớp 1–2) → 980 (Lớp 3) → 1.050 tiết/năm (Lớp 4–5).";
      fullHtml =
        "Chuẩn bắt buộc toàn cấp Tiểu học là <strong>4.830 tiết</strong>: Lớp 1–2 học <strong>875 tiết/năm</strong> (25 tiết/tuần); Lớp 3 tăng lên <strong>980 tiết</strong> (28 tiết/tuần) khi Ngoại ngữ 1 thành bắt buộc và thêm Tin học &amp; Công nghệ; Lớp 4–5 đạt <strong>1.050 tiết</strong> (30 tiết/tuần) nhờ tách Khoa học và Lịch sử &amp; Địa lí. Tiếng Việt + Toán chiếm <strong>47,8%</strong> (2.310/4.830 tiết).";
    } else if (state.selectedType === "Tự chọn") {
      shortHtml = "<strong>Phân tách 2 môn Tự chọn chống cộng đúp:</strong> Ngoại ngữ 1 (Lớp 1–2) &amp; Tiếng dân tộc thiểu số (Lớp 1–5).";
      fullHtml =
        "Hai môn Tự chọn gồm <em>Ngoại ngữ 1</em> ở Lớp 1–2 (70 tiết/năm) và <em>Tiếng dân tộc thiểu số</em> ở Lớp 1–5 (70 tiết/năm), không cộng mặc định vào chuẩn bắt buộc 875–1.050 tiết/năm.";
    } else {
      const topSubj = Object.entries(
        rows.reduce((acc, r) => {
          acc[r.Ten_Mon_Hoc] = (acc[r.Ten_Mon_Hoc] || 0) + r.So_Tiet_Nam;
          return acc;
        }, {})
      ).sort((a, b) => b[1] - a[1])[0];
      const topShare = totalPeriods > 0 ? (topSubj[1] / totalPeriods) * 100 : 0;
      shortHtml = `<strong>Phạm vi lọc:</strong> ${fmtInt(totalPeriods)} tiết · Lớn nhất là <strong>${escapeHtml(topSubj[0])}</strong> (${fmtDec(topShare, 1)}%).`;
      fullHtml = `Tổng cộng <strong>${fmtInt(totalPeriods)} tiết/năm</strong> trên <strong>${rows.length} dòng thời lượng</strong> và <strong>${strands.length} mạch nội dung</strong>. Môn chiếm tỷ trọng cao nhất là <strong>${escapeHtml(topSubj[0])}</strong> (${fmtInt(topSubj[1])} tiết — ${fmtDec(topShare, 1)}%); nhóm Tiếng Việt + Toán chiếm <strong>${fmtDec(corePct, 1)}%</strong>.`;
    }

    el.dynamicInsightText.innerHTML = linkifySheetRefs(shortHtml);
    el.insightInfoBtn.dataset.infoBody = fullHtml;
  }

  // ========================================================================
  // CHART 1: Stacked Bar Chart (SVG + CSS Tokens + GSAP)
  // ========================================================================
  function renderStackedBar(rowsAllClasses) {
    el.stackedLegend.innerHTML = GROUP_ORDER.map(
      (g) =>
        `<span class="legend-item"><span class="legend-swatch" style="background:${GROUP_COLOR_VARS[g]}"></span>${escapeHtml(g)}</span>`
    ).join("");

    const byClass = {};
    CLASSES.forEach((c) => {
      byClass[c] = { total: 0, groups: {} };
      GROUP_ORDER.forEach((g) => (byClass[c].groups[g] = 0));
    });

    rowsAllClasses.forEach((r) => {
      byClass[r.Ma_Lop].groups[r.Nhom_Mon] = (byClass[r.Ma_Lop].groups[r.Nhom_Mon] || 0) + r.So_Tiet_Nam;
      byClass[r.Ma_Lop].total += r.So_Tiet_Nam;
    });

    const maxTotal = Math.max(100, ...CLASSES.map((c) => byClass[c].total));
    const niceMax = Math.ceil(maxTotal / 200) * 200;

    const W = 620;
    const H = 282;
    const padL = 48;
    const padR = 16;
    const padT = 26;
    const padB = 42;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const colSlot = chartW / CLASSES.length;
    const barW = Math.min(62, colSlot * 0.54);

    const ticks = 4;
    let gridSvg = "";
    for (let i = 0; i <= ticks; i++) {
      const val = (niceMax / ticks) * i;
      const y = padT + chartH - (val / niceMax) * chartH;
      gridSvg += `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" class="${i === 0 ? "svg-baseline" : "svg-gridline"}" />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" class="svg-axis-text">${fmtInt(val)}</text>
      `;
    }

    let barsSvg = "";
    CLASSES.forEach((cls, idx) => {
      const cx = padL + colSlot * idx + colSlot / 2;
      const x = cx - barW / 2;
      const isSelected = state.selectedClass === "ALL" || state.selectedClass === cls;
      const opacity = isSelected ? 1 : 0.25;
      let yCursor = padT + chartH;

      let segsSvg = "";
      GROUP_ORDER.forEach((grp) => {
        const val = byClass[cls].groups[grp] || 0;
        if (val <= 0) return;
        const segH = (val / niceMax) * chartH;
        const y = yCursor - segH;
        const pct = byClass[cls].total > 0 ? (val / byClass[cls].total) * 100 : 0;
        segsSvg += `
          <rect
            class="bar-clickable stacked-seg"
            x="${x}" y="${y}" width="${barW}" height="${segH}" rx="2"
            fill="${GROUP_COLOR_VARS[grp]}" opacity="${opacity}"
            data-class="${cls}" data-group="${escapeHtml(grp)}" data-val="${val}" data-total="${byClass[cls].total}" data-pct="${fmtDec(pct, 1)}"
          />
        `;
        if (segH >= 20) {
          const segTextCls = grp === "Nghệ thuật - GDTC - HĐTN" ? "svg-seg-text-dark" : "svg-seg-text";
          segsSvg += `<text x="${cx}" y="${y + segH / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="600" class="${segTextCls}" pointer-events="none" opacity="${opacity}">${val}</text>`;
        }
        yCursor = y;
      });

      const total = byClass[cls].total;
      const topY = padT + chartH - (total / niceMax) * chartH;
      barsSvg += `
        <g class="stacked-col" data-col="${cls}">
          ${segsSvg}
        </g>
        <text x="${cx}" y="${topY - 7}" text-anchor="middle" font-size="12" font-weight="700" class="${isSelected ? "svg-total-text" : "svg-total-dim"}">${fmtInt(total)}</text>
        <text x="${cx}" y="${H - 18}" text-anchor="middle" font-size="12.5" font-weight="${state.selectedClass === cls ? "700" : "500"}" fill="${state.selectedClass === cls ? "var(--accent-text)" : "var(--ink)"}" style="cursor:pointer" class="cls-axis-label" data-class="${cls}">${CLASS_LABELS[cls]}</text>
        <text x="${cx}" y="${H - 4}" text-anchor="middle" font-size="10" class="svg-axis-text">${fmtDec(total / 35, 1)} tiết/tuần</text>
      `;
    });

    el.chartStackedBar.innerHTML = `
      <svg class="svg-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ cột chồng số tiết theo lớp và nhóm môn">
        ${gridSvg}
        ${barsSvg}
      </svg>
    `;

    if (hasGsap && !reduceMotion) {
      window.gsap.from(el.chartStackedBar.querySelectorAll(".stacked-col"), {
        scaleY: 0.72,
        opacity: 0,
        transformOrigin: "50% 100%",
        duration: 0.36,
        stagger: 0.04,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }

    el.chartStackedBar.querySelectorAll(".stacked-seg").forEach((node) => {
      node.addEventListener("mouseenter", (evt) => {
        const cls = node.dataset.class;
        const grp = node.dataset.group;
        const val = Number(node.dataset.val);
        const total = Number(node.dataset.total);
        const pct = node.dataset.pct;
        showTooltip(
          evt,
          `<strong>${CLASS_LABELS[cls]} · ${grp}</strong><br/>Số tiết: <strong>${fmtInt(val)} tiết/năm</strong> (${fmtDec(val / 35, 1)} tiết/tuần)<br/>Tỷ trọng lớp: <strong>${pct}%</strong> (tổng ${fmtInt(total)} tiết)<br/><em>Bấm để lọc ${CLASS_LABELS[cls]}</em>`
        );
      });
      node.addEventListener("mousemove", moveTooltip);
      node.addEventListener("mouseleave", hideTooltip);
      node.addEventListener("click", () => {
        const cls = node.dataset.class;
        setClassFilter(state.selectedClass === cls ? "ALL" : cls);
      });
    });

    el.chartStackedBar.querySelectorAll(".cls-axis-label").forEach((node) => {
      node.addEventListener("click", () => {
        const cls = node.dataset.class;
        setClassFilter(state.selectedClass === cls ? "ALL" : cls);
      });
    });
  }

  // ========================================================================
  // CHART 2: Donut Chart (SVG + CSS Tokens)
  // ========================================================================
  function renderDonut(rows) {
    if (!rows.length) {
      el.chartDonut.innerHTML = '<div class="empty-state">Không có dữ liệu khớp phạm vi lọc.</div>';
      return;
    }

    const bySubj = {};
    rows.forEach((r) => {
      if (!bySubj[r.Ma_Mon]) {
        bySubj[r.Ma_Mon] = {
          Ma_Mon: r.Ma_Mon,
          Ten_Mon_Hoc: r.Ten_Mon_Hoc,
          Nhom_Mon: r.Nhom_Mon,
          val: 0,
        };
      }
      bySubj[r.Ma_Mon].val += r.So_Tiet_Nam;
    });

    const items = Object.values(bySubj).sort((a, b) => b.val - a.val);
    const total = items.reduce((acc, it) => acc + it.val, 0);

    const size = 216;
    const cx = size / 2;
    const cy = size / 2;
    const rOuter = 94;
    const rInner = 66;

    function polarToCartesian(r, angleDeg) {
      const rad = ((angleDeg - 90) * Math.PI) / 180;
      return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
    }

    function donutArcPath(startAngle, endAngle) {
      const p1 = polarToCartesian(rOuter, endAngle);
      const p2 = polarToCartesian(rOuter, startAngle);
      const p3 = polarToCartesian(rInner, startAngle);
      const p4 = polarToCartesian(rInner, endAngle);
      const largeArc = endAngle - startAngle > 180 ? 1 : 0;
      return `M ${p1.x} ${p1.y} A ${rOuter} ${rOuter} 0 ${largeArc} 0 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${rInner} ${rInner} 0 ${largeArc} 1 ${p4.x} ${p4.y} Z`;
    }

    let slicesSvg = "";
    let currentAngle = 0;

    if (items.length === 1) {
      const it = items[0];
      const color = SUBJECT_COLOR_VARS[it.Ma_Mon] || GROUP_COLOR_VARS[it.Nhom_Mon] || "var(--accent-fill)";
      slicesSvg = `
        <circle cx="${cx}" cy="${cy}" r="${(rOuter + rInner) / 2}" fill="none" stroke="${color}" stroke-width="${rOuter - rInner}"
          class="bar-clickable donut-slice" data-mon="${it.Ma_Mon}" data-name="${escapeHtml(it.Ten_Mon_Hoc)}" data-val="${it.val}" data-pct="100,0" />
      `;
    } else {
      items.forEach((it) => {
        const pct = (it.val / total) * 100;
        const sweep = (it.val / total) * 360;
        const endAngle = currentAngle + Math.max(sweep - 0.8, 0.4);
        const color = SUBJECT_COLOR_VARS[it.Ma_Mon] || GROUP_COLOR_VARS[it.Nhom_Mon] || "var(--accent-fill)";
        slicesSvg += `
          <path d="${donutArcPath(currentAngle, endAngle)}" fill="${color}"
            class="bar-clickable donut-slice"
            data-mon="${it.Ma_Mon}" data-name="${escapeHtml(it.Ten_Mon_Hoc)}" data-val="${it.val}" data-pct="${fmtDec(pct, 1)}" />
        `;
        currentAngle += sweep;
      });
    }

    const legendHtml = items
      .map((it) => {
        const pct = (it.val / total) * 100;
        const color = SUBJECT_COLOR_VARS[it.Ma_Mon] || GROUP_COLOR_VARS[it.Nhom_Mon] || "var(--accent-fill)";
        return `
          <div class="donut-legend-row ${state.selectedSubject === it.Ma_Mon ? "is-active" : ""}" data-mon="${it.Ma_Mon}">
            <span class="legend-swatch" style="background:${color}"></span>
            <span class="donut-legend-name">${escapeHtml(it.Ten_Mon_Hoc)}</span>
            <span class="donut-legend-val">${fmtInt(it.val)} tiết</span>
            <span class="donut-legend-pct">${fmtDec(pct, 1)}%</span>
          </div>
        `;
      })
      .join("");

    el.chartDonut.innerHTML = `
      <div class="donut-svg-wrap">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Biểu đồ tỷ trọng thời lượng theo môn">
          ${slicesSvg}
          <text x="${cx}" y="${cy - 3}" text-anchor="middle" font-size="20" font-weight="700" class="donut-center-num">${fmtInt(total)}</text>
          <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="11" class="donut-center-sub">tổng tiết/năm</text>
        </svg>
      </div>
      <div class="donut-legend">${legendHtml}</div>
    `;

    if (hasGsap && !reduceMotion) {
      window.gsap.from(el.chartDonut.querySelector(".donut-svg-wrap svg"), {
        scale: 0.94,
        opacity: 0,
        duration: 0.32,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }

    el.chartDonut.querySelectorAll(".donut-slice").forEach((node) => {
      node.addEventListener("mouseenter", (evt) => {
        showTooltip(
          evt,
          `<strong>${node.dataset.name}</strong><br/>Thời lượng: <strong>${fmtInt(Number(node.dataset.val))} tiết</strong><br/>Tỷ trọng: <strong>${node.dataset.pct}%</strong><br/><em>Bấm để lọc môn này</em>`
        );
      });
      node.addEventListener("mousemove", moveTooltip);
      node.addEventListener("mouseleave", hideTooltip);
      node.addEventListener("click", () => {
        const mon = node.dataset.mon;
        setSubjectFilter(state.selectedSubject === mon ? "ALL" : mon);
      });
    });

    el.chartDonut.querySelectorAll(".donut-legend-row").forEach((node) => {
      node.addEventListener("click", () => {
        const mon = node.dataset.mon;
        setSubjectFilter(state.selectedSubject === mon ? "ALL" : mon);
      });
    });
  }

  // ========================================================================
  // CHART 3: Heatmap Matrix (Token Classes .hm-lvl-1..7)
  // ========================================================================
  function getHeatmapLevelClass(periods) {
    if (periods >= 350) return "hm-lvl-7";
    if (periods >= 245) return "hm-lvl-6";
    if (periods >= 175) return "hm-lvl-5";
    if (periods >= 140) return "hm-lvl-4";
    if (periods >= 105) return "hm-lvl-3";
    if (periods >= 70) return "hm-lvl-2";
    return "hm-lvl-1";
  }

  function renderHeatmap(activeKeys) {
    const cellMap = {};
    DATA.timetable.forEach((r) => {
      cellMap[`${r.Ma_Lop}|${r.Ma_Mon}`] = r;
    });

    let html = `
      <table class="heatmap-table">
        <thead>
          <tr>
            <th>Môn học / Hoạt động giáo dục</th>
            ${CLASSES.map((c) => `<th>${CLASS_LABELS[c]}</th>`).join("")}
            <th>Tổng lọc</th>
          </tr>
        </thead>
        <tbody>
    `;

    SUBJECT_ORDER.forEach((code) => {
      const info = subjectInfoMap[code];
      if (!info) return;
      const groupColor = GROUP_COLOR_VARS[info.Nhom_Mon] || "var(--ink-muted)";
      let rowSum = 0;

      const cellsHtml = CLASSES.map((cls) => {
        const key = `${cls}|${code}`;
        const rec = cellMap[key];
        if (!rec) {
          return `<td class="hm-cell hm-empty">—</td>`;
        }
        const isActive = activeKeys.has(key);
        if (isActive) rowSum += rec.So_Tiet_Nam;
        const lvlClass = getHeatmapLevelClass(rec.So_Tiet_Nam);
        const tcBadge = rec.Tinh_Chat === "Tự chọn" ? '<span class="hm-tc-badge">Tự chọn</span>' : "";
        return `
          <td class="hm-cell ${lvlClass} ${isActive ? "" : "hm-dimmed"}" data-key="${key}">
            ${rec.So_Tiet_Nam}${tcBadge}
            <span class="hm-sub-val">${fmtDec(rec.So_Tiet_Tuan, 1)} tiết/tuần</span>
          </td>
        `;
      }).join("");

      html += `
        <tr>
          <td>
            <div class="heatmap-subject-cell">
              <span class="color-dot" style="background:${groupColor}"></span>
              <span>${escapeHtml(info.Ten_Mon_Hoc)}</span>
            </div>
          </td>
          ${cellsHtml}
          <td class="hm-cell hm-total">${rowSum > 0 ? fmtInt(rowSum) + " tiết" : "—"}</td>
        </tr>
      `;
    });

    html += "</tbody></table>";
    el.chartHeatmap.innerHTML = html;

    el.chartHeatmap.querySelectorAll(".hm-cell[data-key]").forEach((cell) => {
      const key = cell.dataset.key;
      const rec = cellMap[key];
      const stList = strandsByKey[key] || [];

      cell.addEventListener("mouseenter", (evt) => {
        showTooltip(
          evt,
          `<strong>${escapeHtml(rec.Ten_Mon_Hoc)} · ${rec.Lop}</strong><br/>Tính chất: <strong>${rec.Tinh_Chat}</strong><br/>Thời lượng: <strong>${rec.So_Tiet_Nam} tiết/năm</strong> (${fmtDec(rec.So_Tiet_Tuan, 1)} tiết/tuần)<br/>Mạch nội dung: <strong>${stList.length} mạch nội dung</strong><br/><em>Bấm ô để mở ngăn kéo chi tiết</em>`
        );
      });
      cell.addEventListener("mousemove", moveTooltip);
      cell.addEventListener("mouseleave", hideTooltip);
      cell.addEventListener("click", () => openDrawer(rec, stList));
    });
  }

  // ========================================================================
  // CHART 4: Horizontal Bar Chart (GSAP scaleX)
  // ========================================================================
  function renderHorizontalBar(rows, strands) {
    const mode = state.chart4Mode;
    el.chart4Title.textContent =
      mode === "strands" ? "Phân hóa Mạch nội dung theo Môn" : "Xếp hạng Tổng số tiết theo Môn";

    const agg = {};
    if (mode === "strands") {
      strands.forEach((s) => {
        const info = subjectInfoMap[s.Ma_Mon];
        if (!info) return;
        if (!agg[s.Ma_Mon]) {
          agg[s.Ma_Mon] = {
            Ma_Mon: s.Ma_Mon,
            Ten_Mon_Hoc: info.Ten_Mon_Hoc,
            Nhom_Mon: info.Nhom_Mon,
            val: 0,
            uniqueNames: new Set(),
          };
        }
        agg[s.Ma_Mon].val += 1;
        agg[s.Ma_Mon].uniqueNames.add(s.Ten_Mach_Noi_Dung);
      });
    } else {
      rows.forEach((r) => {
        if (!agg[r.Ma_Mon]) {
          agg[r.Ma_Mon] = {
            Ma_Mon: r.Ma_Mon,
            Ten_Mon_Hoc: r.Ten_Mon_Hoc,
            Nhom_Mon: r.Nhom_Mon,
            val: 0,
          };
        }
        agg[r.Ma_Mon].val += r.So_Tiet_Nam;
      });
    }

    const items = Object.values(agg).sort((a, b) => b.val - a.val);
    if (!items.length) {
      el.chartHorizontalBar.innerHTML = '<div class="empty-state">Không có dữ liệu khớp phạm vi lọc.</div>';
      return;
    }

    const maxVal = Math.max(...items.map((i) => i.val));
    el.chartHorizontalBar.innerHTML = `
      <div class="hbar-list">
        ${items
          .map((it) => {
            const ratio = maxVal > 0 ? Math.max(it.val / maxVal, 0.02) : 0.02;
            const color = GROUP_COLOR_VARS[it.Nhom_Mon] || "var(--accent-fill)";
            const valLabel =
              mode === "strands"
                ? `${it.val} mạch nội dung (${it.uniqueNames.size} tên)`
                : `${fmtInt(it.val)} tiết`;
            return `
              <div class="hbar-row" data-mon="${it.Ma_Mon}">
                <div class="hbar-label">${escapeHtml(it.Ten_Mon_Hoc)}</div>
                <div class="hbar-track">
                  <div class="hbar-fill" data-ratio="${ratio}" style="background:${color};transform:scaleX(${ratio})"></div>
                </div>
                <div class="hbar-val">${valLabel}</div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;

    if (hasGsap && !reduceMotion) {
      const fills = el.chartHorizontalBar.querySelectorAll(".hbar-fill");
      window.gsap.fromTo(
        fills,
        { scaleX: 0 },
        {
          scaleX: (i, target) => Number(target.dataset.ratio || 0),
          duration: 0.42,
          stagger: 0.025,
          ease: "power2.out",
          overwrite: "auto",
        }
      );
    }

    el.chartHorizontalBar.querySelectorAll(".hbar-row").forEach((rowNode) => {
      rowNode.addEventListener("click", () => {
        const mon = rowNode.dataset.mon;
        setSubjectFilter(state.selectedSubject === mon ? "ALL" : mon);
      });
    });
  }

  // ========================================================================
  // Drill-Down Traceability Table (Clean Source + ⓘ Full Trace)
  // ========================================================================
  function renderTraceabilityTable(rows) {
    el.tableSummary.textContent = `${rows.length} dòng`;

    if (!rows.length) {
      el.traceabilityBody.innerHTML =
        '<tr><td colspan="10" class="empty-state">Không tìm thấy dòng dữ liệu nào phù hợp với bộ lọc hiện tại.</td></tr>';
      return;
    }

    const kw = normalizeText(state.keyword.trim());

    el.traceabilityBody.innerHTML = rows
      .map((r) => {
        const key = `${r.Ma_Lop}|${r.Ma_Mon}`;
        let rowStrands = strandsByKey[key] || [];
        if (kw) {
          const parentMatches = normalizeText(`${r.Ma_Dong} ${r.Lop} ${r.Ten_Mon_Hoc} ${r.Nhom_Mon}`).includes(kw);
          if (!parentMatches) {
            const filteredS = rowStrands.filter((s) =>
              normalizeText(`${s.Ten_Mach_Noi_Dung} ${s.Mo_Ta_Tom_Tat} ${s.Trang_Muc_Nguon} ${s.Ma_Tai_Lieu}`).includes(kw)
            );
            if (filteredS.length) rowStrands = filteredS;
          }
        }

        const isExpanded = state.allExpanded || state.expandedRows.has(r.Ma_Dong);
        const typeTag = r.Tinh_Chat === "Bắt buộc" ? "tag-bb" : "tag-tc";
        const kcTag = r.Kiem_Chung === "Đã kiểm chứng" ? "tag-ok" : "tag-pending";
        const shortPage = shortenPageRef(r.Trang_Muc_Nguon);
        const infoBody = escapeHtml(`<code>${r.Ma_Tai_Lieu}</code> · ${r.Trang_Muc_Nguon}`);

        const strandsHtml = isExpanded
          ? `<ul class="strand-list-inline">${rowStrands
              .map(
                (s) =>
                  `<li><strong>${escapeHtml(s.Ten_Mach_Noi_Dung)}</strong> <span class="source-page-short">[${escapeHtml(s.Ma_Tai_Lieu)} · ${escapeHtml(shortenPageRef(s.Trang_Muc_Nguon))}]</span></li>`
              )
              .join("")}</ul>`
          : "";

        return `
          <tr>
            <td><code>${escapeHtml(r.Ma_Dong)}</code></td>
            <td><strong>${escapeHtml(r.Lop)}</strong></td>
            <td><strong>${escapeHtml(r.Ten_Mon_Hoc)}</strong></td>
            <td>${escapeHtml(r.Nhom_Mon)}</td>
            <td><span class="tag ${typeTag}">${escapeHtml(r.Tinh_Chat)}</span></td>
            <td class="num"><strong>${fmtInt(r.So_Tiet_Nam)}</strong></td>
            <td class="num">${fmtDec(r.So_Tiet_Tuan, 1)}</td>
            <td>
              <div class="cell-actions">
                <button type="button" class="row-chip-btn" data-toggle-row="${escapeHtml(r.Ma_Dong)}">
                  ${isExpanded ? "▾ Ẩn" : "▸"} ${rowStrands.length} mạch nội dung
                </button>
                <button type="button" class="row-chip-btn row-chip-ghost" data-drawer-key="${escapeHtml(key)}">
                  Chi tiết
                </button>
              </div>
              ${strandsHtml}
            </td>
            <td>
              <span class="source-ref-inline">
                <code>${escapeHtml(r.Ma_Tai_Lieu)}</code>
                <span class="source-page-short">${escapeHtml(shortPage)}</span>
                <button
                  type="button"
                  class="info-trigger"
                  aria-label="Xem trích dẫn trang PDF đầy đủ cho ${escapeHtml(r.Ma_Dong)}"
                  aria-expanded="false"
                  data-info-title="Truy vết nguồn ${escapeHtml(r.Ma_Dong)}"
                  data-info-body="${infoBody}"
                >${INFO_SVG}</button>
              </span>
            </td>
            <td><span class="tag ${kcTag}">${escapeHtml(r.Kiem_Chung)}</span></td>
          </tr>
        `;
      })
      .join("");

    el.traceabilityBody.querySelectorAll("[data-toggle-row]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleRow;
        if (state.allExpanded) {
          state.allExpanded = false;
          el.btnToggleAllStrands.textContent = "Mở rộng mạch nội dung";
          state.expandedRows.clear();
        } else if (state.expandedRows.has(id)) {
          state.expandedRows.delete(id);
        } else {
          state.expandedRows.add(id);
        }
        renderTraceabilityTable(getFilteredData().rows);
      });
    });

    el.traceabilityBody.querySelectorAll("[data-drawer-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.drawerKey;
        const [cls, mon] = key.split("|");
        const rec = DATA.timetable.find((r) => r.Ma_Lop === cls && r.Ma_Mon === mon);
        if (rec) openDrawer(rec, strandsByKey[key] || []);
      });
    });
  }

  // ========================================================================
  // Right Slide-Over Drawer (Replaces Heavy Centered Modal)
  // ========================================================================
  function openDrawer(rec, stList) {
    hideTooltip();
    closeInfoPopover(true);
    el.drawerBadge.textContent = `${rec.Lop}, ${rec.Tinh_Chat} (${rec.Nhom_Mon})`;
    el.drawerTitle.textContent = `${rec.Ten_Mon_Hoc} (${rec.Ma_Dong})`;

    const strandsHtml = stList
      .map(
        (s) => `
          <div class="drawer-strand-item">
            <div class="drawer-strand-head">
              <span class="drawer-strand-title">${escapeHtml(s.Ten_Mach_Noi_Dung)}</span>
              <span class="tag ${s.Kiem_Chung === "Đã kiểm chứng" ? "tag-ok" : "tag-pending"}">${escapeHtml(s.Kiem_Chung)}</span>
            </div>
            <p class="drawer-strand-desc">${escapeHtml(s.Mo_Ta_Tom_Tat)}</p>
            <div class="drawer-strand-ref">
              <code>${escapeHtml(s.Ma_Mach)}</code> · <code>${escapeHtml(s.Ma_Tai_Lieu)}</code> · ${escapeHtml(s.Trang_Muc_Nguon)}
            </div>
          </div>
        `
      )
      .join("");

    el.drawerBody.innerHTML = `
      <div class="drawer-stats">
        <div class="drawer-stat-cell">
          <span>Thời lượng</span>
          <strong>${fmtInt(rec.So_Tiet_Nam)} tiết (${fmtDec(rec.So_Tiet_Tuan, 1)} tiết/tuần)</strong>
        </div>
        <div class="drawer-stat-cell">
          <span>Số mạch nội dung (${rec.Lop})</span>
          <strong>${stList.length} mạch nội dung</strong>
        </div>
        <div class="drawer-stat-cell">
          <span>Đối chiếu PDF</span>
          <strong>${escapeHtml(rec.Kiem_Chung)}</strong>
        </div>
      </div>
      <div class="drawer-source-line">
        <strong>Nguồn thời lượng:</strong> <code>${escapeHtml(rec.Ma_Tai_Lieu)}</code> — ${escapeHtml(rec.Trang_Muc_Nguon)}
      </div>
      <h4 class="drawer-section-title">Danh sách mạch nội dung (${stList.length})</h4>
      <div class="drawer-strand-list">
        ${strandsHtml || '<div class="empty-state">Chưa có mạch nội dung chi tiết.</div>'}
      </div>
    `;

    el.detailDrawer.classList.remove("hidden");
    if (hasGsap && !reduceMotion) {
      window.gsap.fromTo(el.detailDrawer, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: "power2.out" });
      window.gsap.fromTo(el.drawerPanel, { xPercent: 100 }, { xPercent: 0, duration: 0.28, ease: "power3.out" });
    }
    el.btnCloseDrawer.focus();
  }

  function closeDrawer() {
    if (el.detailDrawer.classList.contains("hidden")) return;
    if (hasGsap && !reduceMotion) {
      window.gsap.to(el.drawerPanel, { xPercent: 100, duration: 0.2, ease: "power2.in" });
      window.gsap.to(el.detailDrawer, {
        autoAlpha: 0,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => el.detailDrawer.classList.add("hidden"),
      });
    } else {
      el.detailDrawer.classList.add("hidden");
    }
  }

  // ========================================================================
  // TAB 2: Official Sources (Compact URLs + ⓘ Full Path)
  // ========================================================================
  function renderSourcesTable(query = "") {
    const q = normalizeText(query.trim());
    const filtered = DATA.sources.filter(
      (s) =>
        !q ||
        normalizeText(
          `${s.Ma_Tai_Lieu} ${s.Ten_Van_Ban} ${s.So_Hieu_Phien_Ban} ${s.Nam_Ban_Hanh} ${s.Pham_Vi_Ap_Dung}`
        ).includes(q)
    );
    el.tabSourceCount.textContent = DATA.sources.length;
    el.sourcesBody.innerHTML = filtered
      .map((s) => {
        const domain = getDomainLabel(s.Duong_Dan_Chinh_Thuc);
        const urlInfo = escapeHtml(`URL đầy đủ: <code>${s.Duong_Dan_Chinh_Thuc}</code>`);
        return `
          <tr>
            <td><code>${escapeHtml(s.Ma_Tai_Lieu)}</code></td>
            <td><strong>${escapeHtml(s.Ten_Van_Ban)}</strong></td>
            <td>${escapeHtml(s.So_Hieu_Phien_Ban)}</td>
            <td class="num">${escapeHtml(s.Nam_Ban_Hanh)}</td>
            <td>${escapeHtml(s.Cap_Quan_Ly)}</td>
            <td>
              <span class="source-ref-inline">
                <a class="source-link" href="${escapeHtml(s.Duong_Dan_Chinh_Thuc)}" target="_blank" rel="noopener">
                  ${escapeHtml(domain)} ${EXT_SVG}
                </a>
                <button
                  type="button"
                  class="info-trigger"
                  aria-label="Xem URL đầy đủ của ${escapeHtml(s.Ma_Tai_Lieu)}"
                  aria-expanded="false"
                  data-info-title="${escapeHtml(s.Ma_Tai_Lieu)}"
                  data-info-body="${urlInfo}"
                >${INFO_SVG}</button>
              </span>
            </td>
            <td>${escapeHtml(s.Pham_Vi_Ap_Dung)}</td>
          </tr>
        `;
      })
      .join("");
  }

  // ========================================================================
  // TAB 3: AI Transparency & Prompt Log
  // ========================================================================
  function renderTransparencyTab() {
    el.tabAuditCount.textContent = DATA.audits.length;

    el.auditsBody.innerHTML = DATA.audits
      .map((a) => {
        const resClass =
          a.Ket_Luan_Dung_Sai === "Đúng" ? "tag-ok" : a.Ket_Luan_Dung_Sai === "Sai" ? "tag-err" : "tag-warn";
        const ctx = a.Ma_Dong_Kiem_Tra || "";
        return `
          <tr>
            <td class="num">${escapeHtml(a.STT)}</td>
            <td><code>${escapeHtml(a.Ma_Dong_Kiem_Tra)}</code></td>
            <td><code>${linkifySheetRefs(escapeHtml(a.Sheet_Nguon), ctx)}</code></td>
            <td>${linkifySheetRefs(escapeHtml(a.Ket_Qua_AI), ctx)}</td>
            <td>${linkifySheetRefs(escapeHtml(a.Du_Lieu_Van_Ban_Goc), ctx)}</td>
            <td><span class="tag ${resClass}">${escapeHtml(a.Ket_Luan_Dung_Sai)}</span></td>
            <td>${escapeHtml(a.Loai_Loi_AI)}</td>
            <td>${linkifySheetRefs(escapeHtml(a.Cach_Sua), ctx)}</td>
          </tr>
        `;
      })
      .join("");

    el.promptsBody.innerHTML = DATA.prompts
      .map((p) => {
        const isLong = String(p.Noi_Dung_Prompt || "").length > 140;
        const noteInfo = escapeHtml(`${p.Tom_Tat_Dau_Ra}<span class="pop-muted">Ghi chú: ${p.Ghi_Chu}</span>`);
        return `
          <tr>
            <td class="num">${escapeHtml(p.STT)}</td>
            <td style="white-space:nowrap">${escapeHtml(p.Ngay_Gio)}</td>
            <td>${escapeHtml(p.Cong_Cu_AI)}</td>
            <td><strong>${linkifySheetRefs(escapeHtml(p.Muc_Dich))}</strong></td>
            <td>
              <div class="prompt-preview ${isLong ? "is-clamped" : ""}">
                <div class="prompt-text">${linkifySheetRefs(escapeHtml(p.Noi_Dung_Prompt))}</div>
                ${isLong ? '<button type="button" class="btn-expand-text">Xem thêm</button>' : ""}
              </div>
            </td>
            <td>
              <span class="source-ref-inline">
                <span class="source-page-short">${linkifySheetRefs(escapeHtml(String(p.Tom_Tat_Dau_Ra || "").slice(0, 62)))}${String(p.Tom_Tat_Dau_Ra || "").length > 62 ? "…" : ""}</span>
                <button
                  type="button"
                  class="info-trigger"
                  aria-label="Xem đầu ra và ghi chú prompt ${escapeHtml(p.STT)}"
                  aria-expanded="false"
                  data-info-title="Đầu ra &amp; Ghi chú · Prompt #${escapeHtml(p.STT)}"
                  data-info-body="${noteInfo}"
                >${INFO_SVG}</button>
              </span>
            </td>
          </tr>
        `;
      })
      .join("");

    el.promptsBody.querySelectorAll(".btn-expand-text").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wrap = btn.closest(".prompt-preview");
        const clamped = wrap.classList.toggle("is-clamped");
        btn.textContent = clamped ? "Xem thêm" : "Thu gọn";
      });
    });
  }

  // ========================================================================
  // TAB 4: Excel Workbook Viewer (5 Sheets + Direct Sheet Jump + .xlsx Download)
  // ========================================================================
  const EXCEL_SHEET_DEFS = {
    "01_DanhMucNguon": {
      label: "Sheet 01",
      cols: [
        { key: "Ma_Tai_Lieu", label: "Ma_Tai_Lieu", type: "code" },
        { key: "Ten_Van_Ban", label: "Ten_Van_Ban", type: "bold" },
        { key: "So_Hieu_Phien_Ban", label: "So_Hieu_Phien_Ban" },
        { key: "Nam_Ban_Hanh", label: "Nam_Ban_Hanh", type: "num" },
        { key: "Cap_Quan_Ly", label: "Cap_Quan_Ly" },
        { key: "Duong_Dan_Chinh_Thuc", label: "Duong_Dan_Chinh_Thuc", type: "url" },
        { key: "Pham_Vi_Ap_Dung", label: "Pham_Vi_Ap_Dung" },
      ],
      getRows: () => DATA.sources,
    },
    "02_ThoiLuong_MonHoc": {
      label: "Sheet 02",
      cols: [
        { key: "Ma_Dong", label: "Ma_Dong", type: "code" },
        { key: "Ma_Lop", label: "Ma_Lop" },
        { key: "Lop", label: "Lop", type: "bold" },
        { key: "Ma_Mon", label: "Ma_Mon", type: "code" },
        { key: "Ten_Mon_Hoc", label: "Ten_Mon_Hoc", type: "bold" },
        { key: "Nhom_Mon", label: "Nhom_Mon" },
        { key: "Tinh_Chat", label: "Tinh_Chat", type: "tag" },
        { key: "So_Tiet_Nam", label: "So_Tiet_Nam", type: "num" },
        { key: "So_Tiet_Tuan", label: "So_Tiet_Tuan", type: "formula", formulaKey: "So_Tiet_Tuan_Formula" },
        { key: "Ma_Tai_Lieu", label: "Ma_Tai_Lieu", type: "code" },
        { key: "Trang_Muc_Nguon", label: "Trang_Muc_Nguon" },
        { key: "Kiem_Chung", label: "Kiem_Chung", type: "tag" },
      ],
      getRows: () => DATA.timetable,
    },
    "03_Mach_Noi_Dung": {
      label: "Sheet 03",
      cols: [
        { key: "Ma_Mach", label: "Ma_Mach", type: "code" },
        { key: "Ma_Lop", label: "Ma_Lop" },
        { key: "Ma_Mon", label: "Ma_Mon", type: "code" },
        { key: "Ten_Mach_Noi_Dung", label: "Ten_Mach_Noi_Dung", type: "bold" },
        { key: "Mo_Ta_Tom_Tat", label: "Mo_Ta_Tom_Tat" },
        { key: "Ma_Tai_Lieu", label: "Ma_Tai_Lieu", type: "code" },
        { key: "Trang_Muc_Nguon", label: "Trang_Muc_Nguon" },
        { key: "Kiem_Chung", label: "Kiem_Chung", type: "tag" },
      ],
      getRows: () => DATA.strands,
    },
    "04_NhatKy_Prompt": {
      label: "Sheet 04",
      cols: [
        { key: "STT", label: "STT", type: "num" },
        { key: "Ngay_Gio", label: "Ngay_Gio" },
        { key: "Cong_Cu_AI", label: "Cong_Cu_AI" },
        { key: "Muc_Dich", label: "Muc_Dich", type: "bold" },
        { key: "Noi_Dung_Prompt", label: "Noi_Dung_Prompt" },
        { key: "Tom_Tat_Dau_Ra", label: "Tom_Tat_Dau_Ra" },
        { key: "Ghi_Chu", label: "Ghi_Chu" },
      ],
      getRows: () => DATA.prompts,
    },
    "05_KiemChung_AI": {
      label: "Sheet 05",
      cols: [
        { key: "STT", label: "STT", type: "num" },
        { key: "Ma_Dong_Kiem_Tra", label: "Ma_Dong_Kiem_Tra", type: "code" },
        { key: "Sheet_Nguon", label: "Sheet_Nguon", type: "sheet" },
        { key: "Ket_Qua_AI", label: "Ket_Qua_AI" },
        { key: "Du_Lieu_Van_Ban_Goc", label: "Du_Lieu_Van_Ban_Goc" },
        { key: "Ket_Luan_Dung_Sai", label: "Ket_Luan_Dung_Sai", type: "tag" },
        { key: "Loai_Loi_AI", label: "Loai_Loi_AI" },
        { key: "Cach_Sua", label: "Cach_Sua" },
        { key: "Nguoi_Kiem_Chung", label: "Nguoi_Kiem_Chung" },
      ],
      getRows: () => DATA.audits,
    },
  };

  function colLetter(idx) {
    let n = idx + 1;
    let s = "";
    while (n > 0) {
      const rem = (n - 1) % 26;
      s = String.fromCharCode(65 + rem) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function parseContextMatchers(contextCode) {
    if (!contextCode) return [];
    const tokens = String(contextCode)
      .split(/[;,]/)
      .map((t) => t.trim())
      .filter(Boolean);

    return tokens.map((tok) => {
      const m = tok.match(/^(?:TL|MC)-(L[1-5])(?:\.\.(L[1-5]))?-([A-Z0-9_]+)(?:-(.+))?$/);
      let classes = null;
      let subject = null;
      if (m) {
        const cStart = Number(m[1].slice(1));
        const cEnd = m[2] ? Number(m[2].slice(1)) : cStart;
        classes = new Set();
        for (let i = cStart; i <= cEnd; i++) classes.add(`L${i}`);
        subject = m[3];
      }
      return { raw: tok, classes, subject };
    });
  }

  function rowMatchesJumpContext(sheetKey, row, matchers) {
    if (!matchers.length) return false;
    const rowCode = row.Ma_Dong || row.Ma_Mach || row.Ma_Dong_Kiem_Tra || row.Ma_Tai_Lieu || "";
    const rowClass = row.Ma_Lop || "";
    const rowSubj = row.Ma_Mon || "";

    return matchers.some((m) => {
      if (rowCode && rowCode === m.raw) return true;
      if (m.subject && rowSubj === m.subject) {
        if (!m.classes || !rowClass) return true;
        return m.classes.has(rowClass);
      }
      return false;
    });
  }

  function renderExcelTag(val) {
    const v = String(val || "");
    if (v === "Bắt buộc") return `<span class="tag tag-bb">${escapeHtml(v)}</span>`;
    if (v === "Tự chọn") return `<span class="tag tag-tc">${escapeHtml(v)}</span>`;
    if (v === "Đã kiểm chứng" || v === "Đúng") return `<span class="tag tag-ok">${escapeHtml(v)}</span>`;
    if (v === "Sai") return `<span class="tag tag-err">${escapeHtml(v)}</span>`;
    if (v === "Thiếu") return `<span class="tag tag-warn">${escapeHtml(v)}</span>`;
    if (v === "Chưa mẫu") return `<span class="tag tag-pending">${escapeHtml(v)}</span>`;
    return escapeHtml(v);
  }

  function renderExcelSideSummary(sheetKey) {
    const extras = DATA.excelExtras;
    if (!extras) {
      el.excelSideSummary.innerHTML = "";
      return;
    }

    if (sheetKey === "02_ThoiLuong_MonHoc" && Array.isArray(extras.sheet2Summary) && extras.sheet2Summary.length) {
      const showF = state.excelShowFormulas;
      const rowsHtml = extras.sheet2Summary
        .map(
          (r) => `
          <tr>
            <td><strong>${escapeHtml(r.label)}</strong></td>
            <td class="num ${showF ? "formula-cell" : ""}">${showF ? escapeHtml(r.bbNamFormula) : fmtInt(r.bbNam)}</td>
            <td class="num ${showF ? "formula-cell" : ""}">${showF ? escapeHtml(r.bbTuanFormula) : fmtDec(r.bbTuan, 1)}</td>
            <td class="num ${showF ? "formula-cell" : ""}">${showF ? escapeHtml(r.tcNamFormula) : fmtInt(r.tcNam)}</td>
            <td class="num ${showF ? "formula-cell" : ""}"><strong>${showF ? escapeHtml(r.tongFormula) : fmtInt(r.tong)}</strong></td>
          </tr>
        `
        )
        .join("");

      el.excelSideSummary.innerHTML = `
        <details class="excel-side-card" open>
          <summary>
            <span>Bảng đối soát nhanh SUMIFS (N1:R8 trong Excel)</span>
            <span class="excel-side-sub">Tách biệt bảng dữ liệu chính A:L để chống cộng đúp</span>
          </summary>
          <div class="excel-side-body table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Mã lớp (N)</th>
                  <th class="num">Bắt buộc tiết/năm (O)</th>
                  <th class="num">Bắt buộc tiết/tuần (P)</th>
                  <th class="num">Tự chọn tiết/năm (Q)</th>
                  <th class="num">Tổng cộng tiết/năm (R)</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </details>
      `;
      return;
    }

    if (sheetKey === "05_KiemChung_AI" && Array.isArray(extras.sheet5Reminders) && extras.sheet5Reminders.length) {
      const rowsHtml = extras.sheet5Reminders
        .map(
          (r) => `
          <tr>
            <td class="num">${escapeHtml(r.STT)}</td>
            <td><strong>${escapeHtml(r.Diem_Nong)}</strong></td>
            <td>${linkifySheetRefs(escapeHtml(r.Quy_Dinh_Chuan))}</td>
          </tr>
        `
        )
        .join("");

      el.excelSideSummary.innerHTML = `
        <details class="excel-side-card">
          <summary>
            <span>Nhắc nhở: 6 lỗi AI hay mắc cần soi kỹ (K1:M8 trong Excel)</span>
            <span class="excel-side-sub">Bấm để mở rộng / thu gọn</span>
          </summary>
          <div class="excel-side-body table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th class="num">STT (K)</th>
                  <th>Điểm nóng cần kiểm tra (L)</th>
                  <th>Quy định chuẩn trong TT 32/2018 (M)</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </details>
      `;
      return;
    }

    el.excelSideSummary.innerHTML = "";
  }

  function renderExcelSheet() {
    const sheetKey = state.excelSheet;
    const def = EXCEL_SHEET_DEFS[sheetKey];
    if (!def) return;

    el.excelSheetTabs.forEach((btn) => {
      const isAct = btn.dataset.sheet === sheetKey;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
    });

    const isSheet2 = sheetKey === "02_ThoiLuong_MonHoc";
    el.btnToggleFormula.classList.toggle("hidden", !isSheet2);
    el.btnToggleFormula.setAttribute("aria-pressed", state.excelShowFormulas ? "true" : "false");
    el.btnToggleFormula.textContent = state.excelShowFormulas ? "Đang xem: Công thức" : "Giá trị / Công thức";

    el.btnExcelBack.classList.toggle("hidden", !state.returnFromExcel);

    renderExcelSideSummary(sheetKey);

    const rawRows = def.getRows() || [];
    const q = normalizeText(state.excelSearch.trim());
    const indexedRows = rawRows.map((r, i) => ({ row: r, excelRowNum: i + 2 }));
    const filtered = !q
      ? indexedRows
      : indexedRows.filter(({ row }) => normalizeText(Object.values(row).join(" ")).includes(q));

    const letterCols = def.cols.map((c, idx) => `<th class="${c.type === "num" || c.type === "formula" ? "num" : ""}">${colLetter(idx)}</th>`).join("");
    const nameCols = def.cols.map((c) => `<th class="${c.type === "num" || c.type === "formula" ? "num" : ""}">${escapeHtml(c.label)}</th>`).join("");

    el.excelThead.innerHTML = `
      <tr class="excel-col-letters">
        <th class="excel-row-num">1</th>
        ${letterCols}
      </tr>
      <tr class="excel-col-names">
        <th class="excel-row-num">#</th>
        ${nameCols}
      </tr>
    `;

    const matchers = parseContextMatchers(state.excelJumpContext);
    let highlightCount = 0;

    if (!filtered.length) {
      el.excelTbody.innerHTML = `<tr><td colspan="${def.cols.length + 1}" class="empty-state">Không tìm thấy dòng nào khớp từ khóa trong ${escapeHtml(sheetKey)}.</td></tr>`;
    } else {
      el.excelTbody.innerHTML = filtered
        .map(({ row, excelRowNum }) => {
          const isMatch = rowMatchesJumpContext(sheetKey, row, matchers);
          if (isMatch) highlightCount += 1;
          const cells = def.cols
            .map((c) => {
              const val = row[c.key];
              if (c.type === "formula") {
                if (state.excelShowFormulas) {
                  return `<td class="num formula-cell">${escapeHtml(row[c.formulaKey] || `=H${excelRowNum}/35`)}</td>`;
                }
                return `<td class="num">${fmtDec(val, 1)}</td>`;
              }
              if (c.type === "num") {
                return `<td class="num">${typeof val === "number" ? fmtInt(val) : escapeHtml(val)}</td>`;
              }
              if (c.type === "code") {
                return `<td><code>${escapeHtml(val)}</code></td>`;
              }
              if (c.type === "bold") {
                return `<td><strong>${linkifySheetRefs(escapeHtml(val), row.Ma_Dong_Kiem_Tra || "")}</strong></td>`;
              }
              if (c.type === "tag") {
                return `<td>${renderExcelTag(val)}</td>`;
              }
              if (c.type === "sheet") {
                return `<td><code>${linkifySheetRefs(escapeHtml(val), row.Ma_Dong_Kiem_Tra || "")}</code></td>`;
              }
              if (c.type === "url") {
                const domain = getDomainLabel(val);
                return `<td><a class="source-link" href="${escapeHtml(val)}" target="_blank" rel="noopener" title="${escapeHtml(val)}">${escapeHtml(domain)} ${EXT_SVG}</a></td>`;
              }
              return `<td>${linkifySheetRefs(escapeHtml(val), row.Ma_Dong_Kiem_Tra || "")}</td>`;
            })
            .join("");

          return `<tr class="${isMatch ? "excel-row-highlight" : ""}">
            <td class="excel-row-num">${excelRowNum}</td>
            ${cells}
          </tr>`;
        })
        .join("");
    }

    if (state.excelJumpContext && highlightCount > 0) {
      el.excelJumpBanner.classList.remove("hidden");
      el.excelJumpText.innerHTML = `Đang đánh dấu <strong>${highlightCount} dòng</strong> liên quan tới <code>${escapeHtml(state.excelJumpContext)}</code> trong <code>${escapeHtml(sheetKey)}</code>.`;
    } else {
      el.excelJumpBanner.classList.add("hidden");
      el.excelJumpText.innerHTML = "";
    }

    // Update sheet counts
    const sc1 = document.getElementById("sheetCount01");
    const sc2 = document.getElementById("sheetCount02");
    const sc3 = document.getElementById("sheetCount03");
    const sc4 = document.getElementById("sheetCount04");
    const sc5 = document.getElementById("sheetCount05");
    if (sc1) sc1.textContent = DATA.sources.length;
    if (sc2) sc2.textContent = DATA.timetable.length;
    if (sc3) sc3.textContent = DATA.strands.length;
    if (sc4) sc4.textContent = DATA.prompts.length;
    if (sc5) sc5.textContent = DATA.audits.length;
  }

  function switchTab(target) {
    state.activeTab = target;
    el.tabBtns.forEach((b) => {
      const isAct = b.dataset.tab === target;
      b.classList.toggle("active", isAct);
      b.setAttribute("aria-selected", isAct ? "true" : "false");
    });
    el.tabPanels.forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${target}`);
    });
    syncIndicator(el.navTabs, el.navIndicator, ".tab-btn.active", true);
    if (target === "dashboard") {
      requestAnimationFrame(() => {
        syncIndicator(el.classPillsWrap, el.segIndicator, ".seg-btn.active", false);
      });
    } else if (target === "excel") {
      renderExcelSheet();
    }
  }

  function jumpToExcelSheet(sheetKey, contextCode = "") {
    if (!EXCEL_SHEET_DEFS[sheetKey]) return;
    if (state.activeTab !== "excel") {
      state.returnFromExcel = { tab: state.activeTab, scrollY: window.scrollY };
    }
    closeInfoPopover(true);
    closeDrawer();
    state.excelSheet = sheetKey;
    state.excelSearch = "";
    if (el.excelSearch) el.excelSearch.value = "";
    state.excelJumpContext = contextCode || "";
    switchTab("excel");

    requestAnimationFrame(() => {
      const firstMatch = el.excelTbody.querySelector("tr.excel-row-highlight");
      if (firstMatch && el.excelGridWrap) {
        const thead = el.excelGridWrap.querySelector("thead");
        const headerH = thead ? thead.offsetHeight : 64;
        const targetTop = Math.max(0, firstMatch.offsetTop - headerH - 12);
        el.excelGridWrap.scrollTo({
          top: targetTop,
          behavior: reduceMotion ? "auto" : "smooth",
        });
      } else if (el.excelGridWrap) {
        el.excelGridWrap.scrollTop = 0;
      }
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  function exportActiveExcelSheetCsv() {
    const sheetKey = state.excelSheet;
    const def = EXCEL_SHEET_DEFS[sheetKey];
    if (!def) return;
    const rows = def.getRows() || [];
    const csvEscape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const headers = def.cols.map((c) => c.label);
    const lines = [headers.map(csvEscape).join(",")];
    rows.forEach((r) => {
      lines.push(def.cols.map((c) => csvEscape(r[c.key])).join(","));
    });
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${sheetKey}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function downloadOriginalXlsx() {
    const fileName = "De01_DuLieuChuanHoa_GDPT2018_TieuHoc.xlsx";
    if (window.GDPT2018_XLSX_B64) {
      const binStr = atob(window.GDPT2018_XLSX_B64);
      const bytes = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i++) {
        bytes[i] = binStr.charCodeAt(i);
      }
      const blob = new Blob([bytes], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else {
      const a = document.createElement("a");
      a.href = `./assets/${fileName}`;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  }

  // ========================================================================
  // Export Filtered CSV (UTF-8 BOM)
  // ========================================================================
  function exportFilteredCsv() {
    const { rows } = getFilteredData();
    const headers = [
      "Ma_Dong",
      "Ma_Lop",
      "Lop",
      "Ma_Mon",
      "Ten_Mon_Hoc",
      "Nhom_Mon",
      "Tinh_Chat",
      "So_Tiet_Nam",
      "So_Tiet_Tuan",
      "So_Mach_Noi_Dung",
      "Ma_Tai_Lieu",
      "Trang_Muc_Nguon",
      "Kiem_Chung",
    ];
    const csvEscape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [headers.join(",")];
    rows.forEach((r) => {
      const stCount = (strandsByKey[`${r.Ma_Lop}|${r.Ma_Mon}`] || []).length;
      lines.push(
        [
          r.Ma_Dong,
          r.Ma_Lop,
          r.Lop,
          r.Ma_Mon,
          r.Ten_Mon_Hoc,
          r.Nhom_Mon,
          r.Tinh_Chat,
          r.So_Tiet_Nam,
          r.So_Tiet_Tuan,
          stCount,
          r.Ma_Tai_Lieu,
          r.Trang_Muc_Nguon,
          r.Kiem_Chung,
        ]
          .map(csvEscape)
          .join(",")
      );
    });
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `De01_Loc_${state.selectedClass}_${state.selectedType === "ALL" ? "TatCa" : state.selectedType}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // ========================================================================
  // State Sync & Master Render
  // ========================================================================
  function syncFilterControls(animateSeg = true) {
    el.classPills.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.class === state.selectedClass);
    });
    syncIndicator(el.classPillsWrap, el.segIndicator, ".seg-btn.active", animateSeg);

    typeDd.setValue(state.selectedType);
    groupDd.setValue(state.selectedGroup);
    populateSubjectOptions();

    el.filterKeyword.value = state.keyword;
    const hasKw = Boolean(state.keyword);
    el.btnClearKeyword.classList.toggle("hidden", !hasKw);
    el.searchKbd.classList.toggle("hidden", hasKw);
  }

  function setClassFilter(cls) {
    state.selectedClass = cls;
    syncFilterControls(true);
    renderAll();
  }

  function setSubjectFilter(mon) {
    state.selectedSubject = mon;
    if (mon !== "ALL" && subjectInfoMap[mon]) {
      const grp = subjectInfoMap[mon].Nhom_Mon;
      if (state.selectedGroup !== "ALL" && state.selectedGroup !== grp) {
        state.selectedGroup = "ALL";
      }
    }
    syncFilterControls(true);
    renderAll();
  }

  function resetFilters() {
    state.selectedClass = "ALL";
    state.selectedType = "ALL";
    state.selectedGroup = "ALL";
    state.selectedSubject = "ALL";
    state.keyword = "";
    syncFilterControls(true);
    renderAll();
  }

  function renderAll() {
    const { rows, strands, rowsAllClasses, activeKeys } = getFilteredData();
    renderActiveChips(rows);
    renderKPIs(rows, strands);
    renderStackedBar(rowsAllClasses);
    renderDonut(rows);
    renderHeatmap(activeKeys);
    renderHorizontalBar(rows, strands);
    renderTraceabilityTable(rows);
  }

  // ========================================================================
  // Event Bindings & Keyboard Shortcuts
  // ========================================================================
  el.tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.tab);
    });
  });

  document.addEventListener("click", (evt) => {
    const link = evt.target.closest(".sheet-link[data-jump-sheet]");
    if (link) {
      evt.stopPropagation();
      jumpToExcelSheet(link.dataset.jumpSheet, link.dataset.jumpContext || "");
    }
  });

  el.excelSheetTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.excelSheet = btn.dataset.sheet;
      state.excelJumpContext = "";
      renderExcelSheet();
    });
  });

  if (el.excelSearch) {
    el.excelSearch.addEventListener("input", () => {
      state.excelSearch = el.excelSearch.value;
      renderExcelSheet();
    });
  }

  if (el.btnToggleFormula) {
    el.btnToggleFormula.addEventListener("click", () => {
      state.excelShowFormulas = !state.excelShowFormulas;
      renderExcelSheet();
    });
  }

  if (el.btnClearExcelJump) {
    el.btnClearExcelJump.addEventListener("click", () => {
      state.excelJumpContext = "";
      renderExcelSheet();
    });
  }

  if (el.btnExcelBack) {
    el.btnExcelBack.addEventListener("click", () => {
      const ret = state.returnFromExcel;
      state.returnFromExcel = null;
      if (ret && ret.tab) {
        switchTab(ret.tab);
        requestAnimationFrame(() => {
          window.scrollTo({ top: ret.scrollY || 0, behavior: reduceMotion ? "auto" : "smooth" });
        });
      }
    });
  }

  if (el.btnExportSheetCsv) {
    el.btnExportSheetCsv.addEventListener("click", exportActiveExcelSheetCsv);
  }

  if (el.btnDownloadXlsx) {
    el.btnDownloadXlsx.addEventListener("click", downloadOriginalXlsx);
  }

  el.classPills.forEach((btn) => {
    btn.addEventListener("click", () => setClassFilter(btn.dataset.class));
  });

  el.filterKeyword.addEventListener("input", () => {
    state.keyword = el.filterKeyword.value;
    const hasKw = Boolean(state.keyword);
    el.btnClearKeyword.classList.toggle("hidden", !hasKw);
    el.searchKbd.classList.toggle("hidden", hasKw);
    renderAll();
  });

  el.btnClearKeyword.addEventListener("click", () => {
    state.keyword = "";
    syncFilterControls(false);
    renderAll();
    el.filterKeyword.focus();
  });

  el.chart4Toggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.chart4Mode = btn.dataset.mode;
      el.chart4Toggles.forEach((b) => b.classList.toggle("active", b === btn));
      const { rows, strands } = getFilteredData();
      renderHorizontalBar(rows, strands);
    });
  });

  el.btnToggleAllStrands.addEventListener("click", () => {
    state.allExpanded = !state.allExpanded;
    el.btnToggleAllStrands.textContent = state.allExpanded ? "Thu gọn mạch nội dung" : "Mở rộng mạch nội dung";
    if (!state.allExpanded) state.expandedRows.clear();
    renderTraceabilityTable(getFilteredData().rows);
  });

  el.btnExportCsv.addEventListener("click", exportFilteredCsv);
  el.sourceSearch.addEventListener("input", () => renderSourcesTable(el.sourceSearch.value));

  el.btnCloseDrawer.addEventListener("click", closeDrawer);
  el.detailDrawer.addEventListener("click", (e) => {
    if (e.target === el.detailDrawer) closeDrawer();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeAllDropdowns(null);
      closeInfoPopover(true);
      return;
    }

    const activeTag = document.activeElement && document.activeElement.tagName;
    const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT";
    if (isTyping) return;

    if (e.key === "/") {
      e.preventDefault();
      if (state.activeTab !== "dashboard") {
        el.tabBtns[0].click();
      }
      el.filterKeyword.focus();
    } else if (e.key >= "0" && e.key <= "5") {
      if (state.activeTab === "dashboard") {
        setClassFilter(e.key === "0" ? "ALL" : `L${e.key}`);
      }
    } else if (e.key === "d" || e.key === "D") {
      applyTheme(getTheme() === "dark" ? "light" : "dark", true);
    }
  });

  // Boot
  applyTheme(getTheme(), false);
  populateSubjectOptions();
  syncFilterControls(false);
  renderAll();
  renderSourcesTable();
  renderTransparencyTab();
  renderExcelSheet();

  // Linkify static headings/labels mentioning Sheet 01..05 (e.g. Tab 3 titles)
  document.querySelectorAll("#tab-transparency .panel-title, #tab-transparency .kpi-label, #tab-sources .panel-title").forEach((node) => {
    node.innerHTML = linkifySheetRefs(node.innerHTML);
  });

  requestAnimationFrame(() => {
    syncIndicator(el.navTabs, el.navIndicator, ".tab-btn.active", false);
    syncIndicator(el.classPillsWrap, el.segIndicator, ".seg-btn.active", false);
  });
})();
