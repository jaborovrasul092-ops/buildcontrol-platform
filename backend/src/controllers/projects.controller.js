const Project = require("../models/project.model");
const { createCrudController } = require("../utils/crud.controller");

module.exports = createCrudController(Project);
