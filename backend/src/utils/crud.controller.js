function createCrudController(Model) {
  return {
    async list(req, res, next) {
      try {
        const items = await Model.find().sort({ createdAt: -1 });
        res.json(items);
      } catch (error) {
        next(error);
      }
    },

    async getById(req, res, next) {
      try {
        const item = await Model.findById(req.params.id);

        if (!item) {
          return res.status(404).json({ message: "Not found" });
        }

        res.json(item);
      } catch (error) {
        next(error);
      }
    },

    async create(req, res, next) {
      try {
        const item = await Model.create(req.body);
        res.status(201).json(item);
      } catch (error) {
        next(error);
      }
    },

    async update(req, res, next) {
      try {
        const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
          new: true,
          runValidators: true,
        });

        if (!item) {
          return res.status(404).json({ message: "Not found" });
        }

        res.json(item);
      } catch (error) {
        next(error);
      }
    },

    async remove(req, res, next) {
      try {
        const item = await Model.findByIdAndDelete(req.params.id);

        if (!item) {
          return res.status(404).json({ message: "Not found" });
        }

        res.json({ message: "Deleted successfully" });
      } catch (error) {
        next(error);
      }
    },
  };
}

module.exports = { createCrudController };
