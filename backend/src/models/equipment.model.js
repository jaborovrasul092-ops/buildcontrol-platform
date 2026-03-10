const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["active", "maintenance", "broken"],
      default: "active",
    },
    location: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Equipment", equipmentSchema);
