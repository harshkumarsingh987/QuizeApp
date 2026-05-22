import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      default: "",
    },

    // PROFILE IMAGE
    profilePic: {
      type: String,

      default:
        "https://i.pravatar.cc/150?img=12",
    },

    // TOTAL SCORE
    totalScore: {
      type: Number,
      default: 0,
    },

    // QUIZZES PLAYED
    quizzesPlayed: {
      type: Number,
      default: 0,
    },

    // TOTAL WINS
    wins: {
      type: Number,
      default: 0,
    },

    // TOTAL LOSSES
    losses: {
      type: Number,
      default: 0,
    },

    // USER RANK
    rank: {
      type: String,
      default: "Beginner",
    },

    // LEVEL SYSTEM
    level: {
      type: Number,
      default: 1,
    },

    // EXPERIENCE POINTS
    xp: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model(
  "User",
  userSchema
);

export default User;