 import express from "express";

import upload from "../middleware/uploadMiddleware.js";

import {
  getLeaderboard,
  updateScore,
  uploadProfilePic,
} from "../controllers/userController.js";

const router = express.Router();


// ================================
// LEADERBOARD
// ================================

router.get(
  "/leaderboard",
  getLeaderboard
);


// ================================
// UPDATE SCORE
// ================================

router.put(
  "/update-score",
  updateScore
);


// ================================
// UPLOAD PROFILE IMAGE
// ================================

router.post(
  "/upload-profile",

  upload.single("profilePic"),

  uploadProfilePic
);


export default router;