 import express from "express";

import {
  registerUser,
  loginUser,
  firebaseLogin,
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// REGISTER
router.post("/register", registerUser);

// LOGIN
router.post("/login", loginUser);
router.post("/firebase-login", firebaseLogin);
// PROTECTED ROUTE
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Profile fetched successfully",
    user: req.user,
  });
});

export default router;