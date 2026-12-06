import express from "express";
import Vlog from "../models/Vlog.js";
import { protect } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

// GET /api/vlogs?tags=id1,id2
router.get("/", async (req, res) => {
  try {
    const { tags } = req.query;
    let filter = {};
    if (tags) {
      const tagIds = tags.split(",").filter(Boolean);
      if (tagIds.length > 0) {
        filter.tags = { $in: tagIds };
      }
    }

    const vlogs = await Vlog.find(filter)
      .populate("author", "name")
      .populate("tags", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(vlogs);
  } catch (err) {
    res.status(500).json({ message: "Eroare la preluarea vlogurilor.", error: err.message });
  }
});

// GET /api/vlogs/leaderboard
router.get("/leaderboard", async (req, res) => {
  try {
    const topVlogs = await Vlog.find()
      .populate("author", "name")
      .populate("tags", "name")
      .sort({ likesCount: -1 })
      .limit(3);

    res.status(200).json(topVlogs);
  } catch (err) {
    res.status(500).json({ message: "Eroare la leaderboard.", error: err.message });
  }
});

// GET /api/vlogs/:id
router.get("/:id", async (req, res) => {
  try {
    const vlog = await Vlog.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    )
      .populate("author", "name")
      .populate("tags", "name");

    if (!vlog) return res.status(404).json({ message: "Vlog negăsit." });
    res.status(200).json(vlog);
  } catch (err) {
    res.status(500).json({ message: "Eroare la încărcarea vlogului.", error: err.message });
  }
});

// POST /api/vlogs
router.post(
  "/",
  protect,
  upload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const { title, description, tags } = req.body;
      if (!title || !description) {
        return res.status(400).json({ message: "Titlul și descrierea sunt obligatorii." });
      }

      const parsedTags = tags ? (Array.isArray(tags) ? tags : JSON.parse(tags)) : [];
      const videoUrl = req.files?.video?.[0] ? `/uploads/${req.files.video[0].filename}` : (req.body.videoUrl || "");
      const thumbnailUrl = req.files?.thumbnail?.[0] ? `/uploads/${req.files.thumbnail[0].filename}` : (req.body.thumbnailUrl || "");

      const vlog = await Vlog.create({
        title,
        description,
        author: req.user.id,
        tags: parsedTags,
        videoUrl,
        thumbnailUrl,
      });

      const populated = await vlog.populate(["author", "tags"]);
      res.status(201).json(populated);
    } catch (err) {
      res.status(500).json({ message: "Eroare la postarea vlogului.", error: err.message });
    }
  }
);

// PUT /api/vlogs/:id
router.put("/:id", protect, async (req, res) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) return res.status(404).json({ message: "Vlog negăsit." });

    if (vlog.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "Nu ai permisiunea să editezi acest vlog." });
    }

    const { title, description, tags } = req.body;
    if (title) vlog.title = title;
    if (description) vlog.description = description;
    if (tags) vlog.tags = tags;

    await vlog.save();
    res.status(200).json(vlog);
  } catch (err) {
    res.status(500).json({ message: "Eroare la editare.", error: err.message });
  }
});

// DELETE /api/vlogs/:id
router.delete("/:id", protect, async (req, res) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) return res.status(404).json({ message: "Vlog negăsit." });

    const isOwner = vlog.author.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Nu ai permisiunea să ștergi acest vlog." });
    }

    await vlog.deleteOne();
    res.status(200).json({ message: "Vlog șters cu succes." });
  } catch (err) {
    res.status(500).json({ message: "Eroare la ștergere.", error: err.message });
  }
});

// POST /api/vlogs/:id/like
router.post("/:id/like", protect, async (req, res) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) return res.status(404).json({ message: "Vlog negăsit." });

    const userId = req.user.id;
    const alreadyLiked = vlog.likes.some((id) => id.toString() === userId);

    if (alreadyLiked) {
      vlog.likes = vlog.likes.filter((id) => id.toString() !== userId);
    } else {
      vlog.likes.push(userId);
    }
    vlog.likesCount = vlog.likes.length;

    await vlog.save();
    res.status(200).json({
      liked: !alreadyLiked,
      likesCount: vlog.likesCount,
      likes: vlog.likes,
    });
  } catch (err) {
    res.status(500).json({ message: "Eroare la procesarea like-ului.", error: err.message });
  }
});

export default router;