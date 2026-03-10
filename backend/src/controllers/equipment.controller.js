const Equipment = require("../models/equipment.model");
const { createCrudController } = require("../utils/crud.controller");

module.exports = createCrudController(Equipment);
