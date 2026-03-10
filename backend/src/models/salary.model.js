const mongoose = require("mongoose");

const salarySchema = new mongoose.Schema(
  {
    workerName: { type: String, required: true, trim: true },
    workedDays: { type: Number, required: true, min: 0 },
    dailyRate: { type: Number, required: true, min: 0 },
    totalAmount: { type: Number, required: true, min: 0 },
    paidAt: { type: Date },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Salary", salarySchema);
