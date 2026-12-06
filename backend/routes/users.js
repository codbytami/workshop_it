import express from "express";
import User from "../models/User.js";
import Vlog from "../models/Vlog.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// GET /api/users/me
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "Utilizator negăsit." });

    const vlogs = await Vlog.find({ author: req.user.id })
      .populate("tags", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({ user, vlogs });
  } catch (err) {
    res.status(500).json({ message: "Eroare la încărcarea profilului.", error: err.message });
  }
});

export default router;