const Worker = require("../models/worker.model");
const { createCrudController } = require("../utils/crud.controller");

module.exports = createCrudController(Worker);
