 import User from "../models/User.js";


// ================================
// GET LEADERBOARD
// ================================

export const getLeaderboard =
  async (req, res) => {

    try {

      const users =
        await User.find()
          .sort({
            totalScore: -1,
          })
          .limit(10);

      res.status(200).json({
        success: true,
        users,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };


// ================================
// UPDATE USER SCORE
// ================================

export const updateScore =
  async (req, res) => {

    try {

      const {
        userId,
        score,
      } = req.body;

      // CHECK USER ID
      if (!userId) {

        return res.status(400).json({
          success: false,
          message:
            "User ID missing",
        });
      }

      // FIND USER
      const user =
        await User.findById(
          userId
        );

      if (!user) {

        return res.status(404).json({
          success: false,
          message:
            "User not found",
        });
      }

      // UPDATE SCORE
      user.totalScore += score;

      // QUIZZES PLAYED
      user.quizzesPlayed += 1;

      // XP
      user.xp =
        (user.xp || 0) +
        score;

      // LEVEL
      user.level =
        Math.floor(
          user.xp / 100
        ) + 1;

      // RANK SYSTEM
      if (
        user.totalScore >= 1500
      ) {

        user.rank =
          "Diamond";

      } else if (
        user.totalScore >= 700
      ) {

        user.rank =
          "Gold";

      } else if (
        user.totalScore >= 300
      ) {

        user.rank =
          "Silver";

      } else if (
        user.totalScore >= 100
      ) {

        user.rank =
          "Bronze";

      } else {

        user.rank =
          "Beginner";
      }

      // SAVE USER
      await user.save();

      res.status(200).json({
        success: true,
        message:
          "Score Updated Successfully",
        user,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };


// ================================
// UPLOAD PROFILE PIC
// ================================

export const uploadProfilePic =
  async (req, res) => {

    try {

      console.log(
        "BODY:",
        req.body
      );

      console.log(
        "FILE:",
        req.file
      );

      const {
        userId,
      } = req.body;

      // CHECK USER ID
      if (!userId) {

        return res.status(400).json({
          success: false,
          message:
            "User ID missing",
        });
      }

      // CHECK FILE
      if (!req.file) {

        return res.status(400).json({
          success: false,
          message:
            "No image uploaded",
        });
      }

      // FIND USER
      const user =
        await User.findById(
          userId
        );

      if (!user) {

        return res.status(404).json({
          success: false,
          message:
            "User not found",
        });
      }

      // SAVE IMAGE URL
      user.profilePic =
        `http://localhost:5000/uploads/${req.file.filename}`;

      // SAVE USER
      await user.save();

      res.status(200).json({
        success: true,
        message:
          "Profile picture uploaded successfully",
        user,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };