const pageName = document.body.dataset.page;
const LANG_KEY = "bc_lang";

const I18N = {
  tg: {
    nav: {
      dashboard: "Асоси",
      objects: "Иншоот",
      workers: "Коргарон",
      materials: "Мавод",
      equipment: "Техника",
      salary: "Маош",
      reports: "Ҳисобот",
      blog: "Қайдҳо",
      settings: "Танзимот",
    },
    common: {
      back: "Ба ақиб",
      profile: "Профил",
      language: "Забон",
      home: "Асоси",
      scheme: "СХЕМА",
      camera: "КАМЕРА",
      contact: "ТАМОС",
    },
    dashboard: {
      eyebrow: "Маркази идоракунӣ",
      title: "BuildControl Workspace",
      lead: "Платформаи идоракунии сохтмон бо модулҳои касбӣ барои иҷро, молия ва сифат.",
      modulesTitle: "МОДУЛХО",
      modulesLead: "Ҳар модул workflow-и махсус дорад: ҳуҷҷатгузорӣ, тасдиқ, пайгирӣ ва ҳисобот.",
    },
    actions: {
      "dashboard-export-pdf": "Экспорт PDF",
      "dashboard-add-worker": "Иловаи коргар",
      "dashboard-add-project": "Иловаи лоиҳа",
      "reports-generate": "Сохтани ҳисобот",
    },
  },
  ru: {
    nav: {
      dashboard: "Главная",
      objects: "Объекты",
      workers: "Сотрудники",
      materials: "Материалы",
      equipment: "Техника",
      salary: "Зарплата",
      reports: "Отчеты",
      blog: "Заметки",
      settings: "Настройки",
    },
    common: {
      back: "Назад",
      profile: "Профиль",
      language: "Язык",
      home: "Главная",
      scheme: "СХЕМА",
      camera: "КАМЕРА",
      contact: "КОНТАКТ",
    },
    dashboard: {
      eyebrow: "Центр управления",
      title: "BuildControl Workspace",
      lead: "Платформа управления строительством с профессиональными модулями для исполнения, финансов и качества.",
      modulesTitle: "Модули уровня Procore",
      modulesLead: "Каждый модуль поддерживает отдельный workflow: документация, согласование, контроль и отчетность.",
    },
    actions: {
      "dashboard-export-pdf": "Экспорт PDF",
      "dashboard-add-worker": "Добавить сотрудника",
      "dashboard-add-project": "Добавить проект",
      "reports-generate": "Сформировать отчет",
    },
  },
  en: {
    nav: {
      dashboard: "Home",
      objects: "Projects",
      workers: "Workforce",
      materials: "Materials",
      equipment: "Equipment",
      salary: "Payroll",
      reports: "Reports",
      blog: "Notes",
      settings: "Settings",
    },
    common: {
      back: "Back",
      profile: "Profile",
      language: "Language",
      home: "Home",
      scheme: "PLAN",
      camera: "CAMERA",
      contact: "CONTACT",
    },
    dashboard: {
      eyebrow: "Control Center",
      title: "BuildControl Workspace",
      lead: "Construction management platform with professional modules for execution, finance, and quality.",
      modulesTitle: "Procore-style Modules",
      modulesLead: "Each module includes focused workflows for documentation, approvals, tracking, and reporting.",
    },
    actions: {
      "dashboard-export-pdf": "Export PDF",
      "dashboard-add-worker": "Add Worker",
      "dashboard-add-project": "Add Project",
      "reports-generate": "Generate Report",
    },
  },
};

const MODULE_LIBRARY = [
  { key: "project-controls", icon: "PC", action: "projects-setup" },
  { key: "drawings", icon: "DR", action: "drawings-upload" },
  { key: "rfi", icon: "RF", action: "rfi-create" },
  { key: "submittals", icon: "SB", action: "submittals-register" },
  { key: "daily-log", icon: "DL", action: "dailylog-entry" },
  { key: "inspections", icon: "IN", action: "inspections-run" },
  { key: "punch-list", icon: "PL", action: "punchlist-create" },
  { key: "meetings", icon: "MT", action: "meetings-minutes" },
  { key: "schedule", icon: "SC", action: "schedule-update" },
  { key: "budget", icon: "BG", action: "budget-review" },
  { key: "change-orders", icon: "CO", action: "changeorders-create" },
  { key: "invoices", icon: "IV", action: "invoices-submit" },
  { key: "commitments", icon: "CM", action: "commitments-track" },
  { key: "timesheets", icon: "TS", action: "timesheets-approve" },
  { key: "documents", icon: "DC", action: "documents-control" },
  { key: "safety", icon: "SF", action: "safety-observation" },
];

function openModule(name) {
  const content = document.getElementById("content");
  if (!content) {
    return;
  }

  const activeLang = getLang();
  const module = MODULE_LIBRARY.find((item) => item.icon === name);
  if (!module) {
    content.innerHTML = "";
    return;
  }

  const text = MODULE_TEXT[activeLang] || MODULE_TEXT.tg;
  const facts = MODULE_FACTS[activeLang] || MODULE_FACTS.tg;
  const details = text[module.key] || MODULE_TEXT.tg[module.key] || [name, ""];
  const points = facts[module.key] || MODULE_FACTS.tg[module.key] || [];

  content.classList.add("panel");
  content.style.marginTop = "0.8rem";
  content.innerHTML = `
    <div class="panel-head"><h2>${details[0]}</h2></div>
    <p class="module-lead">${details[1]}</p>
    <ul class="module-points">${points.map((item) => `<li>${item}</li>`).join("")}</ul>
    <a class="module-open" href="action.html?action=${module.action}">${text.open}</a>
  `;
}

const MODULE_TEXT = {
  tg: {
    "project-controls": ["Идоракунии лоиҳа", "Параметрҳо, даста, марҳилаҳо ва доираи кор."],
    drawings: ["Нақшаҳо", "Нусхаҳо, бозбинӣ ва ишорагузорӣ."],
    rfi: ["Дархости маълумот", "Саволҳо ба муҳандис ва пайгирии ҷавоб."],
    submittals: ["Пешниҳодҳо", "Барнома ва тасдиқи мавод/таҷҳизот."],
    "daily-log": ["Сабти рӯзона", "Ҳодисаҳои рӯзона, обу ҳаво ва қувваи корӣ."],
    inspections: ["Санҷиш", "Рӯйхати санҷиш, қабул ва эродҳо."],
    "punch-list": ["Рӯйхати камбудиҳо", "Камбудиҳо, масъул ва муҳлат."],
    meetings: ["Ҷаласаҳо", "Протокол, қарор ва масъулон."],
    schedule: ["Ҷадвал", "Пешрафт ва роҳи муҳим."],
    budget: ["Буҷет", "Буҷет, пешбини ва фарқият."],
    "change-orders": ["Фармоишҳои тағйир", "Тағйирот, нарх ва тасдиқ."],
    invoices: ["Ҳисобномаҳо", "Ҳисобнома ва ҳолати пардохт."],
    commitments: ["Уҳдадориҳо", "Шартномаҳо ва уҳдадориҳои молиявӣ."],
    timesheets: ["Варақаи вақт", "Соатҳои корӣ ва тасдиқ."],
    documents: ["Ҳуҷҷатҳо", "Ҳуҷҷатҳо, версия ва дастрасӣ."],
    safety: ["Бехатарӣ", "Нозироти бехатарӣ ва сабти ҳодиса."],
    open: "Кушодан",
  },
  ru: {
    "project-controls": ["Управление проектом", "Параметры, команда, milestones и scope."],
    drawings: ["Чертежи", "Версии, ревизии и markups."],
    rfi: ["RFI", "Вопросы инженеру и контроль ответов."],
    submittals: ["Submittals", "План и согласование материалов/оборудования."],
    "daily-log": ["Daily Log", "Ежедневные события, погода и manpower."],
    inspections: ["Инспекции", "Чек-листы, приемка и замечания."],
    "punch-list": ["Punch List", "Дефекты, ответственный и срок."],
    meetings: ["Совещания", "Протоколы, решения и ответственные."],
    schedule: ["График", "Прогресс и critical path."],
    budget: ["Бюджет", "Бюджет, прогноз и отклонения."],
    "change-orders": ["Change Orders", "Изменения, стоимость и согласование."],
    invoices: ["Счета", "Инвойсы и статус оплаты."],
    commitments: ["Commitments", "Контракты и обязательства."],
    timesheets: ["Таймшиты", "Рабочие часы и согласование."],
    documents: ["Документы", "Файлы, версии и доступ."],
    safety: ["Безопасность", "Наблюдения и журнал инцидентов."],
    open: "Открыть",
  },
  en: {
    "project-controls": ["Project Controls", "Parameters, teams, milestones, and scope."],
    drawings: ["Drawings", "Versioning, revisions, and markups."],
    rfi: ["RFI", "Engineer questions and response tracking."],
    submittals: ["Submittals", "Material/equipment approval workflow."],
    "daily-log": ["Daily Log", "Daily events, weather, and manpower."],
    inspections: ["Inspections", "Checklists, acceptance, and observations."],
    "punch-list": ["Punch List", "Defects, owners, and due dates."],
    meetings: ["Meetings", "Minutes, decisions, and owners."],
    schedule: ["Schedule", "Progress and critical path tracking."],
    budget: ["Budget", "Budget, forecast, and variance."],
    "change-orders": ["Change Orders", "Pricing, impact, and approvals."],
    invoices: ["Invoices", "Billing and payment status."],
    commitments: ["Commitments", "Contracts and obligations."],
    timesheets: ["Timesheets", "Labor hours and approvals."],
    documents: ["Documents", "Controlled files and access."],
    safety: ["Safety", "Observations and incident log."],
    open: "Open",
  },
};

const MODULE_FACTS = {
  tg: {
    "project-controls": [
      "Project Directory, roles ва permissions",
      "Milestone ва baseline барои идоракунии иҷро",
      "Risk/issue tracking барои қарорҳои зуд",
    ],
    drawings: [
      "Revision management ва version history",
      "Markups аз мобил ва веб",
      "Паҳнкунии нақшаи ҷорӣ ба даста",
    ],
    rfi: [
      "Ҷавобгар ва муҳлати ҷавоб",
      "Thread-и саволу ҷавоб бо файлҳо",
      "Audit trail барои шаффофият",
    ],
    submittals: [
      "Register барои мавод ва таҷҳизот",
      "Review workflow бо status tracking",
      "Таърихчаи тасдиқ барои QA/QC",
    ],
    "daily-log": [
      "Обу ҳаво, manpower, таҷҳизот",
      "Ҳодисаҳои майдон ва таъхирҳо",
      "Ҳисоботи рӯзона барои офис",
    ],
    inspections: [
      "Checklist-ҳои стандартӣ",
      "Натиҷа бо фото/эзоҳ",
      "Corrective action бо муҳлат",
    ],
    "punch-list": [
      "Камбудӣ бо масъул ва deadline",
      "Статус: Open/In Progress/Closed",
      "Филтр аз рӯи минтақа ё подрядчик",
    ],
    meetings: [
      "Agenda ва minutes",
      "Қарорҳо ва action items",
      "Назорати иҷрои вазифаҳо",
    ],
    schedule: [
      "Пешрафти воқеӣ нисбат ба план",
      "Critical path назорат",
      "Огоҳӣ барои таъхири фаъолият",
    ],
    budget: [
      "Original budget ва revisions",
      "Forecast against actual cost",
      "Cost code breakdown",
    ],
    "change-orders": [
      "Тағйири scope ва нархгузорӣ",
      "Approval chain барои тарафҳо",
      "Таъсир ба буҷет ва график",
    ],
    invoices: [
      "Invoice status tracking",
      "Пайвасти ҳуҷҷатҳои тасдиқ",
      "Назорати муҳлати пардохт",
    ],
    commitments: [
      "PO/contract commitments",
      "Committed cost vs budget",
      "Пайгирии шартҳои шартнома",
    ],
    timesheets: [
      "Timecard барои бригадаҳо",
      "Approval workflow",
      "Интегратсия бо payroll",
    ],
    documents: [
      "Версия ва таърихи ҳуҷҷат",
      "Permission-based access",
      "Ҷустуҷӯи зуд аз рӯи метадата",
    ],
    safety: [
      "Observations ва incidents",
      "Corrective actions tracking",
      "Ҳисоботи Quality & Safety",
    ],
  },
  ru: {
    "project-controls": [
      "Project Directory, роли и права",
      "Milestones и baseline выполнения",
      "Отслеживание рисков и проблем",
    ],
    drawings: [
      "Управление ревизиями и версиями",
      "Markups с мобильного и веба",
      "Публикация актуального комплекта",
    ],
    rfi: [
      "Ответственный и срок ответа",
      "Переписка с вложениями",
      "Audit trail для прозрачности",
    ],
    submittals: [
      "Реестр материалов и оборудования",
      "Workflow согласования по статусам",
      "История утверждений для QA/QC",
    ],
    "daily-log": [
      "Погода, персонал, техника",
      "События площадки и задержки",
      "Ежедневный отчет для офиса",
    ],
    inspections: [
      "Стандартизированные чек-листы",
      "Результаты с фото и комментариями",
      "Корректирующие действия со сроком",
    ],
    "punch-list": [
      "Дефекты с ответственным и дедлайном",
      "Статусы: Open/In Progress/Closed",
      "Фильтр по зоне и подрядчику",
    ],
    meetings: [
      "Повестка и протокол",
      "Решения и action items",
      "Контроль исполнения задач",
    ],
    schedule: [
      "Факт против плана",
      "Контроль critical path",
      "Оповещения о задержках",
    ],
    budget: [
      "Исходный бюджет и ревизии",
      "Forecast против факта затрат",
      "Разбивка по cost codes",
    ],
    "change-orders": [
      "Изменение scope и стоимости",
      "Цепочка согласований",
      "Влияние на бюджет и сроки",
    ],
    invoices: [
      "Отслеживание статуса счета",
      "Привязка подтверждающих документов",
      "Контроль сроков оплаты",
    ],
    commitments: [
      "PO/контрактные обязательства",
      "Committed cost против бюджета",
      "Контроль условий договоров",
    ],
    timesheets: [
      "Timecard для бригад",
      "Workflow согласования часов",
      "Интеграция с payroll",
    ],
    documents: [
      "Версии и история документов",
      "Доступ по ролям",
      "Быстрый поиск по метаданным",
    ],
    safety: [
      "Observations и incidents",
      "Контроль corrective actions",
      "Отчеты Quality & Safety",
    ],
  },
  en: {
    "project-controls": [
      "Project Directory, roles, and permissions",
      "Milestones and execution baseline",
      "Risk and issue tracking",
    ],
    drawings: [
      "Revision and version management",
      "Mobile and web markups",
      "Publish current drawing set",
    ],
    rfi: [
      "Owner assignment and due dates",
      "Question threads with attachments",
      "Audit trail for transparency",
    ],
    submittals: [
      "Material and equipment register",
      "Status-based review workflow",
      "Approval history for QA/QC",
    ],
    "daily-log": [
      "Weather, labor, and equipment",
      "Field events and delays",
      "Daily reporting to office",
    ],
    inspections: [
      "Standardized checklists",
      "Photo-backed inspection results",
      "Corrective actions with due dates",
    ],
    "punch-list": [
      "Defects with owner and due date",
      "Statuses: Open/In Progress/Closed",
      "Filter by area or contractor",
    ],
    meetings: [
      "Agenda and meeting minutes",
      "Decisions and action items",
      "Task follow-up tracking",
    ],
    schedule: [
      "Actual progress vs plan",
      "Critical path monitoring",
      "Delay alerts and look-ahead",
    ],
    budget: [
      "Original budget and revisions",
      "Forecast against actual cost",
      "Cost code-level breakdown",
    ],
    "change-orders": [
      "Scope and pricing changes",
      "Multi-step approval chain",
      "Budget and schedule impact",
    ],
    invoices: [
      "Invoice status tracking",
      "Supporting document linkage",
      "Payment due-date control",
    ],
    commitments: [
      "PO and contract commitments",
      "Committed cost versus budget",
      "Contract term tracking",
    ],
    timesheets: [
      "Crew timecards",
      "Hour approval workflow",
      "Payroll-ready labor data",
    ],
    documents: [
      "Versioned document history",
      "Permission-based access",
      "Metadata-driven search",
    ],
    safety: [
      "Observations and incidents",
      "Corrective action tracking",
      "Quality & Safety reporting",
    ],
  },
};

function getLang() {
  const stored = localStorage.getItem(LANG_KEY);
  if (stored && I18N[stored]) {
    return stored;
  }
  return "tg";
}

function setLang(lang) {
  localStorage.setItem(LANG_KEY, lang);
}

function t(lang, group, key) {
  return I18N[lang]?.[group]?.[key] || I18N.tg[group]?.[key] || key;
}

function decorateHeaderQuickActions(lang) {
  const navWrap = document.querySelector(".nav-wrap");
  const menuShell = navWrap?.querySelector(".menu-shell");

  if (!navWrap || !menuShell || navWrap.querySelector(".header-quick-actions")) {
    return;
  }

  const row = document.createElement("div");
  row.className = "header-quick-actions";

  const leftSlot = document.createElement("div");
  leftSlot.className = "header-quick-slot left";

  const backButton = document.createElement("button");
  backButton.type = "button";
  backButton.className = "header-icon-btn";
  backButton.setAttribute("aria-label", t(lang, "common", "back"));
  backButton.innerHTML = '<span class="header-icon-glyph" aria-hidden="true">&#8592;</span>';
  backButton.addEventListener("click", () => {
    if (window.history.length > 1) {
      window.history.back();
      return;
    }
    window.location.href = "index.html";
  });

  const rightSlot = document.createElement("div");
  rightSlot.className = "header-quick-slot right";

  const centerSlot = document.createElement("div");
  centerSlot.className = "header-quick-slot center";

  const profileLink = document.createElement("a");
  profileLink.className = "header-icon-btn";
  profileLink.href = "settings.html";
  profileLink.setAttribute("aria-label", t(lang, "common", "profile"));
  profileLink.innerHTML = '<span class="header-icon-glyph" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></svg></span>';

  leftSlot.append(backButton);
  rightSlot.append(profileLink);
  row.append(leftSlot, centerSlot, rightSlot);
  navWrap.insertBefore(row, menuShell);
}

function buildLanguageSwitcher(lang) {
  const headerActions = document.querySelector(".header-actions");
  if (!headerActions || headerActions.querySelector(".lang-switcher")) {
    return;
  }

  const wrap = document.createElement("div");
  wrap.className = "lang-switcher";
  wrap.setAttribute("aria-label", t(lang, "common", "language"));

  [
    ["tg", "TG"],
    ["ru", "RU"],
    ["en", "EN"],
  ].forEach(([code, label]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lang-btn";
    btn.dataset.lang = code;
    btn.textContent = label;
    if (code === lang) {
      btn.classList.add("active");
    }
    btn.addEventListener("click", () => {
      setLang(code);
      window.location.reload();
    });
    wrap.append(btn);
  });

  headerActions.prepend(wrap);
}

function translateNavbar(lang) {
  const navLinks = document.querySelectorAll(".main-nav a[data-nav]");
  navLinks.forEach((link) => {
    const key = link.dataset.nav;
    if (!key) {
      return;
    }
    link.textContent = t(lang, "nav", key);
  });
}

function enforceNavbarRemovals() {
  const nav = document.querySelector(".main-nav");
  if (nav) {
    nav.querySelectorAll("a[data-nav='salary'], a[data-nav='settings']").forEach((link) => link.remove());
  }

  const headerActions = document.querySelector(".header-actions");
  if (headerActions) {
    headerActions.querySelectorAll("a").forEach((link) => {
      const href = (link.getAttribute("href") || "").toLowerCase();
      if (href.includes("dashboard-add-worker") || href.includes("dashboard-add-project")) {
        link.remove();
      }
    });
  }
}

function translateDashboard(lang) {
  if (pageName !== "dashboard") {
    return;
  }

  const eyebrow = document.querySelector("[data-i18n='dashboard.eyebrow']");
  const title = document.querySelector("[data-i18n='dashboard.title']");
  const lead = document.querySelector("[data-i18n='dashboard.lead']");
  const modulesTitle = document.querySelector("[data-i18n='dashboard.modulesTitle']");
  const modulesLead = document.querySelector("[data-i18n='dashboard.modulesLead']");

  if (eyebrow) eyebrow.textContent = I18N[lang].dashboard.eyebrow;
  if (title) title.textContent = I18N[lang].dashboard.title;
  if (lead) lead.textContent = I18N[lang].dashboard.lead;
  if (modulesTitle) modulesTitle.textContent = I18N[lang].dashboard.modulesTitle;
  if (modulesLead) modulesLead.textContent = I18N[lang].dashboard.modulesLead;
}

function renderModuleHub(lang) {
  const grid = document.getElementById("procoreModuleGrid");
  if (!grid) {
    return;
  }

  grid.classList.add("dashboard");

  grid.innerHTML = MODULE_LIBRARY.map((module) => {
    const text = MODULE_TEXT[lang] || MODULE_TEXT.tg;
    const details = text[module.key] || MODULE_TEXT.tg[module.key] || [module.key, ""];
    const label = `${module.icon} ${details[0]}`;
    return `<button class="module-btn" onclick="openModule('${module.icon}')">${label}</button>`;
  }).join("");

  if (MODULE_LIBRARY.length > 0) {
    openModule(MODULE_LIBRARY[0].icon);
  }
}

function highlightCurrentNav() {
  const navLinks = document.querySelectorAll(".main-nav a[data-nav]");
  if (!pageName || navLinks.length === 0) {
    return;
  }

  navLinks.forEach((link) => {
    if (link.dataset.nav === pageName) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}

function translateCommonActionButtons(lang) {
  const headerActions = document.querySelectorAll(".header-actions a");
  headerActions.forEach((link) => {
    const href = link.getAttribute("href") || "";
    const query = href.split("action=")[1];
    if (query && I18N[lang].actions[query]) {
      link.textContent = I18N[lang].actions[query];
    }
  });
}

function buildFooterButtons(lang) {
  const footerWrap = document.querySelector(".footer-wrap");
  if (!footerWrap) {
    return;
  }

  const labels = I18N[lang]?.common || I18N.tg.common;
  const existingContact = footerWrap.querySelector(".contact-telegram-btn");
  if (!existingContact) {
    return;
  }

  let actionsRow = footerWrap.querySelector(".footer-actions");
  if (!actionsRow) {
    actionsRow = document.createElement("div");
    actionsRow.className = "footer-actions";
    footerWrap.innerHTML = "";
    footerWrap.append(actionsRow);
  }

  const ensureFooterFab = (kind, href, label, iconSvg) => {
    let link = actionsRow.querySelector(`.footer-fab.${kind}`);
    if (!link) {
      link = document.createElement("a");
      link.className = `footer-fab ${kind}`;
      link.href = href;
      actionsRow.append(link);
    }

    link.setAttribute("aria-label", label);
    link.innerHTML = `<span class="footer-fab-icon" aria-hidden="true">${iconSvg}</span><span class="footer-fab-label">${label}</span>`;
    return link;
  };

  const schemeBtn = ensureFooterFab(
    "scheme",
    "action.html?action=building-scheme",
    labels.scheme,
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h7M7 16h4"/></svg>'
  );

  const cameraBtn = ensureFooterFab(
    "camera",
    "action.html?action=camera-hub",
    labels.camera,
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h3l2-2h6l2 2h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/><circle cx="12" cy="13" r="4"/></svg>'
  );

  let contactBtn = actionsRow.querySelector(".contact-telegram-btn");
  if (!contactBtn) {
    contactBtn = existingContact;
    actionsRow.append(contactBtn);
  }

  contactBtn.setAttribute("aria-label", labels.contact);
  const labelEl = contactBtn.querySelector(".contact-label");
  if (labelEl) {
    labelEl.textContent = labels.contact;
  }

  let iconEl = contactBtn.querySelector(".contact-icon, .contact-arrow");
  if (!iconEl) {
    iconEl = document.createElement("span");
    contactBtn.append(iconEl);
  }
  iconEl.className = "contact-icon";
  iconEl.setAttribute("aria-hidden", "true");
  iconEl.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.9 19.9 0 0 1-8.7-3.1A19.6 19.6 0 0 1 5.2 12.9 19.9 19.9 0 0 1 2.1 4.1 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.4 2.1L8 9.6a16 16 0 0 0 6.4 6.4l1.2-1.2a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.6A2 2 0 0 1 22 16.9z"/></svg>';

  actionsRow.innerHTML = "";
  actionsRow.append(schemeBtn, contactBtn, cameraBtn);
}

function boot() {
  const lang = getLang();
  document.documentElement.lang = lang;

  enforceNavbarRemovals();
  decorateHeaderQuickActions(lang);
  buildLanguageSwitcher(lang);
  translateNavbar(lang);
  highlightCurrentNav();
  translateDashboard(lang);
  renderModuleHub(lang);
  buildFooterButtons(lang);
  translateCommonActionButtons(lang);
}

boot();
