const Salary = require("../models/salary.model");
const { createCrudController } = require("../utils/crud.controller");

module.exports = createCrudController(Salary);
