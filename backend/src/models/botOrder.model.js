const mongoose = require("mongoose");

const botOrderSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: "" },
    toRole: {
      type: String,
      enum: ["admin", "engineer", "brigadier"],
      required: true,
      index: true,
    },
    fromRole: {
      type: String,
      enum: ["admin", "engineer", "brigadier"],
      required: true,
    },
    createdByChatId: { type: String, required: true, index: true },
    acceptedByChatId: { type: String, index: true },
    approvedByChatId: { type: String, index: true },
    status: {
      type: String,
      enum: ["new", "accepted", "approved", "rejected"],
      default: "new",
      index: true,
    },
    approvedAt: { type: Date },
    rejectedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BotOrder", botOrderSchema);
