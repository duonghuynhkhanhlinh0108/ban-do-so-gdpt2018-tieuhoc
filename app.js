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

  const GROUP_STYLE_CLASS = {
    "Ngôn ngữ": "grp-lang",
    "Toán - KHTN - Công nghệ": "grp-stem",
    "KHXH - Đạo đức": "grp-soc",
    "Nghệ thuật - GDTC - HĐTN": "grp-art",
  };

  const SUBJECT_ICONS = {
    TV: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" /></svg>',
    TOAN: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2" /></svg>',
    NN1: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18" /></svg>',
    TDTTS: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>',
    DAO_DUC: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.35-9-9.5C1.5 7.5 4.5 4 8.2 4A5 5 0 0 1 12 6a5 5 0 0 1 3.8-2C19.5 4 22.5 7.5 21 11.5 19 16.65 12 21 12 21z" /></svg>',
    TNXH: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></svg>',
    LSDL: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" /><path d="M9 3v15M15 6v15" /></svg>',
    KHOA_HOC: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" /><path d="M7.5 14h9" /></svg>',
    TIN_CN: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>',
    GDTC: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 4v4l3 2 3-2M7 14l4-3 3 3-2 6M4 17l3-3" /><circle cx="13" cy="3" r="1.5" /></svg>',
    NGHE_THUAT: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>',
    HDTN: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>',
  };

  function getGroupClass(nhom) {
    return GROUP_STYLE_CLASS[nhom] || "grp-stem";
  }

  function renderSubjectBadge(maMon, nhom) {
    const svg = SUBJECT_ICONS[maMon] || SUBJECT_ICONS.TV;
    const cls = getGroupClass(nhom);
    return `<span class="subj-icon-badge ${cls}">${svg}</span>`;
  }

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
    traceView: "cards", // 'cards' | 'table'
    exploreMode: "journey", // 'journey' | 'flow' | 'compare' | 'schedule' | 'planner'
    journeyClass: "L1",
    flowStream: "split",
    compareA: "L1",
    compareB: "L4",
    scheduleClass: "L1",
    plannerClass: "L3",
    plannerSubject: "TOAN",
    plannerAlloc: {},
    qaOpen: false,
    autoTourPending: false,
    tourIndex: -1,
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

    btnStartTour: document.getElementById("btnStartTour"),
    btnAuthorCard: document.getElementById("btnAuthorCard"),
    topbarAuthorAvatar: document.getElementById("topbarAuthorAvatar"),

    heroBody: document.getElementById("heroBody"),
    heroCollapsedBar: document.getElementById("heroCollapsedBar"),
    btnToggleHero: document.getElementById("btnToggleHero"),
    btnExpandHero: document.getElementById("btnExpandHero"),
    btnHeroAuthor: document.getElementById("btnHeroAuthor"),
    btnHeroTour: document.getElementById("btnHeroTour"),
    btnCertHero: document.getElementById("btnCertHero"),

    explorePanel: document.getElementById("explorePanel"),
    exploreTabBtns: document.querySelectorAll("#exploreTabs .toggle-btn"),
    exploreJourney: document.getElementById("exploreJourney"),
    exploreFlow: document.getElementById("exploreFlow"),
    exploreCompare: document.getElementById("exploreCompare"),
    exploreSchedule: document.getElementById("exploreSchedule"),
    explorePlanner: document.getElementById("explorePlanner"),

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
    chart4Toggles: document.querySelectorAll('[aria-label="Chế độ biểu đồ xếp hạng"] .toggle-btn'),

    traceabilityPanel: document.getElementById("traceabilityPanel"),
    traceViewBtns: document.querySelectorAll("#traceViewToggle .toggle-btn"),
    traceabilityCardsWrap: document.getElementById("traceabilityCardsWrap"),
    traceabilityTableWrap: document.getElementById("traceabilityTableWrap"),
    tableSummary: document.getElementById("tableSummary"),
    traceabilityBody: document.getElementById("traceabilityBody"),
    btnToggleAllStrands: document.getElementById("btnToggleAllStrands"),
    btnExportCsv: document.getElementById("btnExportCsv"),

    authorModal: document.getElementById("authorModal"),
    btnCloseAuthorModal: document.getElementById("btnCloseAuthorModal"),
    idCardScene: document.getElementById("idCardScene"),
    idCardTilt: document.getElementById("idCardTilt"),
    idCardFlipper: document.getElementById("idCardFlipper"),
    idCardGlare: document.getElementById("idCardGlare"),
    btnFlipToBack: document.getElementById("btnFlipToBack"),
    btnFlipToFront: document.getElementById("btnFlipToFront"),
    btnCertCard: document.getElementById("btnCertCard"),
    btnAuthorGoTransparency: document.getElementById("btnAuthorGoTransparency"),
    btnAuthorGoExcel: document.getElementById("btnAuthorGoExcel"),

    tourOverlay: document.getElementById("tourOverlay"),
    tourSpotlight: document.getElementById("tourSpotlight"),
    tourPopover: document.getElementById("tourPopover"),
    tourStepBadge: document.getElementById("tourStepBadge"),
    tourTitle: document.getElementById("tourTitle"),
    tourBody: document.getElementById("tourBody"),
    btnTourPrev: document.getElementById("btnTourPrev"),
    btnTourNext: document.getElementById("btnTourNext"),
    btnTourClose: document.getElementById("btnTourClose"),
    toastContainer: document.getElementById("toastContainer"),

    btnQaLauncher: document.getElementById("btnQaLauncher"),
    qaPanel: document.getElementById("qaPanel"),
    btnQaClear: document.getElementById("btnQaClear"),
    btnCloseQa: document.getElementById("btnCloseQa"),
    qaSuggestions: document.getElementById("qaSuggestions"),
    qaMessages: document.getElementById("qaMessages"),
    qaForm: document.getElementById("qaForm"),
    qaInput: document.getElementById("qaInput"),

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
  // Drill-Down Traceability Table & Subject Color Cards
  // ========================================================================
  function renderTraceabilityTable(rows) {
    el.tableSummary.textContent = `${rows.length} dòng`;
    const isCardView = state.traceView === "cards";

    if (el.traceabilityCardsWrap) el.traceabilityCardsWrap.classList.toggle("hidden", !isCardView);
    if (el.traceabilityTableWrap) el.traceabilityTableWrap.classList.toggle("hidden", isCardView);
    if (el.btnToggleAllStrands) el.btnToggleAllStrands.classList.toggle("hidden", isCardView);
    if (el.traceViewBtns) {
      el.traceViewBtns.forEach((b) => b.classList.toggle("active", b.dataset.traceView === state.traceView));
    }

    if (!rows.length) {
      if (el.traceabilityCardsWrap) {
        el.traceabilityCardsWrap.innerHTML =
          '<div class="empty-state" style="grid-column:1/-1;">Không tìm thấy môn học nào phù hợp với bộ lọc hiện tại.</div>';
      }
      el.traceabilityBody.innerHTML =
        '<tr><td colspan="10" class="empty-state">Không tìm thấy dòng dữ liệu nào phù hợp với bộ lọc hiện tại.</td></tr>';
      return;
    }

    const kw = normalizeText(state.keyword.trim());
    const classTotals = {};
    DATA.timetable.forEach((t) => {
      if (t.Tinh_Chat === "Bắt buộc") {
        classTotals[t.Ma_Lop] = (classTotals[t.Ma_Lop] || 0) + Number(t.So_Tiet_Nam || 0);
      }
    });

    if (el.traceabilityCardsWrap) {
      el.traceabilityCardsWrap.innerHTML = rows
        .map((r) => {
          const key = `${r.Ma_Lop}|${r.Ma_Mon}`;
          const rowStrands = strandsByKey[key] || [];
          const grpCls = getGroupClass(r.Nhom_Mon);
          const colorVar = SUBJECT_COLOR_VARS[r.Ma_Mon] || "var(--accent-fill)";
          const typeTag = r.Tinh_Chat === "Bắt buộc" ? "tag-bb" : "tag-tc";
          const kcTag = r.Kiem_Chung === "Đã kiểm chứng" ? "tag-ok" : "tag-pending";
          const denom = classTotals[r.Ma_Lop] || 1050;
          const pct = Math.min(100, Math.max(4, Math.round((Number(r.So_Tiet_Nam || 0) / denom) * 100)));

          return `
            <article class="subject-card" style="--card-accent:${colorVar};">
              <div class="subject-card-head">
                <div class="subject-card-title-row">
                  ${renderSubjectBadge(r.Ma_Mon, r.Nhom_Mon)}
                  <div>
                    <h3 class="subject-card-name">${escapeHtml(r.Ten_Mon_Hoc)}</h3>
                    <div class="subject-card-sub">${escapeHtml(r.Lop)} · <code>${escapeHtml(r.Ma_Mon)}</code></div>
                  </div>
                </div>
                <span class="tag ${typeTag}">${escapeHtml(r.Tinh_Chat)}</span>
              </div>

              <div class="subject-card-metrics">
                <div class="subject-card-periods">${fmtDec(r.So_Tiet_Tuan, 1)} <small>tiết/tuần</small></div>
                <div class="subject-card-yearly"><strong>${fmtInt(r.So_Tiet_Nam)}</strong> tiết/năm (${pct}%)</div>
              </div>

              <div class="card-share-bar" aria-hidden="true">
                <div class="card-share-fill" style="width:${pct}%;background:${colorVar};"></div>
              </div>

              <div class="subject-card-foot">
                <span class="group-pill ${grpCls}">${escapeHtml(r.Nhom_Mon)}</span>
                <span class="tag ${kcTag}">${escapeHtml(r.Kiem_Chung)}</span>
                <button type="button" class="row-chip-btn row-chip-ghost" data-card-drawer="${escapeHtml(key)}">
                  ${rowStrands.length} mạch · Chi tiết
                </button>
              </div>
            </article>
          `;
        })
        .join("");

      el.traceabilityCardsWrap.querySelectorAll("[data-card-drawer]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.cardDrawer;
          const [cls, mon] = key.split("|");
          const rec = DATA.timetable.find((r) => r.Ma_Lop === cls && r.Ma_Mon === mon);
          if (rec) openDrawer(rec, strandsByKey[key] || []);
        });
      });
    }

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
        const grpCls = getGroupClass(r.Nhom_Mon);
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
            <td>
              <span class="table-subj-cell">
                ${renderSubjectBadge(r.Ma_Mon, r.Nhom_Mon)}
                <strong>${escapeHtml(r.Ten_Mon_Hoc)}</strong>
              </span>
            </td>
            <td><span class="group-pill ${grpCls}">${escapeHtml(r.Nhom_Mon)}</span></td>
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
    showToast("Đã tải tệp Excel gốc", `${fileName} (43,598 bytes, 5 sheet chuẩn hóa).`);
    launchConfetti(el.btnDownloadXlsx);
  }

  // ========================================================================
  // Toast Notifications & Subtle Celebration Confetti
  // ========================================================================
  function showToast(title, message) {
    if (!el.toastContainer) return;
    const item = document.createElement("div");
    item.className = "toast-item";
    item.innerHTML = `<strong>${escapeHtml(title)}</strong><span>${escapeHtml(message)}</span>`;
    el.toastContainer.appendChild(item);
    setTimeout(() => {
      item.style.opacity = "0";
      item.style.transform = "translateY(8px)";
      item.style.transition = "opacity 0.2s ease, transform 0.2s ease";
      setTimeout(() => item.remove(), 220);
    }, 3600);
  }

  function launchConfetti(anchorEl) {
    if (reduceMotion) return;
    const rect = anchorEl ? anchorEl.getBoundingClientRect() : null;
    const ox = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const oy = rect ? rect.top + rect.height / 2 : 120;
    const colors = ["#0f766e", "#2570ab", "#d46036", "#e09f24", "#4fd1c5"];
    for (let i = 0; i < 18; i++) {
      const p = document.createElement("span");
      p.className = "confetti-piece";
      const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.3;
      const dist = 46 + Math.random() * 76;
      const dx = Math.round(Math.cos(angle) * dist);
      const dy = Math.round(Math.sin(angle) * dist + 28);
      p.style.left = `${ox}px`;
      p.style.top = `${oy}px`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--dx", `${dx}px`);
      p.style.setProperty("--dy", `${dy}px`);
      p.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 420)}deg`);
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 1050);
    }
  }

  // ========================================================================
  // Collapsible Hero Banner
  // ========================================================================
  function applyHeroCollapsed(collapsed) {
    if (!el.heroBody || !el.heroCollapsedBar) return;
    el.heroBody.classList.toggle("hidden", collapsed);
    el.heroCollapsedBar.classList.toggle("hidden", !collapsed);
    if (el.btnToggleHero) el.btnToggleHero.setAttribute("aria-expanded", collapsed ? "false" : "true");
    if (el.btnExpandHero) el.btnExpandHero.setAttribute("aria-expanded", collapsed ? "false" : "true");
    try {
      localStorage.setItem("gdpt2018-hero-collapsed", collapsed ? "1" : "0");
    } catch (e) {}
  }

  // ========================================================================
  // 3D Flippable Student & Supervisor ID Card Modal
  // ========================================================================
  function openAuthorModal(fromBoot = false) {
    if (!el.authorModal) return;
    hideTooltip();
    closeInfoPopover(true);
    closeDrawer();
    if (fromBoot === true) state.autoTourPending = true;
    if (el.idCardFlipper) el.idCardFlipper.classList.remove("is-flipped");
    if (el.idCardTilt) el.idCardTilt.style.transform = "";
    el.authorModal.classList.remove("hidden");
    if (hasGsap && !reduceMotion) {
      window.gsap.fromTo(el.authorModal, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: "power2.out" });
      window.gsap.fromTo(el.idCardScene, { scale: 0.94, y: 12 }, { scale: 1, y: 0, duration: 0.28, ease: "back.out(1.4)" });
    }
    if (el.btnCloseAuthorModal) el.btnCloseAuthorModal.focus();
  }

  function closeAuthorModal(skipAutoTour = false) {
    if (!el.authorModal || el.authorModal.classList.contains("hidden")) return;
    const shouldStartTour = state.autoTourPending && skipAutoTour !== true;
    state.autoTourPending = false;
    if (el.idCardTilt) el.idCardTilt.style.transform = "";
    el.authorModal.classList.add("hidden");
    if (shouldStartTour) {
      setTimeout(() => startTour(), 220);
      return;
    }
    if (el.btnAuthorCard) el.btnAuthorCard.focus();
  }

  // ========================================================================
  // Interactive Explore Panel (Journey / Compare / Sample Weekly Timetable)
  // ========================================================================
  function getGradeMetrics(cls) {
    const allRows = DATA.timetable.filter((r) => r.Ma_Lop === cls);
    const mandatoryRows = allRows.filter((r) => r.Tinh_Chat === "Bắt buộc");
    const electiveRows = allRows.filter((r) => r.Tinh_Chat !== "Bắt buộc");
    const mandatoryYear = mandatoryRows.reduce((s, r) => s + Number(r.So_Tiet_Nam || 0), 0);
    const mandatoryWeek = mandatoryRows.reduce((s, r) => s + Number(r.So_Tiet_Tuan || 0), 0);
    const strandTotal = allRows.reduce((s, r) => s + (strandsByKey[`${cls}|${r.Ma_Mon}`] || []).length, 0);
    return { cls, allRows, mandatoryRows, electiveRows, mandatoryYear, mandatoryWeek, strandTotal };
  }

  function renderJourneyView() {
    if (!el.exploreJourney) return;
    const stationAccents = {
      L1: "var(--subj-tv)",
      L2: "var(--subj-toan)",
      L3: "var(--subj-nn1)",
      L4: "var(--subj-lsdl)",
      L5: "var(--subj-hdtn)",
    };

    const metricsByCls = {};
    CLASSES.forEach((c) => {
      metricsByCls[c] = getGradeMetrics(c);
    });

    const tracksHtml = CLASSES.map((cls, idx) => {
      const m = metricsByCls[cls];
      const prev = idx > 0 ? metricsByCls[CLASSES[idx - 1]] : null;
      const diffWeek = prev ? m.mandatoryWeek - prev.mandatoryWeek : 0;
      const deltaText = idx === 0 ? "Khởi đầu" : diffWeek > 0 ? `+${fmtDec(diffWeek, 0)} tiết/tuần` : "Ổn định";
      return `
        <button
          type="button"
          class="journey-station ${state.journeyClass === cls ? "active" : ""}"
          data-journey-cls="${cls}"
          style="--station-accent:${stationAccents[cls]};"
        >
          <div class="journey-station-top">
            <span class="journey-grade-wrap"><span class="journey-dot" aria-hidden="true"></span><span class="journey-grade">${CLASS_LABELS[cls]}</span></span>
            <span class="journey-delta">${deltaText}</span>
          </div>
          <div class="journey-metrics">${fmtInt(m.mandatoryYear)} tiết</div>
          <div class="journey-sub">${fmtDec(m.mandatoryWeek, 0)} tiết/tuần · ${m.mandatoryRows.length} môn bắt buộc</div>
        </button>
      `;
    }).join("");

    const curIdx = CLASSES.indexOf(state.journeyClass);
    const cur = metricsByCls[state.journeyClass];
    const prev = curIdx > 0 ? metricsByCls[CLASSES[curIdx - 1]] : null;

    const badges = [];
    if (!prev) {
      badges.push('<span class="milestone-badge is-new">Giai đoạn nền tảng: Tiếng Việt chiếm 12 tiết/tuần</span>');
    } else {
      const prevMandatorySet = new Set(prev.mandatoryRows.map((r) => r.Ma_Mon));
      const curMandatorySet = new Set(cur.mandatoryRows.map((r) => r.Ma_Mon));
      cur.mandatoryRows.forEach((r) => {
        if (!prevMandatorySet.has(r.Ma_Mon)) {
          badges.push(`<span class="milestone-badge is-new">+ Bắt buộc mới: ${escapeHtml(r.Ten_Mon_Hoc)} (${fmtDec(r.So_Tiet_Tuan, 0)}t/tuần)</span>`);
        }
      });
      prev.mandatoryRows.forEach((r) => {
        if (!curMandatorySet.has(r.Ma_Mon)) {
          badges.push(`<span class="milestone-badge is-change">Chuyển tiếp từ ${escapeHtml(r.Ten_Mon_Hoc)}</span>`);
        }
      });
      cur.mandatoryRows.forEach((r) => {
        const old = prev.mandatoryRows.find((x) => x.Ma_Mon === r.Ma_Mon);
        if (old && old.So_Tiet_Tuan !== r.So_Tiet_Tuan) {
          const sign = r.So_Tiet_Tuan > old.So_Tiet_Tuan ? "+" : "";
          badges.push(`<span class="milestone-badge is-change">${escapeHtml(r.Ten_Mon_Hoc)}: ${old.So_Tiet_Tuan} → ${r.So_Tiet_Tuan}t/tuần (${sign}${r.So_Tiet_Tuan - old.So_Tiet_Tuan})</span>`);
        }
      });
      if (!badges.length) {
        badges.push('<span class="milestone-badge">Cấu trúc thời lượng ổn định toàn bộ môn học với lớp trước</span>');
      }
    }

    const chipsHtml = cur.allRows
      .map((r) => {
        const key = `${r.Ma_Lop}|${r.Ma_Mon}`;
        const stCount = (strandsByKey[key] || []).length;
        return `
          <button type="button" class="journey-subj-chip" data-explore-drawer="${escapeHtml(key)}">
            ${renderSubjectBadge(r.Ma_Mon, r.Nhom_Mon)}
            <span>${escapeHtml(r.Ten_Mon_Hoc)}</span>
            <small>${fmtDec(r.So_Tiet_Tuan, 0)}t · ${stCount} mạch</small>
          </button>
        `;
      })
      .join("");

    el.exploreJourney.innerHTML = `
      <div class="journey-track">${tracksHtml}</div>
      <div class="journey-detail">
        <div class="journey-detail-head">
          <h3 class="journey-detail-title">${CLASS_LABELS[cur.cls]} · ${fmtInt(cur.mandatoryYear)} tiết bắt buộc/năm (${fmtDec(cur.mandatoryWeek, 0)} tiết/tuần) · ${cur.strandTotal} mạch nội dung</h3>
          <button type="button" class="btn btn-outline hero-mini-btn" id="btnJourneyFilterClass">Lọc Dashboard theo ${CLASS_LABELS[cur.cls]}</button>
        </div>
        <div class="journey-milestones">${badges.join("")}</div>
        <div class="journey-subjects">${chipsHtml}</div>
      </div>
    `;

    el.exploreJourney.querySelectorAll("[data-journey-cls]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.journeyClass = btn.dataset.journeyCls;
        renderJourneyView();
      });
    });

    el.exploreJourney.querySelectorAll("[data-explore-drawer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [cls, mon] = btn.dataset.exploreDrawer.split("|");
        const rec = DATA.timetable.find((r) => r.Ma_Lop === cls && r.Ma_Mon === mon);
        if (rec) openDrawer(rec, strandsByKey[`${cls}|${mon}`] || []);
      });
    });

    const filterBtn = document.getElementById("btnJourneyFilterClass");
    if (filterBtn) {
      filterBtn.addEventListener("click", () => {
        setClassFilter(cur.cls);
        showToast("Đã lọc Dashboard", `Đang hiển thị số liệu riêng cho ${CLASS_LABELS[cur.cls]}.`);
      });
    }
  }

  function renderCompareView() {
    if (!el.exploreCompare) return;
    const mA = getGradeMetrics(state.compareA);
    const mB = getGradeMetrics(state.compareB);
    const diffYear = mB.mandatoryYear - mA.mandatoryYear;
    const diffWeek = mB.mandatoryWeek - mA.mandatoryWeek;
    const diffSubj = mB.mandatoryRows.length - mA.mandatoryRows.length;
    const diffStrand = mB.strandTotal - mA.strandTotal;
    const fmtDelta = (val, suffix = "") => `${val > 0 ? "+" : ""}${fmtInt(val)}${suffix}`;

    const optsHtml = (selected) =>
      CLASSES.map((c) => `<option value="${c}" ${c === selected ? "selected" : ""}>${CLASS_LABELS[c]}</option>`).join("");

    const mapA = {};
    const mapB = {};
    mA.allRows.forEach((r) => { mapA[r.Ma_Mon] = r; });
    mB.allRows.forEach((r) => { mapB[r.Ma_Mon] = r; });
    const allSubjects = SUBJECT_ORDER.filter((code) => mapA[code] || mapB[code]);
    const maxWeek = Math.max(12, ...allSubjects.map((c) => Math.max(mapA[c]?.So_Tiet_Tuan || 0, mapB[c]?.So_Tiet_Tuan || 0)));

    const rowsHtml = allSubjects
      .map((code) => {
        const a = mapA[code];
        const b = mapB[code];
        const ref = b || a;
        const wA = a ? Number(a.So_Tiet_Tuan) : 0;
        const wB = b ? Number(b.So_Tiet_Tuan) : 0;
        const pctA = Math.round((wA / maxWeek) * 100);
        const pctB = Math.round((wB / maxWeek) * 100);
        const dW = wB - wA;
        let diffCls = "tag-ok";
        let diffText = "Bằng nhau";
        const isHigherB = CLASSES.indexOf(state.compareB) > CLASSES.indexOf(state.compareA);
        if (!a && b) {
          diffCls = "tag-ok";
          diffText = isHigherB ? `Mới ở ${CLASS_LABELS[state.compareB]}` : `Chỉ ở ${CLASS_LABELS[state.compareB]}`;
        } else if (a && !b) {
          diffCls = "tag-tc";
          diffText = `Chỉ ở ${CLASS_LABELS[state.compareA]}`;
        } else if (dW !== 0) {
          diffCls = dW > 0 ? "tag-bb" : "tag-pending";
          diffText = `${dW > 0 ? "+" : ""}${fmtDec(dW, 0)} tiết/tuần`;
        }
        const colorVar = SUBJECT_COLOR_VARS[code] || "var(--accent-fill)";
        const targetRec = b || a;
        const drawerKey = `${targetRec.Ma_Lop}|${code}`;

        return `
          <button type="button" class="compare-diff-row" data-compare-drawer="${escapeHtml(drawerKey)}">
            <span class="compare-subj-title">
              ${renderSubjectBadge(code, ref.Nhom_Mon)}
              <span>${escapeHtml(ref.Ten_Mon_Hoc)}</span>
            </span>
            <div class="compare-bars">
              <div class="compare-bar-line">
                <strong>${state.compareA}</strong>
                <div class="compare-bar-track"><div class="compare-bar-fill" style="width:${pctA}%;background:${colorVar};"></div></div>
                <span>${a ? `${fmtDec(wA, 0)}t (${escapeHtml(a.Tinh_Chat === "Bắt buộc" ? "BB" : "TC")})` : "Không học"}</span>
              </div>
              <div class="compare-bar-line">
                <strong>${state.compareB}</strong>
                <div class="compare-bar-track"><div class="compare-bar-fill is-b" style="width:${pctB}%;background:${colorVar};"></div></div>
                <span>${b ? `${fmtDec(wB, 0)}t (${escapeHtml(b.Tinh_Chat === "Bắt buộc" ? "BB" : "TC")})` : "Không học"}</span>
              </div>
            </div>
            <span class="tag ${diffCls} compare-diff-badge">${escapeHtml(diffText)}</span>
          </button>
        `;
      })
      .join("");

    el.exploreCompare.innerHTML = `
      <div class="compare-controls">
        <div class="compare-pickers">
          <label class="compare-select-label">
            Khối gốc:
            <select id="compareSelectA" class="compare-select">${optsHtml(state.compareA)}</select>
          </label>
          <button type="button" class="btn btn-outline hero-mini-btn" id="btnSwapCompare" title="Đảo hai lớp">⇄ Đổi</button>
          <label class="compare-select-label">
            So với:
            <select id="compareSelectB" class="compare-select">${optsHtml(state.compareB)}</select>
          </label>
        </div>
        <span class="schedule-meta-text">Bấm từng dòng môn học để mở ngăn kéo mạch nội dung</span>
      </div>

      <div class="compare-summary-grid">
        <div class="compare-stat-card">
          <div class="compare-stat-label">Tổng tiết bắt buộc / năm</div>
          <div class="compare-stat-vals">${fmtInt(mA.mandatoryYear)} → ${fmtInt(mB.mandatoryYear)}</div>
          <div class="compare-stat-delta">${diffYear === 0 ? "Không đổi" : fmtDelta(diffYear, " tiết/năm")}</div>
        </div>
        <div class="compare-stat-card">
          <div class="compare-stat-label">Số tiết bắt buộc / tuần</div>
          <div class="compare-stat-vals">${fmtDec(mA.mandatoryWeek, 0)} → ${fmtDec(mB.mandatoryWeek, 0)}</div>
          <div class="compare-stat-delta">${diffWeek === 0 ? "Không đổi" : `${diffWeek > 0 ? "+" : ""}${fmtDec(diffWeek, 1)} tiết/tuần`}</div>
        </div>
        <div class="compare-stat-card">
          <div class="compare-stat-label">Môn học bắt buộc</div>
          <div class="compare-stat-vals">${mA.mandatoryRows.length} → ${mB.mandatoryRows.length}</div>
          <div class="compare-stat-delta">${diffSubj === 0 ? "Giữ nguyên" : fmtDelta(diffSubj, " môn")}</div>
        </div>
        <div class="compare-stat-card">
          <div class="compare-stat-label">Tổng mạch nội dung</div>
          <div class="compare-stat-vals">${mA.strandTotal} → ${mB.strandTotal}</div>
          <div class="compare-stat-delta">${diffStrand === 0 ? "Bằng nhau" : fmtDelta(diffStrand, " mạch")}</div>
        </div>
      </div>

      <div class="compare-diff-list">${rowsHtml}</div>
    `;

    const selA = document.getElementById("compareSelectA");
    const selB = document.getElementById("compareSelectB");
    const btnSwap = document.getElementById("btnSwapCompare");
    if (selA) selA.addEventListener("change", () => { state.compareA = selA.value; renderCompareView(); });
    if (selB) selB.addEventListener("change", () => { state.compareB = selB.value; renderCompareView(); });
    if (btnSwap) btnSwap.addEventListener("click", () => {
      const tmp = state.compareA;
      state.compareA = state.compareB;
      state.compareB = tmp;
      renderCompareView();
    });

    el.exploreCompare.querySelectorAll("[data-compare-drawer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [cls, mon] = btn.dataset.compareDrawer.split("|");
        const rec = DATA.timetable.find((r) => r.Ma_Lop === cls && r.Ma_Mon === mon);
        if (rec) openDrawer(rec, strandsByKey[`${cls}|${mon}`] || []);
      });
    });
  }

  function buildWeeklySchedule(cls) {
    const mandatory = DATA.timetable.filter((r) => r.Ma_Lop === cls && r.Tinh_Chat === "Bắt buộc");
    const byMon = {};
    const remaining = {};
    let totalTarget = 0;

    mandatory.forEach((r) => {
      byMon[r.Ma_Mon] = r;
      const cnt = Math.round(Number(r.So_Tiet_Tuan || 0));
      remaining[r.Ma_Mon] = cnt;
      totalTarget += cnt;
    });

    // 5 days x 6 slots (0..3: S1..S4 morning, 4: C1 afternoon, 5: C2 afternoon)
    const grid = Array.from({ length: 5 }, () => Array(6).fill(null));
    const slotCount = totalTarget <= 25 ? 5 : 6;
    const activeSlots = [];

    // Order candidate slots: morning (0..3), C1 (4), then C2 (5 on Mon, Wed, Fri if needed)
    for (let s = 0; s < 5; s++) {
      for (let d = 0; d < 5; d++) activeSlots.push([d, s]);
    }
    if (totalTarget > 25) {
      const extraDays = totalTarget >= 30 ? [0, 1, 2, 3, 4] : [0, 2, 4];
      extraDays.forEach((d) => activeSlots.push([d, 5]));
    }

    const place = (d, s, mon) => {
      if (grid[d][s] !== null || !(remaining[mon] > 0)) return false;
      grid[d][s] = byMon[mon];
      remaining[mon] -= 1;
      return true;
    };

    // Anchor HDTN (Flag ceremony Mon S1, Theme Wed C1, Class activity Fri)
    if (remaining.HDTN > 0) place(0, 0, "HDTN");
    if (remaining.HDTN > 0) place(2, 4, "HDTN");
    if (remaining.HDTN > 0) place(4, slotCount >= 6 ? 5 : 4, "HDTN");

    // Round-robin distribution for remaining subjects so each subject spreads nicely across Mon-Fri
    const pool = [];
    const fillOrder = ["TV", "TOAN", "NN1", "TNXH", "LSDL", "KHOA_HOC", "TIN_CN", "DAO_DUC", "NGHE_THUAT", "GDTC", "HDTN"];
    const maxCnt = Math.max(0, ...Object.values(remaining));
    for (let round = 0; round < maxCnt; round++) {
      fillOrder.forEach((mon) => {
        if ((remaining[mon] || 0) > 0) {
          pool.push(mon);
          remaining[mon] -= 1;
        }
      });
    }

    // Spread morning/afternoon evenly
    let pIdx = 0;
    for (let s = 0; s < slotCount; s++) {
      for (let d = 0; d < 5; d++) {
        if (s === 5 && totalTarget === 28 && !(d === 0 || d === 2 || d === 4)) continue;
        if (grid[d][s] === null && pIdx < pool.length) {
          grid[d][s] = byMon[pool[pIdx++]];
        }
      }
    }

    return { grid, slotCount, totalTarget, electives: DATA.timetable.filter((r) => r.Ma_Lop === cls && r.Tinh_Chat !== "Bắt buộc") };
  }

  function renderScheduleView() {
    if (!el.exploreSchedule) return;
    const { grid, slotCount, totalTarget, electives } = buildWeeklySchedule(state.scheduleClass);
    const dayNames = ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6"];
    const slotLabels = ["Tiết 1", "Tiết 2", "Tiết 3", "Tiết 4", "Chiều 1", "Chiều 2"];

    const pillsHtml = CLASSES.map(
      (c) =>
        `<button type="button" class="seg-btn ${state.scheduleClass === c ? "active" : ""}" data-sched-cls="${c}">${CLASS_LABELS[c]}</button>`
    ).join("");

    const buildRows = (fromSlot, toSlot) => {
      let html = "";
      for (let s = fromSlot; s < toSlot; s++) {
        html += `<tr><th class="schedule-slot-col" scope="row">${slotLabels[s]}</th>`;
        for (let d = 0; d < 5; d++) {
          const rec = grid[d][s];
          if (!rec) {
            html += '<td class="schedule-empty-cell">Tự học / CLB</td>';
          } else {
            const grpCls = getGroupClass(rec.Nhom_Mon);
            const key = `${rec.Ma_Lop}|${rec.Ma_Mon}`;
            html += `
              <td>
                <button type="button" class="schedule-lesson-btn ${grpCls}" data-sched-drawer="${escapeHtml(key)}">
                  ${renderSubjectBadge(rec.Ma_Mon, rec.Nhom_Mon)}
                  <span>${escapeHtml(rec.Ten_Mon_Hoc)}</span>
                </button>
              </td>
            `;
          }
        }
        html += "</tr>";
      }
      return html;
    };

    const electiveNote = electives.length
      ? electives.map((e) => `<code>${escapeHtml(e.Ten_Mon_Hoc)}: ${fmtDec(e.So_Tiet_Tuan, 0)} tiết/tuần (Tự chọn)</code>`).join(" ")
      : "";

    el.exploreSchedule.innerHTML = `
      <div class="schedule-controls">
        <div class="schedule-grade-pills" role="group" aria-label="Chọn lớp xem thời khóa biểu mẫu">${pillsHtml}</div>
        <span class="schedule-meta-text">Minh họa xếp đủ <strong>${totalTarget} tiết bắt buộc/tuần</strong> · Bấm ô môn học để xem mạch nội dung</span>
      </div>
      <div class="schedule-wrap">
        <table class="schedule-grid">
          <thead>
            <tr>
              <th class="schedule-slot-col">Buổi</th>
              ${dayNames.map((d) => `<th>${d}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            <tr class="schedule-session-row"><td colspan="6">Buổi sáng (4 tiết/ngày)</td></tr>
            ${buildRows(0, 4)}
            <tr class="schedule-session-row"><td colspan="6">Buổi chiều (${slotCount === 5 ? "1 tiết/ngày" : "1–2 tiết/ngày"})</td></tr>
            ${buildRows(4, slotCount)}
          </tbody>
        </table>
      </div>
      <div class="schedule-elective-note">
        <span>Ngoài khung bắt buộc:</span> ${electiveNote}
      </div>
    `;

    el.exploreSchedule.querySelectorAll("[data-sched-cls]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.scheduleClass = btn.dataset.schedCls;
        renderScheduleView();
      });
    });

    el.exploreSchedule.querySelectorAll("[data-sched-drawer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [cls, mon] = btn.dataset.schedDrawer.split("|");
        const rec = DATA.timetable.find((r) => r.Ma_Lop === cls && r.Ma_Mon === mon);
        if (rec) openDrawer(rec, strandsByKey[`${cls}|${mon}`] || []);
      });
    });
  }

  // ========================================================================
  // Món 3: Interactive 5-Year Curriculum Flow SVG
  // ========================================================================
  function getFlowPeriod(cls, mon) {
    const rec = DATA.timetable.find((r) => r.Ma_Lop === cls && r.Ma_Mon === mon);
    return rec ? Math.round(Number(rec.So_Tiet_Tuan || 0)) : 0;
  }

  function renderFlowView() {
    if (!el.exploreFlow) return;
    const activeStream = state.flowStream || "split";

    const streams = [
      {
        id: "tv",
        label: "Tiếng Việt (12 → 10 → 7t)",
        color: "var(--subj-tv)",
        title: "Tiếng Việt · Giảm dần để nhường quỹ tiết cho Toán và môn mới",
        desc: `Giai đoạn đầu cấp tập trung đọc viết nền tảng với ${getFlowPeriod("L1", "TV")} tiết/tuần ở Lớp 1 và ${getFlowPeriod("L2", "TV")} tiết/tuần ở Lớp 2; từ Lớp 3–5 ổn định ${getFlowPeriod("L3", "TV")} tiết/tuần.`,
        citation: "TT32-TONGTHE Mục IV.1.1 (Trang 8) & VBHN10 Trang 9",
        refCls: "L1",
        refMon: "TV",
        sheetKey: "02_ThoiLuong_MonHoc",
        sheetCtx: "TL-L1-TV",
      },
      {
        id: "toan",
        label: "Toán (3 → 5t)",
        color: "var(--subj-toan)",
        title: "Toán · Tăng tốc từ Lớp 2 và giữ vững 5 tiết/tuần",
        desc: `Từ ${getFlowPeriod("L1", "TOAN")} tiết/tuần ở Lớp 1, môn Toán tăng lên ${getFlowPeriod("L2", "TOAN")} tiết/tuần ở Lớp 2 (+70 tiết/năm) và duy trì đến hết Lớp 5.`,
        citation: "TT32-TONGTHE Mục IV.1.1 (Trang 8) & TT32-TOAN",
        refCls: "L2",
        refMon: "TOAN",
        sheetKey: "02_ThoiLuong_MonHoc",
        sheetCtx: "TL-L2-TOAN",
      },
      {
        id: "split",
        label: "TN&XH → Khoa học + LS&ĐL",
        color: "var(--subj-lsdl)",
        title: "Bước ngoặt Lớp 4 · Tự nhiên & Xã hội tách thành Khoa học và Lịch sử & Địa lí",
        desc: `Ở Lớp 1–3, môn Tự nhiên và Xã hội học tích hợp ${getFlowPeriod("L1", "TNXH")} tiết/tuần (${(strandsByKey["L3|TNXH"] || []).length} mạch ở Lớp 3). Lên Lớp 4–5 tách đôi thành Khoa học (${getFlowPeriod("L4", "KHOA_HOC")} tiết/tuần) và Lịch sử & Địa lí (${getFlowPeriod("L4", "LSDL")} tiết/tuần, cập nhật TT 17/2025).`,
        citation: "TT32-TNXH, TT32-KHOAHOC, TT32-LSDL & TT17/2025 Phụ lục I (Trang 6–7)",
        refCls: "L4",
        refMon: "LSDL",
        sheetKey: "03_Mach_Noi_Dung",
        sheetCtx: "MC-L4-LSDL",
      },
      {
        id: "nn1",
        label: "Ngoại ngữ 1 (Tự chọn → Bắt buộc)",
        color: "var(--subj-nn1)",
        title: "Chuyển trạng thái Lớp 3 · Ngoại ngữ 1 từ Tự chọn (2t) sang Bắt buộc (4t)",
        desc: `Lớp 1–2 cho phép làm quen Tự chọn ${getFlowPeriod("L1", "NN1")} tiết/tuần; từ Lớp 3 trở đi trở thành môn Bắt buộc ${getFlowPeriod("L3", "NN1")} tiết/tuần (${fmtInt(140)} tiết/năm).`,
        citation: "TT32-NN1-L1-2 & TT32-NN1-L3-12",
        refCls: "L3",
        refMon: "NN1",
        sheetKey: "02_ThoiLuong_MonHoc",
        sheetCtx: "TL-L3-NN1",
      },
      {
        id: "tincn",
        label: "Tin học & Công nghệ (Từ Lớp 3)",
        color: "var(--subj-tincn)",
        title: "Xuất hiện từ Lớp 3 · Tin học và Công nghệ bắt buộc 2 tiết/tuần",
        desc: `Không có trong Lớp 1–2; bắt đầu giảng dạy bắt buộc từ Lớp 3 đến Lớp 5 với ${getFlowPeriod("L3", "TIN_CN")} tiết/tuần (${(strandsByKey["L3|TIN_CN"] || []).length} mạch nội dung công nghệ & tin học ở Lớp 3).`,
        citation: "TT32-TIN (Trang 17–26) & TT32-CN (Trang 6–12)",
        refCls: "L3",
        refMon: "TIN_CN",
        sheetKey: "03_Mach_Noi_Dung",
        sheetCtx: "MC-L3-TIN_CN",
      },
    ];

    const colX = [110, 285, 460, 635, 810];
    const colGrades = [
      { cls: "L1", name: "Lớp 1", sub: "25t bắt buộc/tuần" },
      { cls: "L2", name: "Lớp 2", sub: "25t bắt buộc/tuần" },
      { cls: "L3", name: "Lớp 3", sub: "28t bắt buộc/tuần" },
      { cls: "L4", name: "Lớp 4", sub: "30t bắt buộc/tuần" },
      { cls: "L5", name: "Lớp 5", sub: "30t bắt buộc/tuần" },
    ];

    const pathBetween = (x1, y1, x2, y2) => {
      const mx = (x1 + x2) / 2;
      return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
    };
    const buildPoly = (pts) => {
      let d = "";
      for (let i = 0; i < pts.length - 1; i++) {
        d += `${i === 0 ? `M ${pts[i][0]} ${pts[i][1]}` : ""} C ${(pts[i][0] + pts[i + 1][0]) / 2} ${pts[i][1]}, ${(pts[i][0] + pts[i + 1][0]) / 2} ${pts[i + 1][1]}, ${pts[i + 1][0]} ${pts[i + 1][1]}`;
      }
      return d;
    };

    const nodePill = (x, y, label, strokeColor, w = 114) => `
      <g>
        <rect class="flow-node-box" x="${x - w / 2}" y="${y - 14}" width="${w}" height="28" rx="14" stroke="${strokeColor}" />
        <text class="flow-node-label" x="${x}" y="${y}">${escapeHtml(label)}</text>
      </g>
    `;

    const isAct = (id) => (activeStream === id ? "is-active" : "is-dimmed");
    const activeInfo = streams.find((s) => s.id === activeStream) || streams[2];

    const svgHtml = `
      <svg viewBox="0 0 920 385" class="flow-svg" role="img" aria-label="Sơ đồ dòng chảy liên thông 5 năm Tiểu học GDPT 2018">
        ${colX
          .map(
            (x, idx) => `
          <rect class="flow-col-bg" x="${x - 68}" y="54" width="136" height="318" rx="10" />
          <text class="flow-col-title" x="${x}" y="22">${colGrades[idx].name}</text>
          <text class="flow-col-sub" x="${x}" y="40">${colGrades[idx].sub}</text>
        `
          )
          .join("")}

        <!-- Stream 1: Tiếng Việt -->
        <g class="flow-stream-group ${isAct("tv")}" data-flow-stream="tv" tabindex="0" role="button" aria-label="Luồng Tiếng Việt Lớp 1 đến Lớp 5">
          <path class="flow-ribbon" stroke="var(--subj-tv)" stroke-width="11" stroke-opacity="0.72" d="${buildPoly([[colX[0], 86], [colX[1], 86], [colX[2], 86], [colX[3], 86], [colX[4], 86]])}" />
          ${nodePill(colX[0], 86, `Tiếng Việt · ${getFlowPeriod("L1", "TV")}t`, "var(--subj-tv)")}
          ${nodePill(colX[1], 86, `Tiếng Việt · ${getFlowPeriod("L2", "TV")}t`, "var(--subj-tv)")}
          ${nodePill(colX[2], 86, `Tiếng Việt · ${getFlowPeriod("L3", "TV")}t`, "var(--subj-tv)")}
          ${nodePill(colX[3], 86, `Tiếng Việt · ${getFlowPeriod("L4", "TV")}t`, "var(--subj-tv)")}
          ${nodePill(colX[4], 86, `Tiếng Việt · ${getFlowPeriod("L5", "TV")}t`, "var(--subj-tv)")}
        </g>

        <!-- Stream 2: Toán -->
        <g class="flow-stream-group ${isAct("toan")}" data-flow-stream="toan" tabindex="0" role="button" aria-label="Luồng Toán Lớp 1 đến Lớp 5">
          <path class="flow-ribbon" stroke="var(--subj-toan)" stroke-width="8" stroke-opacity="0.76" d="${buildPoly([[colX[0], 144], [colX[1], 144], [colX[2], 144], [colX[3], 144], [colX[4], 144]])}" />
          ${nodePill(colX[0], 144, `Toán · ${getFlowPeriod("L1", "TOAN")}t`, "var(--subj-toan)", 96)}
          ${nodePill(colX[1], 144, `Toán · ${getFlowPeriod("L2", "TOAN")}t (+2)`, "var(--subj-toan)", 110)}
          ${nodePill(colX[2], 144, `Toán · ${getFlowPeriod("L3", "TOAN")}t`, "var(--subj-toan)", 96)}
          ${nodePill(colX[3], 144, `Toán · ${getFlowPeriod("L4", "TOAN")}t`, "var(--subj-toan)", 96)}
          ${nodePill(colX[4], 144, `Toán · ${getFlowPeriod("L5", "TOAN")}t`, "var(--subj-toan)", 96)}
        </g>

        <!-- Stream 3: Tự nhiên & Xã hội -> Khoa học + Lịch sử & Địa lí -->
        <g class="flow-stream-group ${isAct("split")}" data-flow-stream="split" tabindex="0" role="button" aria-label="Luồng Tự nhiên và Xã hội tách thành Khoa học và Lịch sử Địa lí">
          <path class="flow-ribbon" stroke="var(--subj-tnxh)" stroke-width="7" stroke-opacity="0.78" d="${buildPoly([[colX[0], 222], [colX[1], 222], [colX[2], 222]])}" />
          <path class="flow-ribbon" stroke="var(--subj-kh)" stroke-width="6" stroke-opacity="0.82" d="${pathBetween(colX[2], 222, colX[3], 198)} ${pathBetween(colX[3], 198, colX[4], 198)}" />
          <path class="flow-ribbon" stroke="var(--subj-lsdl)" stroke-width="6" stroke-opacity="0.82" d="${pathBetween(colX[2], 222, colX[3], 246)} ${pathBetween(colX[3], 246, colX[4], 246)}" />
          ${nodePill(colX[0], 222, `TN&XH · ${getFlowPeriod("L1", "TNXH")}t`, "var(--subj-tnxh)", 102)}
          ${nodePill(colX[1], 222, `TN&XH · ${getFlowPeriod("L2", "TNXH")}t`, "var(--subj-tnxh)", 102)}
          ${nodePill(colX[2], 222, `TN&XH · ${getFlowPeriod("L3", "TNXH")}t (tách)`, "var(--subj-tnxh)", 124)}
          ${nodePill(colX[3], 198, `Khoa học · ${getFlowPeriod("L4", "KHOA_HOC")}t`, "var(--subj-kh)", 118)}
          ${nodePill(colX[4], 198, `Khoa học · ${getFlowPeriod("L5", "KHOA_HOC")}t`, "var(--subj-kh)", 118)}
          ${nodePill(colX[3], 246, `LS & ĐL · ${getFlowPeriod("L4", "LSDL")}t`, "var(--subj-lsdl)", 112)}
          ${nodePill(colX[4], 246, `LS & ĐL · ${getFlowPeriod("L5", "LSDL")}t`, "var(--subj-lsdl)", 112)}
        </g>

        <!-- Stream 4: Ngoại ngữ 1 -->
        <g class="flow-stream-group ${isAct("nn1")}" data-flow-stream="nn1" tabindex="0" role="button" aria-label="Luồng Ngoại ngữ 1 từ Tự chọn sang Bắt buộc">
          <path class="flow-ribbon" stroke="var(--subj-nn1)" stroke-width="5" stroke-dasharray="7 5" stroke-opacity="0.72" d="${buildPoly([[colX[0], 300], [colX[1], 300], [colX[2], 300]])}" />
          <path class="flow-ribbon" stroke="var(--subj-nn1)" stroke-width="8" stroke-opacity="0.82" d="${buildPoly([[colX[2], 300], [colX[3], 300], [colX[4], 300]])}" />
          ${nodePill(colX[0], 300, `NN1 · ${getFlowPeriod("L1", "NN1")}t (TC)`, "var(--subj-nn1)", 106)}
          ${nodePill(colX[1], 300, `NN1 · ${getFlowPeriod("L2", "NN1")}t (TC)`, "var(--subj-nn1)", 106)}
          ${nodePill(colX[2], 300, `NN1 · ${getFlowPeriod("L3", "NN1")}t (BB)`, "var(--subj-nn1)", 110)}
          ${nodePill(colX[3], 300, `NN1 · ${getFlowPeriod("L4", "NN1")}t (BB)`, "var(--subj-nn1)", 110)}
          ${nodePill(colX[4], 300, `NN1 · ${getFlowPeriod("L5", "NN1")}t (BB)`, "var(--subj-nn1)", 110)}
        </g>

        <!-- Stream 5: Tin học & Công nghệ -->
        <g class="flow-stream-group ${isAct("tincn")}" data-flow-stream="tincn" tabindex="0" role="button" aria-label="Luồng Tin học và Công nghệ từ Lớp 3">
          <path class="flow-ribbon" stroke="var(--subj-tincn)" stroke-width="6" stroke-opacity="0.82" d="${buildPoly([[colX[2], 350], [colX[3], 350], [colX[4], 350]])}" />
          ${nodePill(colX[2], 350, `Tin & CN · ${getFlowPeriod("L3", "TIN_CN")}t (Mới)`, "var(--subj-tincn)", 128)}
          ${nodePill(colX[3], 350, `Tin & CN · ${getFlowPeriod("L4", "TIN_CN")}t`, "var(--subj-tincn)", 114)}
          ${nodePill(colX[4], 350, `Tin & CN · ${getFlowPeriod("L5", "TIN_CN")}t`, "var(--subj-tincn)", 114)}
        </g>
      </svg>
    `;

    el.exploreFlow.innerHTML = `
      <div class="flow-legend">
        ${streams
          .map(
            (s) => `
          <button type="button" class="flow-stream-btn ${activeStream === s.id ? "active" : ""}" data-flow-stream="${s.id}">
            <span class="flow-swatch" style="background:${s.color};" aria-hidden="true"></span>
            <span>${escapeHtml(s.label)}</span>
          </button>
        `
          )
          .join("")}
      </div>

      <div class="flow-wrap">${svgHtml}</div>

      <div class="flow-callout">
        <div class="flow-callout-head">
          <h3 class="flow-callout-title">${escapeHtml(activeInfo.title)}</h3>
          <span class="tag tag-ok">Khớp PDF gốc</span>
        </div>
        <p class="flow-callout-desc">${escapeHtml(activeInfo.desc)}</p>
        <div class="flow-callout-actions">
          <span class="schedule-meta-text">Nguồn: <code>${escapeHtml(activeInfo.citation)}</code></span>
          <button type="button" class="row-chip-btn row-chip-ghost" id="btnFlowOpenDrawer">Mở mạch nội dung (${CLASS_LABELS[activeInfo.refCls]})</button>
          ${linkifySheetRefs(`<span>Kiểm tra ở Sheet 2 / Sheet 3</span>`)}
        </div>
      </div>
    `;

    el.exploreFlow.querySelectorAll("[data-flow-stream]").forEach((node) => {
      node.addEventListener("click", () => {
        state.flowStream = node.dataset.flowStream;
        renderFlowView();
      });
    });

    const drawerBtn = document.getElementById("btnFlowOpenDrawer");
    if (drawerBtn) {
      drawerBtn.addEventListener("click", () => {
        const key = `${activeInfo.refCls}|${activeInfo.refMon}`;
        const rec = DATA.timetable.find((r) => r.Ma_Lop === activeInfo.refCls && r.Ma_Mon === activeInfo.refMon);
        if (rec) openDrawer(rec, strandsByKey[key] || []);
      });
    }
  }

  // ========================================================================
  // Món 4: 35-Week Teaching Plan Allocator
  // ========================================================================
  function getOrInitPlannerAlloc(cls, mon, forceReset = false) {
    const key = `${cls}|${mon}`;
    if (!forceReset && state.plannerAlloc[key]) {
      return state.plannerAlloc[key];
    }
    const rec = DATA.timetable.find((r) => r.Ma_Lop === cls && r.Ma_Mon === mon);
    const strands = strandsByKey[key] || [];
    const target = rec ? Math.round(Number(rec.So_Tiet_Nam || 0)) : 0;

    if (!strands.length) {
      state.plannerAlloc[key] = { items: [] };
      return state.plannerAlloc[key];
    }

    // Read explicit % weights when available (e.g., TT 17/2025 percentages in LS&DL)
    const rawWeights = strands.map((s) => {
      const m = `${s.Mo_Ta_Tom_Tat} ${s.Trang_Muc_Nguon}`.match(/(\d+(?:[.,]\d+)?)\s*%/);
      return m ? parseFloat(m[1].replace(",", ".")) : 0;
    });
    const hasWeights = rawWeights.some((w) => w > 0);
    const baseWeights = hasWeights
      ? rawWeights.map((w) => (w > 0 ? w : 10))
      : strands.map(() => 1);
    const weightSum = baseWeights.reduce((a, b) => a + b, 0) || strands.length;

    const periodsArr = baseWeights.map((w) => Math.max(1, Math.floor((target * w) / weightSum)));
    let diff = target - periodsArr.reduce((a, b) => a + b, 0);
    let idx = 0;
    while (diff !== 0 && periodsArr.length > 0) {
      if (diff > 0) {
        periodsArr[idx % periodsArr.length] += 1;
        diff -= 1;
      } else if (periodsArr[idx % periodsArr.length] > 1) {
        periodsArr[idx % periodsArr.length] -= 1;
        diff += 1;
      } else {
        break;
      }
      idx += 1;
    }

    const half = Math.ceil(strands.length / 2);
    const items = strands.map((s, i) => ({
      Ma_Mach: s.Ma_Mach,
      Ten_Mach_Noi_Dung: s.Ten_Mach_Noi_Dung,
      Mo_Ta_Tom_Tat: s.Mo_Ta_Tom_Tat,
      Trang_Muc_Nguon: s.Trang_Muc_Nguon,
      Ma_Tai_Lieu: s.Ma_Tai_Lieu,
      periods: periodsArr[i],
      term: strands.length === 1 ? "Cả năm" : i < half ? "HK I" : "HK II",
    }));

    state.plannerAlloc[key] = { items };
    return state.plannerAlloc[key];
  }

  function updatePlannerBudgetUI(cls, mon) {
    const rec = DATA.timetable.find((r) => r.Ma_Lop === cls && r.Ma_Mon === mon);
    const target = rec ? Math.round(Number(rec.So_Tiet_Nam || 0)) : 0;
    const alloc = getOrInitPlannerAlloc(cls, mon);
    const sum = alloc.items.reduce((s, it) => s + Number(it.periods || 0), 0);
    const hk1 = alloc.items.reduce((s, it) => {
      if (it.term === "HK I") return s + it.periods;
      if (it.term === "Cả năm") return s + Math.round(it.periods * (18 / 35));
      return s;
    }, 0);
    const hk2 = Math.max(0, sum - hk1);
    const delta = sum - target;

    const statsEl = document.getElementById("plannerBudgetStats");
    const statusEl = document.getElementById("plannerStatusPill");
    const fillEl = document.getElementById("plannerProgressFill");

    if (statsEl) {
      statsEl.innerHTML = `
        <span>Tổng dự kiến: <strong>${fmtInt(sum)} / ${fmtInt(target)}</strong> tiết/năm</span>
        <span>HK I (18 tuần): <strong>${fmtInt(hk1)} tiết</strong></span>
        <span>HK II (17 tuần): <strong>${fmtInt(hk2)} tiết</strong></span>
      `;
    }
    if (statusEl) {
      statusEl.classList.remove("is-ok", "is-under", "is-over");
      if (delta === 0) {
        statusEl.classList.add("is-ok");
        statusEl.textContent = "Khớp chuẩn 100%";
      } else if (delta < 0) {
        statusEl.classList.add("is-under");
        statusEl.textContent = `Còn thiếu ${fmtInt(Math.abs(delta))} tiết`;
      } else {
        statusEl.classList.add("is-over");
        statusEl.textContent = `Vượt chuẩn +${fmtInt(delta)} tiết`;
      }
    }
    if (fillEl) {
      const pct = target > 0 ? Math.min(100, Math.round((sum / target) * 100)) : 0;
      fillEl.style.width = `${pct}%`;
      fillEl.classList.remove("is-under", "is-over");
      if (delta < 0) fillEl.classList.add("is-under");
      if (delta > 0) fillEl.classList.add("is-over");
    }
  }

  function renderPlannerView() {
    if (!el.explorePlanner) return;
    const gradeRows = DATA.timetable.filter((r) => r.Ma_Lop === state.plannerClass);
    if (!gradeRows.some((r) => r.Ma_Mon === state.plannerSubject)) {
      state.plannerSubject = gradeRows[0] ? gradeRows[0].Ma_Mon : "TV";
    }
    const rec = gradeRows.find((r) => r.Ma_Mon === state.plannerSubject) || gradeRows[0];
    const target = rec ? Math.round(Number(rec.So_Tiet_Nam || 0)) : 0;
    const alloc = getOrInitPlannerAlloc(state.plannerClass, state.plannerSubject);

    const clsOptions = CLASSES.map(
      (c) => `<option value="${c}" ${c === state.plannerClass ? "selected" : ""}>${CLASS_LABELS[c]}</option>`
    ).join("");
    const subjOptions = gradeRows
      .map(
        (r) =>
          `<option value="${escapeHtml(r.Ma_Mon)}" ${r.Ma_Mon === state.plannerSubject ? "selected" : ""}>${escapeHtml(r.Ten_Mon_Hoc)} (${fmtInt(r.So_Tiet_Nam)} tiết · ${escapeHtml(r.Tinh_Chat)})</option>`
      )
      .join("");

    const listHtml = alloc.items
      .map(
        (it, idx) => `
      <div class="planner-item" data-planner-idx="${idx}">
        <div class="planner-item-info">
          <div class="planner-item-title">${idx + 1}. ${escapeHtml(it.Ten_Mach_Noi_Dung)}</div>
          <div class="planner-item-desc">${escapeHtml(it.Mo_Ta_Tom_Tat)} · <code>${escapeHtml(it.Ma_Tai_Lieu)}</code></div>
        </div>
        <button type="button" class="planner-hk-btn" data-planner-term="${idx}" title="Bấm đổi giữa HK I, HK II và Cả năm">
          ${escapeHtml(it.term)}
        </button>
        <input
          type="range"
          class="planner-slider"
          min="1"
          max="${Math.max(target, 1)}"
          value="${it.periods}"
          data-planner-slider="${idx}"
          aria-label="Số tiết dự kiến cho ${escapeHtml(it.Ten_Mach_Noi_Dung)}"
        />
        <div class="planner-num-wrap">
          <input
            type="number"
            class="planner-num-input"
            min="1"
            max="${Math.max(target * 2, 10)}"
            value="${it.periods}"
            data-planner-num="${idx}"
            aria-label="Nhập số tiết cho ${escapeHtml(it.Ten_Mach_Noi_Dung)}"
          />
          <span>t</span>
        </div>
      </div>
    `
      )
      .join("");

    el.explorePlanner.innerHTML = `
      <div class="planner-toolbar">
        <div class="planner-pickers">
          <label class="compare-select-label">
            Lớp:
            <select id="plannerClassSel" class="compare-select">${clsOptions}</select>
          </label>
          <label class="compare-select-label">
            Môn học:
            <select id="plannerSubjSel" class="compare-select">${subjOptions}</select>
          </label>
        </div>
        <div class="planner-actions">
          <button type="button" class="btn btn-outline hero-mini-btn" id="btnPlannerReset">Phân bổ đều</button>
          <button type="button" class="btn btn-outline hero-mini-btn" id="btnPlannerExportCsv">Xuất CSV kế hoạch</button>
          <button type="button" class="btn btn-primary hero-mini-btn" id="btnPlannerPrint">In phiếu kế hoạch</button>
        </div>
      </div>

      <div class="planner-budget-card">
        <div class="planner-budget-top">
          <div class="planner-budget-stats" id="plannerBudgetStats"></div>
          <span class="planner-status-pill" id="plannerStatusPill"></span>
        </div>
        <div class="planner-progress-track" aria-hidden="true">
          <div class="planner-progress-fill" id="plannerProgressFill"></div>
        </div>
      </div>

      <div class="planner-list">${listHtml}</div>
    `;

    updatePlannerBudgetUI(state.plannerClass, state.plannerSubject);

    const clsSel = document.getElementById("plannerClassSel");
    const subjSel = document.getElementById("plannerSubjSel");
    if (clsSel) {
      clsSel.addEventListener("change", () => {
        state.plannerClass = clsSel.value;
        renderPlannerView();
      });
    }
    if (subjSel) {
      subjSel.addEventListener("change", () => {
        state.plannerSubject = subjSel.value;
        renderPlannerView();
      });
    }

    el.explorePlanner.querySelectorAll("[data-planner-slider]").forEach((slider) => {
      slider.addEventListener("input", () => {
        const idx = Number(slider.dataset.plannerSlider);
        const val = Math.max(1, parseInt(slider.value, 10) || 1);
        alloc.items[idx].periods = val;
        const numInput = el.explorePlanner.querySelector(`[data-planner-num="${idx}"]`);
        if (numInput) numInput.value = String(val);
        updatePlannerBudgetUI(state.plannerClass, state.plannerSubject);
      });
    });

    el.explorePlanner.querySelectorAll("[data-planner-num]").forEach((numInput) => {
      numInput.addEventListener("input", () => {
        const idx = Number(numInput.dataset.plannerNum);
        const val = Math.max(1, parseInt(numInput.value, 10) || 1);
        alloc.items[idx].periods = val;
        const slider = el.explorePlanner.querySelector(`[data-planner-slider="${idx}"]`);
        if (slider) slider.value = String(Math.min(val, Number(slider.max)));
        updatePlannerBudgetUI(state.plannerClass, state.plannerSubject);
      });
    });

    el.explorePlanner.querySelectorAll("[data-planner-term]").forEach((btn) => {
      const order = ["HK I", "HK II", "Cả năm"];
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.plannerTerm);
        const cur = alloc.items[idx].term;
        const next = order[(order.indexOf(cur) + 1) % order.length];
        alloc.items[idx].term = next;
        btn.textContent = next;
        updatePlannerBudgetUI(state.plannerClass, state.plannerSubject);
      });
    });

    const resetBtn = document.getElementById("btnPlannerReset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        getOrInitPlannerAlloc(state.plannerClass, state.plannerSubject, true);
        renderPlannerView();
        showToast("Đã cân bằng kế hoạch", `Tổng tiết các mạch khớp đúng ${fmtInt(target)} tiết/năm.`);
      });
    }

    const csvBtn = document.getElementById("btnPlannerExportCsv");
    if (csvBtn) {
      csvBtn.addEventListener("click", () => {
        const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
        const lines = ["STT,Ma_Lop,Ma_Mon,Ten_Mon_Hoc,Ma_Mach,Ten_Mach_Noi_Dung,Hoc_Ky,So_Tiet_Du_Kien,Nguon_PDF"];
        alloc.items.forEach((it, i) => {
          lines.push(
            [
              i + 1,
              state.plannerClass,
              state.plannerSubject,
              rec ? rec.Ten_Mon_Hoc : "",
              it.Ma_Mach,
              it.Ten_Mach_Noi_Dung,
              it.term,
              it.periods,
              `${it.Ma_Tai_Lieu} - ${it.Trang_Muc_Nguon}`,
            ]
              .map(esc)
              .join(",")
          );
        });
        const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `De01_KeHoach35Tuan_${state.plannerClass}_${state.plannerSubject}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Đã xuất CSV kế hoạch 35 tuần", `Kế hoạch ${rec ? rec.Ten_Mon_Hoc : ""} (${CLASS_LABELS[state.plannerClass]}) đã được tải về.`);
      });
    }

    const printBtn = document.getElementById("btnPlannerPrint");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        document.body.classList.add("printing-planner");
        const cleanup = () => document.body.classList.remove("printing-planner");
        window.addEventListener("afterprint", cleanup, { once: true });
        window.print();
        setTimeout(cleanup, 1200);
      });
    }
  }

  function renderExplorePanel() {
    if (el.exploreTabBtns) {
      el.exploreTabBtns.forEach((b) => {
        const active = b.dataset.explore === state.exploreMode;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
    }
    if (el.exploreJourney) el.exploreJourney.classList.toggle("hidden", state.exploreMode !== "journey");
    if (el.exploreFlow) el.exploreFlow.classList.toggle("hidden", state.exploreMode !== "flow");
    if (el.exploreCompare) el.exploreCompare.classList.toggle("hidden", state.exploreMode !== "compare");
    if (el.exploreSchedule) el.exploreSchedule.classList.toggle("hidden", state.exploreMode !== "schedule");
    if (el.explorePlanner) el.explorePlanner.classList.toggle("hidden", state.exploreMode !== "planner");

    if (state.exploreMode === "journey") renderJourneyView();
    if (state.exploreMode === "flow") renderFlowView();
    if (state.exploreMode === "compare") renderCompareView();
    if (state.exploreMode === "schedule") renderScheduleView();
    if (state.exploreMode === "planner") renderPlannerView();
  }

  // ========================================================================
  // Món 1: Offline Zero-Hallucination Smart Q&A Assistant
  // ========================================================================
  const SUBJECT_ALIASES = [
    { code: "TV", keys: ["tieng viet", "ngu van", "tap doc"] },
    { code: "TOAN", keys: ["toan", "so hoc", "hinh hoc"] },
    { code: "NN1", keys: ["tieng anh", "ngoai ngu", "nn1"] },
    { code: "DAO_DUC", keys: ["dao duc", "phap luat", "giao duc cong dan"] },
    { code: "TNXH", keys: ["tu nhien va xa hoi", "tu nhien xa hoi", "tnxh"] },
    { code: "LSDL", keys: ["lich su", "dia li", "dia ly", "lsdl", "tay nguyen"] },
    { code: "KHOA_HOC", keys: ["khoa hoc"] },
    { code: "TIN_CN", keys: ["tin hoc", "cong nghe", "may tinh", "tin_cn"] },
    { code: "GDTC", keys: ["the duc", "the chat", "gdtc"] },
    { code: "NGHE_THUAT", keys: ["nghe thuat", "am nhac", "mi thuat", "my thuat", "li thuyet am nhac"] },
    { code: "HDTN", keys: ["trai nghiem", "huong nghiep", "hdtn", "chao co"] },
    { code: "TDTTS", keys: ["dan toc", "thieu so", "tdtts"] },
  ];

  function detectGradeFromQuery(norm) {
    const m = norm.match(/\b(?:lop\s*|l)([1-5])\b/);
    return m ? `L${m[1]}` : null;
  }

  function detectSubjectFromQuery(norm) {
    for (const item of SUBJECT_ALIASES) {
      if (item.keys.some((k) => norm.includes(k))) return item.code;
    }
    return null;
  }

  function answerOfflineQuery(rawQuery) {
    const norm = normalizeText(rawQuery).trim();
    if (!norm) return null;

    const cls = detectGradeFromQuery(norm);
    const mon = detectSubjectFromQuery(norm);

    // 1. Nuances & AI Audit Checks (Sheet 05)
    if (norm.includes("li thuyet am nhac") || norm.includes("ly thuyet am nhac")) {
      const a = DATA.audits.find((x) => String(x.Ma_Kiem_Tra).includes("NGHE_THUAT"));
      return {
        html: `<p>Mạch <strong>Lí thuyết âm nhạc</strong> KHÔNG có ở Lớp 1–3; chỉ bắt đầu học từ <strong>Lớp 4 và Lớp 5</strong>. Ngoài ra ở bảng Thời lượng (Sheet 02), Nghệ thuật giữ 1 dòng chung (70 tiết/năm = 2 tiết/tuần) để chống cộng đúp Âm nhạc &amp; Mĩ thuật.</p>`,
        citation: a ? `${a.Van_Ban_PDF_Goc} · Bảng Sheet 05 (${a.Ma_Kiem_Tra})` : "TT32-AMNHAC Mục V.1 & V.2",
        actions: [
          { type: "drawer", label: "Xem Lớp 4 Nghệ thuật", cls: "L4", mon: "NGHE_THUAT" },
          { type: "sheet", label: "Mở Sheet 05", sheet: "05_KiemChung_AI", ctx: "NGHE_THUAT" },
        ],
      };
    }

    if (norm.includes("huong nghiep")) {
      const a = DATA.audits.find((x) => String(x.Ma_Kiem_Tra).includes("HDTN"));
      return {
        html: `<p>Mạch <strong>Hoạt động hướng nghiệp</strong> KHÔNG có ở Lớp 1 (Lớp 1 chỉ có 3 mạch: Hướng vào bản thân, Hướng đến xã hội, Hướng đến tự nhiên); mạch này <strong>chỉ bắt đầu từ Lớp 2 đến Lớp 5</strong>.</p>`,
        citation: a ? `${a.Van_Ban_PDF_Goc} · Sheet 05 (${a.Ma_Kiem_Tra})` : "TT32-HDTN Trang 13–14, 16",
        actions: [
          { type: "drawer", label: "Xem HĐTN Lớp 1", cls: "L1", mon: "HDTN" },
          { type: "drawer", label: "Xem HĐTN Lớp 2", cls: "L2", mon: "HDTN" },
        ],
      };
    }

    if (norm.includes("17/2025") || norm.includes("17 2025") || norm.includes("tay nguyen") || (norm.includes("lsdl") && norm.includes("sua"))) {
      const l4 = strandsByKey["L4|LSDL"] || [];
      const a = DATA.audits.find((x) => String(x.Ma_Kiem_Tra).includes("LSDL"));
      return {
        html: `<p><strong>Thông tư 17/2025/TT-BGDĐT (12/09/2025)</strong> sửa đổi môn Lịch sử và Địa lí ở Lớp 4–5: cập nhật tên vùng miền hiện hành (ví dụ: <em>Trung du và miền núi phía Bắc</em>, <em>Bắc Trung Bộ và Nam Trung Bộ</em>, <em>Địa phương em (tỉnh, thành phố)</em>), bãi bỏ mạch <em>Tây Nguyên</em> và tách đủ <strong>${l4.length} mạch</strong> ở Lớp 4 theo đúng tỷ trọng % mới.</p>`,
        citation: a ? a.Van_Ban_PDF_Goc : "TT 17/2025/TT-BGDĐT Phụ lục I (Trang 6–7)",
        actions: [
          { type: "drawer", label: "Xem LS&ĐL Lớp 4", cls: "L4", mon: "LSDL" },
          { type: "sheet", label: "Mở Sheet 03 (LSDL)", sheet: "03_Mach_Noi_Dung", ctx: "MC-L4-LSDL" },
        ],
      };
    }

    if (norm.includes("34/2020") || norm.includes("vbhn") || norm.includes("32/2018")) {
      const srcHits = DATA.sources.slice(0, 4).concat(DATA.sources.filter((s) => /17|34|VBHN/i.test(s.Ma_Tai_Lieu)));
      const uniq = [];
      srcHits.forEach((s) => { if (!uniq.some((u) => u.Ma_Tai_Lieu === s.Ma_Tai_Lieu)) uniq.push(s); });
      return {
        html: `<p>Hệ thống chuẩn hóa đối chiếu từ <strong>${DATA.sources.length} văn bản PDF gốc</strong>, trụ cột gồm TT 32/2018/TT-BGDĐT, VBHN 10/VBHN-BGDĐT (2022), TT 34/2020/TT-BGDĐT và TT 17/2025/TT-BGDĐT.</p>`,
        citation: uniq.slice(0, 4).map((s) => `${s.Ma_Tai_Lieu} (${s.Nam_Ban_Hanh})`).join(" · "),
        actions: [{ type: "sheet", label: "Xem 20 nguồn (Sheet 01)", sheet: "01_DanhMucNguon", ctx: "" }],
      };
    }

    // 2. Grade + Subject exact lookup
    if (cls && mon) {
      const rec = DATA.timetable.find((r) => r.Ma_Lop === cls && r.Ma_Mon === mon);
      if (rec) {
        const st = strandsByKey[`${cls}|${mon}`] || [];
        const stPreview = st.slice(0, 4).map((s) => escapeHtml(s.Ten_Mach_Noi_Dung)).join("; ");
        return {
          html: `<p>Ở <strong>${escapeHtml(rec.Lop)}</strong>, môn <strong>${escapeHtml(rec.Ten_Mon_Hoc)}</strong> (${escapeHtml(rec.Tinh_Chat)}) có thời lượng <strong>${fmtInt(rec.So_Tiet_Nam)} tiết/năm</strong> (${fmtDec(rec.So_Tiet_Tuan, 1)} tiết/tuần) với <strong>${st.length} mạch nội dung</strong>.</p>${stPreview ? `<p>Mạch tiêu biểu: ${stPreview}${st.length > 4 ? "…" : ""}</p>` : ""}`,
          citation: `${rec.Ma_Tai_Lieu} · ${rec.Trang_Muc_Nguon}`,
          actions: [
            { type: "drawer", label: `Mở chi tiết ${rec.Lop}`, cls, mon },
            { type: "sheet", label: "Mở Sheet 02", sheet: "02_ThoiLuong_MonHoc", ctx: rec.Ma_Dong },
          ],
        };
      }
      const taught = DATA.timetable.filter((r) => r.Ma_Mon === mon).map((r) => `${r.Lop} (${fmtInt(r.So_Tiet_Nam)}t, ${r.Tinh_Chat})`);
      const info = subjectInfoMap[mon];
      return {
        html: `<p>Theo CT GDPT 2018, môn <strong>${escapeHtml(info ? info.Ten_Mon_Hoc : mon)}</strong> <strong>KHÔNG được giảng dạy</strong> ở <strong>${CLASS_LABELS[cls]}</strong>.</p><p>Môn này chỉ học ở: ${taught.length ? escapeHtml(taught.join(" · ")) : "chưa có dữ liệu"}.</p>`,
        citation: "TT32-TONGTHE Mục IV.1.1 (Trang 8–9)",
        actions: [{ type: "sheet", label: "Xem toàn bộ Sheet 02", sheet: "02_ThoiLuong_MonHoc", ctx: mon }],
      };
    }

    // 3. Subject across all 5 grades (e.g. "Tin học bắt đầu từ lớp mấy?")
    if (mon && !cls) {
      const recs = DATA.timetable.filter((r) => r.Ma_Mon === mon);
      if (recs.length) {
        const info = recs[0];
        const summary = recs
          .map((r) => `<strong>${r.Lop}</strong>: ${fmtDec(r.So_Tiet_Tuan, 0)}t/tuần (${fmtInt(r.So_Tiet_Nam)}t/năm, ${r.Tinh_Chat})`)
          .join(" · ");
        return {
          html: `<p><strong>${escapeHtml(info.Ten_Mon_Hoc)}</strong> được giảng dạy từ <strong>${recs[0].Lop}</strong> đến <strong>${recs[recs.length - 1].Lop}</strong>:</p><p>${summary}</p>`,
          citation: `${info.Ma_Tai_Lieu} · ${info.Trang_Muc_Nguon}`,
          actions: [
            { type: "drawer", label: `Xem mạch (${recs[0].Lop})`, cls: recs[0].Ma_Lop, mon },
            { type: "sheet", label: "Mở Sheet 02", sheet: "02_ThoiLuong_MonHoc", ctx: mon },
          ],
        };
      }
    }

    // 4. Grade overview or 5-grade totals
    if (norm.includes("tong tiet") || norm.includes("5 lop") || norm.includes("bao nhieu tiet") || cls) {
      if (cls && !mon) {
        const m = getGradeMetrics(cls);
        return {
          html: `<p><strong>${CLASS_LABELS[cls]}</strong> có tổng thời lượng chuẩn bắt buộc là <strong>${fmtInt(m.mandatoryYear)} tiết/năm</strong> (<strong>${fmtDec(m.mandatoryWeek, 0)} tiết/tuần</strong>) gồm <strong>${m.mandatoryRows.length} môn bắt buộc</strong> và <strong>${m.strandTotal} mạch nội dung</strong> (chưa tính môn Tự chọn).</p>`,
          citation: "TT32-TONGTHE Bảng tổng hợp kế hoạch GD cấp Tiểu học (Trang 8–9)",
          actions: [{ type: "sheet", label: `Lọc Sheet 02 (${cls})`, sheet: "02_ThoiLuong_MonHoc", ctx: `TL-${cls}` }],
        };
      }
      const perGrade = CLASSES.map((c) => {
        const gm = getGradeMetrics(c);
        return `${gm.cls}: ${fmtInt(gm.mandatoryYear)}t (${fmtDec(gm.mandatoryWeek, 0)}t/tuần)`;
      }).join(" · ");
      return {
        html: `<p>Tổng thời lượng <strong>bắt buộc</strong> 5 năm Tiểu học đạt <strong>4.830 tiết</strong> (<strong>5.320 tiết</strong> nếu cộng cả 490 tiết Tự chọn): ${perGrade}.</p>`,
        citation: "Sheet 02_ThoiLuong_MonHoc (Bảng SUMIFS N1:R8)",
        actions: [{ type: "sheet", label: "Mở Sheet 02 (N1:R8)", sheet: "02_ThoiLuong_MonHoc", ctx: "" }],
      };
    }

    // 5. General keyword match across Strands & Audits
    const strandHits = DATA.strands.filter((s) =>
      normalizeText(`${s.Ten_Mach_Noi_Dung} ${s.Mo_Ta_Tom_Tat}`).includes(norm)
    );
    if (strandHits.length) {
      const top = strandHits.slice(0, 3);
      const list = top
        .map((s) => `<li><strong>${s.Ma_Lop} · ${escapeHtml(s.Ten_Mach_Noi_Dung)}</strong> (${escapeHtml(s.Ma_Tai_Lieu)})</li>`)
        .join("");
      return {
        html: `<p>Tìm thấy <strong>${strandHits.length} mạch nội dung</strong> khớp với từ khóa "${escapeHtml(rawQuery)}":</p><ul>${list}</ul>`,
        citation: `${top[0].Ma_Tai_Lieu} · ${top[0].Trang_Muc_Nguon}`,
        actions: [{ type: "drawer", label: `Mở ${top[0].Ma_Lop} · ${top[0].Ma_Mon}`, cls: top[0].Ma_Lop, mon: top[0].Ma_Mon }],
      };
    }

    // 6. Strict zero-hallucination fallback
    return {
      html: `<p>Tôi chưa tìm thấy thông tin khớp trong <strong>50 dòng thời lượng</strong>, <strong>216 mạch nội dung</strong> và <strong>20 văn bản PDF gốc</strong> của Đề tài 01.</p><p>Bạn thử hỏi kèm tên lớp và tên môn (ví dụ: <em>"Lớp 3 học bao nhiêu tiết Tin học?"</em>) hoặc bấm trực tiếp các câu gợi ý phía trên nhé.</p>`,
      citation: "Nguyên tắc Liêm chính dữ liệu: chỉ trả lời thông tin đã kiểm chứng",
      actions: [],
    };
  }

  function appendQaMessage(role, htmlBody, citation = "", actions = []) {
    if (!el.qaMessages) return;
    const div = document.createElement("div");
    div.className = `qa-msg ${role === "user" ? "qa-msg--user" : "qa-msg--bot"}`;

    if (role === "user") {
      div.textContent = htmlBody;
    } else {
      const actHtml = actions.length
        ? `<div class="qa-actions">${actions
            .map((a) => {
              if (a.type === "drawer") {
                return `<button type="button" class="row-chip-btn row-chip-ghost" data-qa-drawer="${escapeHtml(a.cls)}|${escapeHtml(a.mon)}">${escapeHtml(a.label)}</button>`;
              }
              return `<button type="button" class="row-chip-btn row-chip-ghost sheet-link" data-jump-sheet="${escapeHtml(a.sheet)}" data-jump-context="${escapeHtml(a.ctx || "")}">${escapeHtml(a.label)}</button>`;
            })
            .join("")}</div>`
        : "";
      div.innerHTML = `${htmlBody}${citation ? `<div class="qa-sources"><strong>Nguồn:</strong> ${escapeHtml(citation)}</div>` : ""}${actHtml}`;
      div.querySelectorAll("[data-qa-drawer]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [cls, mon] = btn.dataset.qaDrawer.split("|");
          const rec = DATA.timetable.find((r) => r.Ma_Lop === cls && r.Ma_Mon === mon);
          if (rec) openDrawer(rec, strandsByKey[`${cls}|${mon}`] || []);
        });
      });
    }

    el.qaMessages.appendChild(div);
    el.qaMessages.scrollTop = el.qaMessages.scrollHeight;
  }

  function renderQaWelcome() {
    if (!el.qaMessages) return;
    el.qaMessages.innerHTML = "";
    appendQaMessage(
      "bot",
      "<p>Xin chào! Mình là <strong>Trợ lý Tra cứu ngoại tuyến Đề tài 01</strong>. Bạn có thể bấm câu gợi ý hoặc đặt câu hỏi về số tiết, môn học, mạch nội dung và văn bản Thông tư.</p>",
      "Dữ liệu chuẩn hóa từ De01_DuLieuChuanHoa_GDPT2018_TieuHoc.xlsx",
      []
    );
  }

  function toggleQaPanel(open) {
    if (!el.qaPanel || !el.btnQaLauncher) return;
    state.qaOpen = Boolean(open);
    el.qaPanel.classList.toggle("hidden", !state.qaOpen);
    el.btnQaLauncher.setAttribute("aria-expanded", state.qaOpen ? "true" : "false");
    if (state.qaOpen && el.qaInput) {
      el.qaInput.focus();
    }
  }

  function submitQaQuery(queryText) {
    const clean = String(queryText || "").trim();
    if (!clean) return;
    if (!state.qaOpen) toggleQaPanel(true);
    appendQaMessage("user", clean);
    const res = answerOfflineQuery(clean);
    if (res) appendQaMessage("bot", res.html, res.citation, res.actions);
  }

  // ========================================================================
  // Guided 4-Step Interactive Tour
  // ========================================================================
  const TOUR_STEPS = [
    {
      selector: ".filter-section",
      title: "1. Bộ lọc lớp học & môn học",
      body: "Chọn nhanh từ Lớp 1 đến Lớp 5 (hoặc gõ từ khóa vào ô tìm kiếm). Toàn bộ KPI và 4 biểu đồ bên dưới tự động cập nhật ngay lập tức.",
    },
    {
      selector: "#explorePanel",
      title: "2. Khám phá lộ trình 5 năm & Thời khóa biểu",
      body: "Chuyển qua lại giữa Lộ trình 5 năm, So sánh 2 lớp cạnh nhau và Thời khóa biểu mẫu khớp chuẩn 25, 28 hoặc 30 tiết/tuần.",
    },
    {
      selector: "#traceabilityPanel",
      title: "3. Thẻ màu trực quan & Bảng truy vết PDF",
      body: "Xem từng môn dạng Thẻ màu sinh động hoặc chuyển về Dạng bảng để mở rộng mạch nội dung và đối chiếu số trang văn bản gốc.",
    },
    {
      selector: "#mainNavTabs",
      title: "4. Kho nguồn PDF, Minh bạch AI & Dữ liệu Excel",
      body: "Kiểm tra 20 văn bản pháp quy, nhật ký hiệu đính AI và xem nguyên bản 5 Sheet Excel kèm công thức SUMIFS và nút tải tệp .xlsx.",
    },
  ];

  function positionTourStep() {
    if (state.tourIndex < 0 || !el.tourOverlay || el.tourOverlay.classList.contains("hidden")) return;
    const step = TOUR_STEPS[state.tourIndex];
    const target = document.querySelector(step.selector);
    if (!target) return;

    const r = target.getBoundingClientRect();
    const pad = 6;
    const top = Math.max(8, r.top - pad);
    const left = Math.max(8, r.left - pad);
    const width = Math.min(window.innerWidth - left - 8, r.width + pad * 2);
    const height = Math.min(window.innerHeight - top - 8, r.height + pad * 2);

    el.tourSpotlight.style.top = `${top}px`;
    el.tourSpotlight.style.left = `${left}px`;
    el.tourSpotlight.style.width = `${Math.max(40, width)}px`;
    el.tourSpotlight.style.height = `${Math.max(40, height)}px`;

    const popRect = el.tourPopover.getBoundingClientRect();
    let popTop;
    let popLeft;
    if (r.height > window.innerHeight * 0.62) {
      popTop = Math.max(12, window.innerHeight - popRect.height - 16);
      popLeft = Math.max(12, window.innerWidth - popRect.width - 16);
    } else {
      popTop = r.bottom + 14;
      if (popTop + popRect.height > window.innerHeight - 12) {
        popTop = Math.max(12, r.top - popRect.height - 14);
      }
      popLeft = Math.max(12, Math.min(r.left, window.innerWidth - popRect.width - 12));
    }
    el.tourPopover.style.top = `${popTop}px`;
    el.tourPopover.style.left = `${popLeft}px`;
  }

  function renderTourStep() {
    if (state.tourIndex < 0 || state.tourIndex >= TOUR_STEPS.length) return;
    const step = TOUR_STEPS[state.tourIndex];
    const target = document.querySelector(step.selector);
    if (!target) {
      closeTour(false);
      return;
    }

    el.tourStepBadge.textContent = `Bước ${state.tourIndex + 1} / ${TOUR_STEPS.length}`;
    el.tourTitle.textContent = step.title;
    el.tourBody.textContent = step.body;
    el.btnTourPrev.disabled = state.tourIndex === 0;
    el.btnTourNext.textContent = state.tourIndex === TOUR_STEPS.length - 1 ? "Hoàn tất" : "Tiếp theo";

    el.tourOverlay.classList.remove("hidden");
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    requestAnimationFrame(() => {
      positionTourStep();
      setTimeout(positionTourStep, 260);
    });
  }

  function startTour() {
    hideTooltip();
    closeInfoPopover(true);
    closeDrawer();
    closeAuthorModal();
    if (state.activeTab !== "dashboard") switchTab("dashboard");
    state.tourIndex = 0;
    renderTourStep();
  }

  function closeTour(completed = false) {
    if (state.tourIndex < 0) return;
    state.tourIndex = -1;
    if (el.tourOverlay) el.tourOverlay.classList.add("hidden");
    if (completed) {
      showToast("Hoàn tất tham quan", "Chúc cô và các bạn trải nghiệm Bản đồ số GDPT 2018 thuận tiện!");
      launchConfetti(el.btnStartTour);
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

  // Hero Banner Controls
  if (el.btnToggleHero) el.btnToggleHero.addEventListener("click", () => applyHeroCollapsed(true));
  if (el.btnExpandHero) el.btnExpandHero.addEventListener("click", () => applyHeroCollapsed(false));
  if (el.btnHeroAuthor) el.btnHeroAuthor.addEventListener("click", openAuthorModal);
  if (el.btnHeroTour) el.btnHeroTour.addEventListener("click", startTour);
  if (el.btnCertHero) {
    el.btnCertHero.addEventListener("click", () => {
      showToast("Chứng nhận đối chiếu PDF gốc", "50/50 thời lượng (100%) · 206/216 mạch nội dung (95,4%) từ 20 văn bản pháp quy.");
      launchConfetti(el.btnCertHero);
    });
  }

  // Explore Panel Sub-Tabs
  if (el.exploreTabBtns) {
    el.exploreTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.exploreMode = btn.dataset.explore;
        renderExplorePanel();
      });
    });
  }

  // Traceability View Mode Switcher (Cards <-> Table)
  if (el.traceViewBtns) {
    el.traceViewBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.traceView = btn.dataset.traceView;
        renderTraceabilityTable(getFilteredData().rows);
      });
    });
  }

  // 3D Flippable Student ID Card Modal Controls
  if (el.btnAuthorCard) el.btnAuthorCard.addEventListener("click", () => openAuthorModal(false));
  if (el.btnCloseAuthorModal) el.btnCloseAuthorModal.addEventListener("click", () => closeAuthorModal(false));
  if (el.authorModal) {
    el.authorModal.addEventListener("click", (e) => {
      if (e.target === el.authorModal) closeAuthorModal(false);
    });
  }
  if (el.btnFlipToBack && el.idCardFlipper) {
    el.btnFlipToBack.addEventListener("click", () => el.idCardFlipper.classList.add("is-flipped"));
  }
  if (el.btnFlipToFront && el.idCardFlipper) {
    el.btnFlipToFront.addEventListener("click", () => el.idCardFlipper.classList.remove("is-flipped"));
  }
  if (el.btnCertCard) {
    el.btnCertCard.addEventListener("click", () => {
      showToast("Chứng nhận Liêm chính AI", "10 bản kiểm chứng AI + 4 Nhật ký Prompt lưu vết đầy đủ trong Excel.");
      launchConfetti(el.btnCertCard);
    });
  }
  if (el.btnAuthorGoTransparency) {
    el.btnAuthorGoTransparency.addEventListener("click", () => {
      closeAuthorModal(true);
      switchTab("transparency");
    });
  }
  if (el.btnAuthorGoExcel) {
    el.btnAuthorGoExcel.addEventListener("click", () => {
      closeAuthorModal(true);
      switchTab("excel");
    });
  }
  if (el.idCardScene && el.idCardTilt) {
    el.idCardScene.addEventListener("pointermove", (e) => {
      if (reduceMotion || e.pointerType !== "mouse") return;
      const r = el.idCardScene.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 7;
      const ry = (px - 0.5) * 9;
      el.idCardTilt.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (el.idCardGlare) {
        el.idCardGlare.style.background = `radial-gradient(circle at ${Math.round(px * 100)}% ${Math.round(py * 100)}%, rgba(255,255,255,0.2), transparent 58%)`;
      }
    });
    el.idCardScene.addEventListener("pointerleave", () => {
      el.idCardTilt.style.transform = "";
    });
  }

  // Guided Tour Controls
  if (el.btnStartTour) el.btnStartTour.addEventListener("click", startTour);
  if (el.btnTourClose) el.btnTourClose.addEventListener("click", () => closeTour(false));
  if (el.tourOverlay) {
    el.tourOverlay.addEventListener("click", (e) => {
      if (e.target === el.tourOverlay) closeTour(false);
    });
  }
  if (el.btnTourPrev) {
    el.btnTourPrev.addEventListener("click", () => {
      if (state.tourIndex > 0) {
        state.tourIndex -= 1;
        renderTourStep();
      }
    });
  }
  if (el.btnTourNext) {
    el.btnTourNext.addEventListener("click", () => {
      if (state.tourIndex < TOUR_STEPS.length - 1) {
        state.tourIndex += 1;
        renderTourStep();
      } else {
        closeTour(true);
      }
    });
  }
  window.addEventListener("resize", positionTourStep);
  window.addEventListener("scroll", positionTourStep, { passive: true });

  // Floating Smart Q&A Events
  if (el.btnQaLauncher) el.btnQaLauncher.addEventListener("click", () => toggleQaPanel(!state.qaOpen));
  if (el.btnCloseQa) el.btnCloseQa.addEventListener("click", () => toggleQaPanel(false));
  if (el.btnQaClear) el.btnQaClear.addEventListener("click", renderQaWelcome);
  if (el.qaSuggestions) {
    el.qaSuggestions.querySelectorAll("[data-qa-query]").forEach((btn) => {
      btn.addEventListener("click", () => submitQaQuery(btn.dataset.qaQuery));
    });
  }
  if (el.qaForm) {
    el.qaForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = el.qaInput ? el.qaInput.value : "";
      if (el.qaInput) el.qaInput.value = "";
      submitQaQuery(q);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (el.authorModal && !el.authorModal.classList.contains("hidden")) {
        closeAuthorModal(false);
        return;
      }
      toggleQaPanel(false);
      closeTour(false);
      closeDrawer();
      closeAllDropdowns(null);
      closeInfoPopover(true);
      return;
    }

    if (state.tourIndex >= 0) {
      if (e.key === "ArrowRight" && el.btnTourNext) {
        e.preventDefault();
        el.btnTourNext.click();
        return;
      }
      if (e.key === "ArrowLeft" && el.btnTourPrev && !el.btnTourPrev.disabled) {
        e.preventDefault();
        el.btnTourPrev.click();
        return;
      }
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
  try {
    if (localStorage.getItem("gdpt2018-hero-collapsed") === "1") {
      applyHeroCollapsed(true);
    }
  } catch (e) {}
  populateSubjectOptions();
  syncFilterControls(false);
  renderExplorePanel();
  renderAll();
  renderSourcesTable();
  renderTransparencyTab();
  renderExcelSheet();
  renderQaWelcome();

  // Linkify static headings/labels mentioning Sheet 01..05 (e.g. Tab 3 titles)
  document.querySelectorAll("#tab-transparency .panel-title, #tab-transparency .kpi-label, #tab-sources .panel-title").forEach((node) => {
    node.innerHTML = linkifySheetRefs(node.innerHTML);
  });

  requestAnimationFrame(() => {
    syncIndicator(el.navTabs, el.navIndicator, ".tab-btn.active", false);
    syncIndicator(el.classPillsWrap, el.segIndicator, ".seg-btn.active", false);
    setTimeout(() => openAuthorModal(true), 220);
  });
})();
