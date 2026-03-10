const Report = require("../models/report.model");
const { createCrudController } = require("../utils/crud.controller");

module.exports = createCrudController(Report);
