import express from "express";
import Tag from "../models/Tag.js";

const router = express.Router();

// GET /api/tags?search=gaming
router.get("/", async (req, res) => {
  try {
    const { search } = req.query;
    const filter = search ? { name: { $regex: search, $options: "i" } } : {};
    const tags = await Tag.find(filter).sort({ name: 1 });
    res.status(200).json(tags);
  } catch (err) {
    res.status(500).json({ message: "Eroare la preluarea tag-urilor.", error: err.message });
  }
});

// POST /api/tags
router.post("/", async (req, res) => {
  try {
    const tag = await Tag.create({ name: req.body.name });
    res.status(201).json(tag);
  } catch (err) {
    res.status(400).json({ message: "Tag-ul există deja sau este invalid." });
  }
});

export default router;