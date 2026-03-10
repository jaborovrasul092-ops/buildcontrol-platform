const Material = require("../models/material.model");
const { createCrudController } = require("../utils/crud.controller");

module.exports = createCrudController(Material);
