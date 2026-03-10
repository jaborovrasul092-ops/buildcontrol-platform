const mongoose = require("mongoose");

const WorkerSchema = new mongoose.Schema({
  name: String,
  phone: String,
  position: String,
  salary: Number,
});

module.exports = mongoose.model("Worker", WorkerSchema);
