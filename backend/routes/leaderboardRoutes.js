 import express from "express";
import { addScore } from "../controllers/leaderboardController.js";

import Leaderboard from "../models/Leaderboard.js";

const router = express.Router();

// SAVE SCORE
router.post("/", async (req, res) => {
  try {
    const { username, score } =
      req.body;

    const entry =
      await Leaderboard.create({
        username,
        score,
      });

    res.json(entry);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// GET leaderboard (REAL-TIME data)
router.get("/", async (req, res) => {
  try {
    const data = await Leaderboard.find().sort({ score: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;