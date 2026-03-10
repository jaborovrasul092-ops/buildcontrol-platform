const Blog = require("../models/blog.model");
const { createCrudController } = require("../utils/crud.controller");

module.exports = createCrudController(Blog);
