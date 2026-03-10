const LANG_KEY = "bc_lang";

const ACTION_I18N = {
  tg: {
    unknownTitle: "Амал",
    unknownDesc: "Барои ин амал workflow омода аст.",
    step1: "Қадами 1: Маълумоти заруриро ворид кунед.",
    step2: "Қадами 2: Санҷиш ва валидацияро иҷро кунед.",
    step3: "Қадами 3: Амалиётро тасдиқ ва сабт намоед.",
    backTo: "Бозгашт ба",
    moduleHome: "Асоси",
  },
  ru: {
    unknownTitle: "Действие",
    unknownDesc: "Для этого действия подготовлен рабочий процесс.",
    step1: "Шаг 1: Введите необходимые данные.",
    step2: "Шаг 2: Выполните проверку и валидацию.",
    step3: "Шаг 3: Подтвердите и сохраните операцию.",
    backTo: "Назад к",
    moduleHome: "Главная",
  },
  en: {
    unknownTitle: "Action",
    unknownDesc: "A workflow is prepared for this action.",
    step1: "Step 1: Enter required information.",
    step2: "Step 2: Run checks and validation.",
    step3: "Step 3: Confirm and save the operation.",
    backTo: "Back to",
    moduleHome: "Home",
  },
};

const ACTIONS = {
  "dashboard-export-pdf": {
    moduleHref: "index.html",
    moduleTitle: { tg: "Асоси", ru: "Главная", en: "Home" },
    title: { tg: "Экспорт PDF", ru: "Экспорт PDF", en: "Export PDF" },
    description: {
      tg: "Ҳисоботи консолидатсионии лоиҳа ба PDF содир мешавад.",
      ru: "Сводный отчет проекта экспортируется в PDF.",
      en: "Consolidated project report is exported to PDF.",
    },
  },
  "projects-setup": {
    moduleHref: "objects.html",
    moduleTitle: { tg: "Иншоот", ru: "Объекты", en: "Projects" },
    title: { tg: "Project Setup", ru: "Настройка проекта", en: "Project Setup" },
    description: {
      tg: "Календар, team, permissions ва baseline-и лоиҳа танзим мешавад.",
      ru: "Настраиваются календарь, команда, права и baseline проекта.",
      en: "Project calendar, team, permissions, and baseline are configured.",
    },
  },
  "drawings-upload": {
    moduleHref: "objects.html",
    moduleTitle: { tg: "Drawingҳо", ru: "Чертежи", en: "Drawings" },
    title: { tg: "Upload Drawing", ru: "Загрузка чертежа", en: "Upload Drawing" },
    description: {
      tg: "Нақшаҳо бо revision ва version control ворид мешаванд.",
      ru: "Чертежи загружаются с ревизиями и контролем версий.",
      en: "Drawings are uploaded with revision and version control.",
    },
  },
  "rfi-create": {
    moduleHref: "reports.html",
    moduleTitle: { tg: "RFI", ru: "RFI", en: "RFI" },
    title: { tg: "Сохтани RFI", ru: "Создать RFI", en: "Create RFI" },
    description: {
      tg: "Савол ба муҳандис сабт ва барои approval фиристода мешавад.",
      ru: "Вопрос инженеру регистрируется и отправляется на согласование.",
      en: "Engineer query is registered and sent for approval.",
    },
  },
  "submittals-register": {
    moduleHref: "materials.html",
    moduleTitle: { tg: "Submittals", ru: "Submittals", en: "Submittals" },
    title: { tg: "Реестри Submittal", ru: "Реестр Submittal", en: "Submittal Register" },
    description: {
      tg: "Мавод ва таҷҳизот барои тасдиқи техникӣ фиристода мешаванд.",
      ru: "Материалы и оборудование отправляются на техсогласование.",
      en: "Materials/equipment are submitted for technical approval.",
    },
  },
  "dailylog-entry": {
    moduleHref: "reports.html",
    moduleTitle: { tg: "Daily Log", ru: "Daily Log", en: "Daily Log" },
    title: { tg: "Сабти Daily Log", ru: "Запись Daily Log", en: "Daily Log Entry" },
    description: {
      tg: "Обу ҳаво, manpower ва пешрафти рӯзона сабт мешавад.",
      ru: "Фиксируются погода, manpower и дневной прогресс.",
      en: "Weather, manpower, and daily progress are logged.",
    },
  },
  "inspections-run": {
    moduleHref: "reports.html",
    moduleTitle: { tg: "Inspection", ru: "Инспекции", en: "Inspections" },
    title: { tg: "Оғози Inspection", ru: "Запуск инспекции", en: "Run Inspection" },
    description: {
      tg: "Чек-лист иҷро шуда, натиҷаҳо ба сабт мегузаранд.",
      ru: "Чек-лист выполняется, результаты фиксируются.",
      en: "Checklist is executed and results are captured.",
    },
  },
  "punchlist-create": {
    moduleHref: "objects.html",
    moduleTitle: { tg: "Punch List", ru: "Punch List", en: "Punch List" },
    title: { tg: "Сохтани Punch Item", ru: "Создать Punch Item", en: "Create Punch Item" },
    description: {
      tg: "Камбудӣ бо owner ва deadline сабт мешавад.",
      ru: "Дефект фиксируется с ответственным и дедлайном.",
      en: "Defect is logged with owner and due date.",
    },
  },
  "meetings-minutes": {
    moduleHref: "blog.html",
    moduleTitle: { tg: "Meetings", ru: "Совещания", en: "Meetings" },
    title: { tg: "Minutes", ru: "Протокол", en: "Meeting Minutes" },
    description: {
      tg: "Қарорҳо ва вазифаҳои вохӯрӣ расман сабт мешаванд.",
      ru: "Решения и задачи совещания оформляются в протокол.",
      en: "Meeting decisions and tasks are recorded formally.",
    },
  },
  "schedule-update": {
    moduleHref: "objects.html",
    moduleTitle: { tg: "Schedule", ru: "График", en: "Schedule" },
    title: { tg: "Навсозии график", ru: "Обновить график", en: "Update Schedule" },
    description: {
      tg: "Критикал пайт ва ҷадвали иҷро нав карда мешавад.",
      ru: "Critical path и график выполнения обновляются.",
      en: "Critical path and execution schedule are updated.",
    },
  },
  "budget-review": {
    moduleHref: "reports.html",
    moduleTitle: { tg: "Budget", ru: "Бюджет", en: "Budget" },
    title: { tg: "Таҳлили буҷет", ru: "Анализ бюджета", en: "Budget Review" },
    description: {
      tg: "Forecast, committed cost ва variance таҳлил мешаванд.",
      ru: "Анализируются forecast, committed cost и отклонения.",
      en: "Forecast, committed costs, and variance are reviewed.",
    },
  },
  "changeorders-create": {
    moduleHref: "objects.html",
    moduleTitle: { tg: "Change Orders", ru: "Change Orders", en: "Change Orders" },
    title: { tg: "Change Order", ru: "Change Order", en: "Create Change Order" },
    description: {
      tg: "Тағйироти scope ва таъсири молиявӣ тасдиқ мешавад.",
      ru: "Согласуется изменение scope и финансовый эффект.",
      en: "Scope change and financial impact are approved.",
    },
  },
  "invoices-submit": {
    moduleHref: "salary.html",
    moduleTitle: { tg: "Invoices", ru: "Счета", en: "Invoices" },
    title: { tg: "Ирсоли invoice", ru: "Отправка счета", en: "Submit Invoice" },
    description: {
      tg: "Ҳисобнома барои пардохт ба workflow фиристода мешавад.",
      ru: "Счет отправляется в workflow на оплату.",
      en: "Invoice is routed through payment workflow.",
    },
  },
  "commitments-track": {
    moduleHref: "objects.html",
    moduleTitle: { tg: "Commitments", ru: "Commitments", en: "Commitments" },
    title: { tg: "Назорати commitments", ru: "Контроль commitments", en: "Track Commitments" },
    description: {
      tg: "Шартномаҳо ва уҳдадориҳои молиявӣ пайгирӣ мешаванд.",
      ru: "Контракты и финансовые обязательства отслеживаются.",
      en: "Contracts and financial commitments are tracked.",
    },
  },
  "timesheets-approve": {
    moduleHref: "workers.html",
    moduleTitle: { tg: "Timesheets", ru: "Таймшиты", en: "Timesheets" },
    title: { tg: "Тасдиқи timesheet", ru: "Согласование таймшита", en: "Approve Timesheet" },
    description: {
      tg: "Соатҳои корӣ тафтиш ва тасдиқ мешаванд.",
      ru: "Рабочие часы проверяются и согласуются.",
      en: "Labor hours are checked and approved.",
    },
  },
  "documents-control": {
    moduleHref: "blog.html",
    moduleTitle: { tg: "Documents", ru: "Документы", en: "Documents" },
    title: { tg: "Control Documents", ru: "Контроль документов", en: "Document Control" },
    description: {
      tg: "Версия, дастрасӣ ва таърихи ҳуҷҷатҳо идора мешавад.",
      ru: "Управляются версии, доступ и история документов.",
      en: "Versions, access, and document history are controlled.",
    },
  },
  "safety-observation": {
    moduleHref: "reports.html",
    moduleTitle: { tg: "Safety", ru: "Безопасность", en: "Safety" },
    title: { tg: "Safety Observation", ru: "Наблюдение по безопасности", en: "Safety Observation" },
    description: {
      tg: "Мушоҳидаҳои бехатарӣ ва incident-ҳо сабт мешаванд.",
      ru: "Фиксируются наблюдения по безопасности и инциденты.",
      en: "Safety observations and incidents are recorded.",
    },
  },
};

function getLang() {
  const lang = localStorage.getItem(LANG_KEY);
  if (lang === "ru" || lang === "en" || lang === "tg") {
    return lang;
  }
  return "tg";
}

function getActionKey() {
  const params = new URLSearchParams(window.location.search);
  return params.get("action") || "";
}

function renderActionPage() {
  const lang = getLang();
  const i18n = ACTION_I18N[lang] || ACTION_I18N.tg;
  const key = getActionKey();
  const item = ACTIONS[key];

  const titleEl = document.getElementById("actionTitle");
  const descriptionEl = document.getElementById("actionDescription");
  const stepsEl = document.getElementById("actionSteps");
  const backBtn = document.getElementById("backModuleBtn");

  if (!titleEl || !descriptionEl || !stepsEl || !backBtn) {
    return;
  }

  const title = item?.title?.[lang] || i18n.unknownTitle;
  const description = item?.description?.[lang] || i18n.unknownDesc;
  const moduleTitle = item?.moduleTitle?.[lang] || i18n.moduleHome;
  const moduleHref = item?.moduleHref || "index.html";

  titleEl.textContent = title;
  descriptionEl.textContent = description;
  backBtn.textContent = `${i18n.backTo} ${moduleTitle}`;
  backBtn.href = moduleHref;

  const steps = [i18n.step1, i18n.step2, i18n.step3];
  stepsEl.innerHTML = steps.map((text) => `<li><span class="dot"></span>${text}</li>`).join("");
}

renderActionPage();
