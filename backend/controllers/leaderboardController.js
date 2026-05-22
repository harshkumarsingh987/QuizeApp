 import Leaderboard from "../models/Leaderboard.js";

export const addScore = async (req, res) => {
  try {
    const {
      username,
      score,
      streak,
    } = req.body;

    // FIND USER
    let user = await Leaderboard.findOne({
      username,
    });

    // 🔥 BONUS SYSTEM
    let finalScore = score;

    // STREAK BONUS
    if (streak >= 4) {
      finalScore += 20;
    }

    if (streak >= 8) {
      finalScore += 50;
    }

    // CREATE NEW USER
    if (!user) {
      user = await Leaderboard.create({
        username,
        score: finalScore,
        streak,
      });
    }

    // UPDATE EXISTING USER
    else {
      user.score = finalScore;
      user.streak = streak;

      await user.save();
    }

    // 🔥 SORT LEADERBOARD
    const leaderboard =
      await Leaderboard.find()
        .sort({
          score: -1,
          streak: -1,
        });

    // 🔥 LIVE UPDATE
    global.io.emit(
      "leaderboard-update",
      leaderboard
    );

    res.json({
      success: true,
      leaderboard,
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      error: err.message,
    });
  }
};