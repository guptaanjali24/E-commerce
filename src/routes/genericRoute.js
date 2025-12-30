const express = require("express");

const genericRoute = (controller) => {
  const router = express.Router();

  // ✅ Get all records
  router.get("/", async (req, res) => {
    try {
      const data = await controller.getAll(req, res);
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // ✅ Get record by ID
  router.get("/:id", async (req, res) => {
    try {
      const data = await controller.getById(req, res);
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // ✅ Create record
  router.post("/", async (req, res) => {
    try {
      const data = await controller.create(req, res);
      res.status(201).json(data);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // ✅ Update record
  router.put("/:id", async (req, res) => {
    try {
      const data = await controller.update(req, res);
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // ✅ Delete record
  router.delete("/:id", async (req, res) => {
    try {
      const data = await controller.remove(req, res);
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  return router;
};

module.exports = genericRoute;
