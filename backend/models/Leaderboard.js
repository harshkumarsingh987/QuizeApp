 import mongoose from "mongoose";

const leaderboardSchema =
  new mongoose.Schema(
    {
      username: String,
      score: Number,
    },
    { timestamps: true }
  );

export default mongoose.model(
  "Leaderboard",
  leaderboardSchema
);