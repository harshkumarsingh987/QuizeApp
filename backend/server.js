 import dotenv from "dotenv";
dotenv.config();
import path from "path";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import http from "http";
import { Server } from "socket.io";
import userRoutes from "./routes/userRoutes.js";
// DB
import connectDB from "./config/db.js";

// ROUTES
import authRoutes from "./routes/authRoutes.js";
import quizRoutes from "./routes/quizRoutes.js";
import leaderboardRoutes from "./routes/leaderboardRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

// ======================================================
// DATABASE CONNECTION
// ======================================================
connectDB();

// ======================================================
// EXPRESS APP
// ======================================================
const app = express();

// ======================================================
// MIDDLEWARES
// ======================================================
app.use(express.json());
app.use(cookieParser());
app.use(
  "/uploads",
  express.static("uploads")
);
// CORS (production-safe)
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

// ======================================================
// DEBUG ENV (SAFE)
// ======================================================
console.log(
  "GROQ API:",
  process.env.GROQ_API_KEY ? "Loaded ✅" : "Missing ❌"
);

// ======================================================
// ROUTES
// ======================================================
app.use("/api/auth", authRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/users", userRoutes);
// ======================================================
// ROOT ROUTE
// ======================================================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "BrainBattle API Running 🚀",
  });
});


// ======================================================
// 404 HANDLER
// ======================================================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

// ======================================================
// GLOBAL ERROR HANDLER
// ======================================================
app.use((err, req, res, next) => {
  console.error("SERVER ERROR:", err);

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// ======================================================
// SERVER SETUP
// ======================================================
const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

// ======================================================
// SOCKET.IO SETUP
// ======================================================
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  },
});

// attach globally (simple projects)
global.io = io;

// SOCKET CONNECTION
io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  // JOIN ROOM
  socket.on("joinRoom", (roomId) => {
    socket.join(roomId);
    console.log(`User joined room: ${roomId}`);
  });

  // CHAT MESSAGE (room-based FIXED)
  socket.on("sendMessage", (data) => {
    if (data?.roomId) {
      io.to(data.roomId).emit("receiveMessage", data);
    } else {
      io.emit("receiveMessage", data);
    }
  });

  // DISCONNECT
  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);
  });
});

// ======================================================
// START SERVER
// ======================================================
server.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});