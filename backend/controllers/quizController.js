 import Groq from "groq-sdk";

import User from "../models/User.js";

// ======================================
// GENERATE AI QUIZ
// ======================================

export const generateQuizAI =
  async (req, res) => {

    try {

      const {
        topic = "JavaScript",
        difficulty = "easy",
        userId,
      } = req.body;

      const groq = new Groq({
        apiKey:
          process.env.GROQ_API_KEY,
      });

      console.log(
        "QUIZ API HIT"
      );

      const prompt = `
Generate 5 ${difficulty} level MCQ quiz questions about ${topic}.

Rules:
- Return ONLY valid JSON
- No explanation
- No markdown
- 4 options each
- answer must exactly match one option

Format:
[
  {
    "question": "",
    "options": [
      "",
      "",
      "",
      ""
    ],
    "answer": ""
  }
]
`;

      const completion =
        await groq.chat.completions.create({
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],

          model:
            "llama-3.1-8b-instant",

          temperature: 0.7,
        });

      let text =
        completion.choices[0]
        .message.content;

      console.log(
        "RAW AI RESPONSE:"
      );

      console.log(text);

      // CLEAN RESPONSE
      text = text.replace(
        /```json/g,
        ""
      );

      text = text.replace(
        /```/g,
        ""
      );

      text = text.trim();

      // EXTRACT JSON
      const start =
        text.indexOf("[");

      const end =
        text.lastIndexOf("]");

      if (
        start === -1 ||
        end === -1
      ) {

        return res.status(500)
        .json({
          success: false,
          message:
            "Invalid AI response format",
        });
      }

      const cleanJson =
        text.substring(
          start,
          end + 1
        );

      let quiz;

      try {

        quiz =
          JSON.parse(cleanJson);

      } catch (parseError) {

        console.log(
          "JSON PARSE ERROR:"
        );

        console.log(parseError);

        return res.status(500)
        .json({
          success: false,
          message:
            "Failed to parse AI quiz",
        });
      }

      if (
        !Array.isArray(quiz)
      ) {

        return res.status(500)
        .json({
          success: false,
          message:
            "Quiz format invalid",
        });
      }

      res.status(200).json({
        success: true,

        topic,

        difficulty,

        totalQuestions:
          quiz.length,

        quiz,
      });

    } catch (error) {

      console.log(
        "FULL ERROR:"
      );

      console.log(
        error.response?.data ||
        error.message
      );

      res.status(500).json({
        success: false,
        message:
          "Quiz generation failed",
      });
    }
};

// ======================================
// SUBMIT QUIZ
// ======================================

export const submitQuiz =
  async (req, res) => {

    try {

      const {
        userId,
        score,
        isWinner,
      } = req.body;

      const user =
        await User.findById(
          userId
        );

      if (!user) {

        return res.status(404)
        .json({
          message:
            "User not found",
        });
      }

      // UPDATE SCORE
      user.totalScore += score;

      // QUIZZES PLAYED
      user.quizzesPlayed += 1;

      // XP
      user.xp += score;

      // WIN / LOSS
      if (isWinner) {

        user.wins += 1;

      } else {

        user.losses += 1;
      }

      // LEVEL SYSTEM
      if (user.xp >= 1000) {

        user.level = 10;
        user.rank = "Legend";

      } else if (
        user.xp >= 700
      ) {

        user.level = 8;
        user.rank = "Master";

      } else if (
        user.xp >= 500
      ) {

        user.level = 6;
        user.rank = "Diamond";

      } else if (
        user.xp >= 300
      ) {

        user.level = 4;
        user.rank = "Gold";

      } else if (
        user.xp >= 150
      ) {

        user.level = 3;
        user.rank = "Silver";

      } else if (
        user.xp >= 50
      ) {

        user.level = 2;
        user.rank = "Bronze";

      } else {

        user.level = 1;
        user.rank = "Beginner";
      }

      await user.save();

      res.status(200).json({
        success: true,
        user,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message:
          error.message,
      });
    }
};