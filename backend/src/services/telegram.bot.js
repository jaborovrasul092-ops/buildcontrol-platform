const { Telegraf, Markup } = require("telegraf");
const Report = require("../models/report.model");
const BotProfile = require("../models/botProfile.model");
const BotOrder = require("../models/botOrder.model");

const ALLOWED_REPORT_TYPES = new Set([
  "project_cost",
  "worker_salary",
  "material_usage",
  "equipment_usage",
]);

const I18N = {
  tg: {
    welcome: "BuildControl Bot фаъол шуд.",
    help: "Фармонҳо:\n/start\n/help\n/lang\n/role\n/report <type> | <title> | <details>\n/alert <text>\n/order <role> | <title> | <details>\n/accept <ORDER_CODE>\n/approve <ORDER_CODE>\n/reject <ORDER_CODE>\n/orders",
    roleSet: "Нақш нав шуд:",
    langSet: "Забон иваз шуд:",
    noPermission: "Шумо барои ин амал иҷозат надоред.",
    badFormat: "Формат нодуруст аст.",
    reportSaved: "Гузориш сабт шуд:",
    alertSent: "Огоҳӣ фиристода шуд.",
    orderCreated: "Фармон сабт шуд:",
    orderAccepted: "Фармон қабул шуд:",
    orderApproved: "Фармон тасдиқ шуд:",
    orderRejected: "Фармон рад шуд:",
    orderNotFound: "Фармон ёфт нашуд.",
    chooseLang: "Забонро интихоб кунед:",
    chooseRole: "Нақшро интихоб кунед:",
    yourRole: "Нақши шумо:",
    reportTypes: "Навъҳо: project_cost, worker_salary, material_usage, equipment_usage",
    usageReport: "Истифода: /report <type> | <title> | <details>",
    usageAlert: "Истифода: /alert <text>",
    usageOrder: "Истифода: /order <admin|engineer|brigadier> | <title> | <details>",
    usageCode: "Истифода: /accept <ORDER_CODE> ё /approve <ORDER_CODE> ё /reject <ORDER_CODE>",
    noOrders: "Фармони фаъол нест.",
    ordersTitle: "Фармонҳои охирин:",
    roles: { admin: "Админ", engineer: "Муҳандис", brigadier: "Бригадир" },
    status: { new: "нав", accepted: "қабул", approved: "тасдиқ", rejected: "рад" },
  },
  ru: {
    welcome: "BuildControl Bot запущен.",
    help: "Команды:\n/start\n/help\n/lang\n/role\n/report <type> | <title> | <details>\n/alert <text>\n/order <role> | <title> | <details>\n/accept <ORDER_CODE>\n/approve <ORDER_CODE>\n/reject <ORDER_CODE>\n/orders",
    roleSet: "Роль обновлена:",
    langSet: "Язык изменен:",
    noPermission: "У вас нет прав для этого действия.",
    badFormat: "Неверный формат.",
    reportSaved: "Отчет сохранен:",
    alertSent: "Оповещение отправлено.",
    orderCreated: "Поручение создано:",
    orderAccepted: "Поручение принято:",
    orderApproved: "Поручение подтверждено:",
    orderRejected: "Поручение отклонено:",
    orderNotFound: "Поручение не найдено.",
    chooseLang: "Выберите язык:",
    chooseRole: "Выберите роль:",
    yourRole: "Ваша роль:",
    reportTypes: "Типы: project_cost, worker_salary, material_usage, equipment_usage",
    usageReport: "Использование: /report <type> | <title> | <details>",
    usageAlert: "Использование: /alert <text>",
    usageOrder: "Использование: /order <admin|engineer|brigadier> | <title> | <details>",
    usageCode: "Использование: /accept <ORDER_CODE> или /approve <ORDER_CODE> или /reject <ORDER_CODE>",
    noOrders: "Активных поручений нет.",
    ordersTitle: "Последние поручения:",
    roles: { admin: "Админ", engineer: "Инженер", brigadier: "Бригадир" },
    status: { new: "новое", accepted: "принято", approved: "подтверждено", rejected: "отклонено" },
  },
  en: {
    welcome: "BuildControl Bot is running.",
    help: "Commands:\n/start\n/help\n/lang\n/role\n/report <type> | <title> | <details>\n/alert <text>\n/order <role> | <title> | <details>\n/accept <ORDER_CODE>\n/approve <ORDER_CODE>\n/reject <ORDER_CODE>\n/orders",
    roleSet: "Role updated:",
    langSet: "Language changed:",
    noPermission: "You do not have permission for this action.",
    badFormat: "Invalid format.",
    reportSaved: "Report saved:",
    alertSent: "Alert sent.",
    orderCreated: "Order created:",
    orderAccepted: "Order accepted:",
    orderApproved: "Order approved:",
    orderRejected: "Order rejected:",
    orderNotFound: "Order not found.",
    chooseLang: "Choose language:",
    chooseRole: "Choose role:",
    yourRole: "Your role:",
    reportTypes: "Types: project_cost, worker_salary, material_usage, equipment_usage",
    usageReport: "Usage: /report <type> | <title> | <details>",
    usageAlert: "Usage: /alert <text>",
    usageOrder: "Usage: /order <admin|engineer|brigadier> | <title> | <details>",
    usageCode: "Usage: /accept <ORDER_CODE> or /approve <ORDER_CODE> or /reject <ORDER_CODE>",
    noOrders: "No active orders.",
    ordersTitle: "Recent orders:",
    roles: { admin: "Admin", engineer: "Engineer", brigadier: "Brigadier" },
    status: { new: "new", accepted: "accepted", approved: "approved", rejected: "rejected" },
  },
};

function t(lang, key) {
  return I18N[lang]?.[key] || I18N.tg[key] || key;
}

function roleLabel(lang, role) {
  return I18N[lang]?.roles?.[role] || role;
}

function statusLabel(lang, status) {
  return I18N[lang]?.status?.[status] || status;
}

function fullNameFromTelegramUser(user) {
  return [user.first_name, user.last_name].filter(Boolean).join(" ").trim();
}

function orderCode() {
  return `ORD-${Date.now().toString(36).toUpperCase()}`;
}

async function getOrCreateProfile(ctx) {
  const chatId = String(ctx.from.id);
  const update = {
    username: ctx.from.username || "",
    fullName: fullNameFromTelegramUser(ctx.from),
  };

  let profile = await BotProfile.findOne({ chatId });
  if (!profile) {
    profile = await BotProfile.create({ chatId, ...update });
    return profile;
  }

  await BotProfile.updateOne({ chatId }, { $set: update });
  return BotProfile.findOne({ chatId });
}

async function broadcastToRoles(bot, roles, text) {
  const profiles = await BotProfile.find({ role: { $in: roles } }).select("chatId");
  await Promise.all(
    profiles.map(async (profile) => {
      try {
        await bot.telegram.sendMessage(profile.chatId, text);
      } catch (_error) {
        // Ignore delivery errors for unreachable chats.
      }
    })
  );
}

function buildOrderLine(lang, order) {
  return `${order.code} | ${roleLabel(lang, order.fromRole)} -> ${roleLabel(lang, order.toRole)} | ${statusLabel(lang, order.status)} | ${order.title}`;
}

async function startTelegramBot() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.warn("Telegram bot is disabled: TELEGRAM_BOT_TOKEN is not set");
    return null;
  }

  const bot = new Telegraf(token);

  bot.use(async (ctx, next) => {
    if (!ctx.from) {
      return next();
    }
    ctx.state.profile = await getOrCreateProfile(ctx);
    return next();
  });

  bot.start(async (ctx) => {
    const lang = ctx.state.profile.lang || "tg";
    await ctx.reply(`${t(lang, "welcome")}\n\n${t(lang, "help")}`);
  });

  bot.command("help", async (ctx) => {
    const lang = ctx.state.profile.lang || "tg";
    await ctx.reply(t(lang, "help"));
  });

  bot.command("lang", async (ctx) => {
    const lang = ctx.state.profile.lang || "tg";
    await ctx.reply(
      t(lang, "chooseLang"),
      Markup.inlineKeyboard([
        [Markup.button.callback("TJ", "lang:tg"), Markup.button.callback("RU", "lang:ru"), Markup.button.callback("EN", "lang:en")],
      ])
    );
  });

  bot.command("role", async (ctx) => {
    const lang = ctx.state.profile.lang || "tg";
    await ctx.reply(
      t(lang, "chooseRole"),
      Markup.inlineKeyboard([
        [
          Markup.button.callback(roleLabel(lang, "admin"), "role:admin"),
          Markup.button.callback(roleLabel(lang, "engineer"), "role:engineer"),
          Markup.button.callback(roleLabel(lang, "brigadier"), "role:brigadier"),
        ],
      ])
    );
  });

  bot.action(/^lang:(tg|ru|en)$/, async (ctx) => {
    const nextLang = ctx.match[1];
    await BotProfile.updateOne({ chatId: String(ctx.from.id) }, { $set: { lang: nextLang } });
    await ctx.answerCbQuery();
    await ctx.reply(`${t(nextLang, "langSet")} ${nextLang.toUpperCase()}`);
  });

  bot.action(/^role:(admin|engineer|brigadier)$/, async (ctx) => {
    const role = ctx.match[1];
    const profile = await BotProfile.findOneAndUpdate(
      { chatId: String(ctx.from.id) },
      { $set: { role } },
      { new: true }
    );
    const lang = profile?.lang || "tg";
    await ctx.answerCbQuery();
    await ctx.reply(`${t(lang, "roleSet")} ${roleLabel(lang, role)}`);
  });

  bot.command("report", async (ctx) => {
    const profile = ctx.state.profile;
    const lang = profile.lang || "tg";
    const body = (ctx.message.text || "").replace(/^\/report\s*/i, "");

    if (!body.includes("|")) {
      await ctx.reply(`${t(lang, "usageReport")}\n${t(lang, "reportTypes")}`);
      return;
    }

    const [typeRaw, titleRaw, ...detailsParts] = body.split("|").map((x) => x.trim());
    const type = typeRaw;
    const title = titleRaw;
    const details = detailsParts.join(" | ").trim();

    if (!ALLOWED_REPORT_TYPES.has(type) || !title) {
      await ctx.reply(`${t(lang, "badFormat")}\n${t(lang, "usageReport")}\n${t(lang, "reportTypes")}`);
      return;
    }

    const report = await Report.create({
      type,
      title,
      payload: {
        details,
        source: "telegram",
        createdByChatId: profile.chatId,
        createdByRole: profile.role,
      },
    });

    await ctx.reply(`${t(lang, "reportSaved")} ${report._id}`);
    await broadcastToRoles(
      bot,
      ["admin", "engineer"],
      `[REPORT] ${roleLabel(lang, profile.role)}: ${title} (${type})`
    );
  });

  bot.command("alert", async (ctx) => {
    const profile = ctx.state.profile;
    const lang = profile.lang || "tg";
    if (!["admin", "engineer"].includes(profile.role)) {
      await ctx.reply(t(lang, "noPermission"));
      return;
    }

    const text = (ctx.message.text || "").replace(/^\/alert\s*/i, "").trim();
    if (!text) {
      await ctx.reply(t(lang, "usageAlert"));
      return;
    }

    await broadcastToRoles(bot, ["admin", "engineer", "brigadier"], `[ALERT] ${text}`);
    await ctx.reply(t(lang, "alertSent"));
  });

  bot.command("order", async (ctx) => {
    const profile = ctx.state.profile;
    const lang = profile.lang || "tg";
    if (!["admin", "engineer"].includes(profile.role)) {
      await ctx.reply(t(lang, "noPermission"));
      return;
    }

    const body = (ctx.message.text || "").replace(/^\/order\s*/i, "");
    if (!body.includes("|")) {
      await ctx.reply(t(lang, "usageOrder"));
      return;
    }

    const [toRoleRaw, titleRaw, ...descParts] = body.split("|").map((x) => x.trim());
    const toRole = toRoleRaw?.toLowerCase();
    const title = titleRaw;
    const description = descParts.join(" | ").trim();

    if (!toRole || !["admin", "engineer", "brigadier"].includes(toRole) || !title) {
      await ctx.reply(`${t(lang, "badFormat")}\n${t(lang, "usageOrder")}`);
      return;
    }

    const order = await BotOrder.create({
      code: orderCode(),
      title,
      description,
      toRole,
      fromRole: profile.role,
      createdByChatId: profile.chatId,
    });

    await ctx.reply(`${t(lang, "orderCreated")} ${order.code}`);

    const orderText = `[ORDER] ${buildOrderLine(lang, order)}\n${description || ""}`;
    await broadcastToRoles(bot, [toRole, "admin", "engineer"], orderText);
  });

  bot.command("accept", async (ctx) => {
    const profile = ctx.state.profile;
    const lang = profile.lang || "tg";
    const code = (ctx.message.text || "").replace(/^\/accept\s*/i, "").trim().toUpperCase();

    if (!code) {
      await ctx.reply(t(lang, "usageCode"));
      return;
    }

    const order = await BotOrder.findOne({ code });
    if (!order) {
      await ctx.reply(t(lang, "orderNotFound"));
      return;
    }

    if (order.toRole !== profile.role) {
      await ctx.reply(t(lang, "noPermission"));
      return;
    }

    order.status = "accepted";
    order.acceptedByChatId = profile.chatId;
    await order.save();

    await ctx.reply(`${t(lang, "orderAccepted")} ${order.code}`);
    await broadcastToRoles(
      bot,
      ["admin", "engineer"],
      `[ORDER] ${buildOrderLine(lang, order)}`
    );
  });

  bot.command("approve", async (ctx) => {
    const profile = ctx.state.profile;
    const lang = profile.lang || "tg";
    if (!["admin", "engineer"].includes(profile.role)) {
      await ctx.reply(t(lang, "noPermission"));
      return;
    }

    const code = (ctx.message.text || "").replace(/^\/approve\s*/i, "").trim().toUpperCase();
    if (!code) {
      await ctx.reply(t(lang, "usageCode"));
      return;
    }

    const order = await BotOrder.findOne({ code });
    if (!order) {
      await ctx.reply(t(lang, "orderNotFound"));
      return;
    }

    order.status = "approved";
    order.approvedByChatId = profile.chatId;
    order.approvedAt = new Date();
    await order.save();

    await ctx.reply(`${t(lang, "orderApproved")} ${order.code}`);
    await broadcastToRoles(bot, ["admin", "engineer", "brigadier"], `[ORDER] ${buildOrderLine(lang, order)}`);
  });

  bot.command("reject", async (ctx) => {
    const profile = ctx.state.profile;
    const lang = profile.lang || "tg";
    if (!["admin", "engineer"].includes(profile.role)) {
      await ctx.reply(t(lang, "noPermission"));
      return;
    }

    const code = (ctx.message.text || "").replace(/^\/reject\s*/i, "").trim().toUpperCase();
    if (!code) {
      await ctx.reply(t(lang, "usageCode"));
      return;
    }

    const order = await BotOrder.findOne({ code });
    if (!order) {
      await ctx.reply(t(lang, "orderNotFound"));
      return;
    }

    order.status = "rejected";
    order.approvedByChatId = profile.chatId;
    order.rejectedAt = new Date();
    await order.save();

    await ctx.reply(`${t(lang, "orderRejected")} ${order.code}`);
    await broadcastToRoles(bot, ["admin", "engineer", "brigadier"], `[ORDER] ${buildOrderLine(lang, order)}`);
  });

  bot.command("orders", async (ctx) => {
    const profile = ctx.state.profile;
    const lang = profile.lang || "tg";
    const items = await BotOrder.find({
      $or: [{ toRole: profile.role }, { fromRole: profile.role }],
    })
      .sort({ createdAt: -1 })
      .limit(8)
      .lean();

    if (items.length === 0) {
      await ctx.reply(t(lang, "noOrders"));
      return;
    }

    const lines = items.map((item) => `- ${buildOrderLine(lang, item)}`);
    await ctx.reply(`${t(lang, "ordersTitle")}\n${lines.join("\n")}`);
  });

  await bot.launch();
  console.log("Telegram bot started");

  process.once("SIGINT", () => bot.stop("SIGINT"));
  process.once("SIGTERM", () => bot.stop("SIGTERM"));

  return bot;
}

module.exports = { startTelegramBot };
