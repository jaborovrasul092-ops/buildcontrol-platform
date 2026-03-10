const mongoose = require("mongoose");

const materialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 0 },
    unit: { type: String, default: "pcs", trim: true },
    price: { type: Number, required: true, min: 0 },
    supplier: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Material", materialSchema);
