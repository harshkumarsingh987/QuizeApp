 import express from "express";

import {
  generateQuizAI,
  submitQuiz,
} from "../controllers/quizController.js";

const router =
  express.Router();

// GENERATE QUIZ
router.post(
  "/generate-ai",
  generateQuizAI
);

// SUBMIT QUIZ
router.post(
  "/submit",
  submitQuiz
);

export default router;