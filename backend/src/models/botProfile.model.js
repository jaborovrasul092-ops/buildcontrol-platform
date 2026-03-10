const mongoose = require("mongoose");

const botProfileSchema = new mongoose.Schema(
  {
    chatId: { type: String, required: true, unique: true, index: true },
    username: { type: String, trim: true },
    fullName: { type: String, trim: true },
    role: {
      type: String,
      enum: ["admin", "engineer", "brigadier"],
      default: "brigadier",
      index: true,
    },
    lang: {
      type: String,
      enum: ["tg", "ru", "en"],
      default: "tg",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BotProfile", botProfileSchema);
