 import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendLoginEmail } from "../utils/sendMail.js";

// ======================================================
// GENERATE TOKEN
// ======================================================

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

// ======================================================
// REGISTER USER
// ======================================================

export const registerUser =
  async (req, res) => {
    try {
      const {
        username,
        email,
        password,
      } = req.body;

      // VALIDATION
      if (
        !username ||
        !email ||
        !password
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Please provide all fields",
        });
      }

      const existingUser =
        await User.findOne({
          email,
        });

      if (existingUser) {
        return res.status(400).json({
          success: false,
          message:
            "User already exists",
        });
      }

      const hashedPassword =
        await bcrypt.hash(password, 10);

      const user =
        await User.create({
          username,
          email,
          password: hashedPassword,
        });

      const token =
        generateToken(user._id);

      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge:
          7 *
          24 *
          60 *
          60 *
          1000,
      });

      return res.status(201).json({
        success: true,
        message:
          "User registered successfully",
        token,
        user,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

// ======================================================
// LOGIN USER
// ======================================================

export const loginUser =
  async (req, res) => {
    try {
      const { email, password } =
        req.body;

      // VALIDATION
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message:
            "Please provide email and password",
        });
      }

      const user =
        await User.findOne({
          email,
        });

      if (!user) {
        return res.status(400).json({
          success: false,
          message: "User not found",
        });
      }

      const isMatch =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!isMatch) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid credentials",
        });
      }

      // TOKEN
      const token =
        generateToken(user._id);

      // COOKIE
      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge:
          7 *
          24 *
          60 *
          60 *
          1000,
      });

      // SEND EMAIL
      try {
        await sendLoginEmail(
          user.email,
          user.username
        );
      } catch (err) {
        console.log(
          "Email error:",
          err.message
        );
      }

      return res.status(200).json({
        success: true,
        message:
          "Login successful",
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

// ======================================================
// FIREBASE LOGIN
// ======================================================

export const firebaseLogin =
  async (req, res) => {
    try {
      const { token, email, name } =
        req.body;

      console.log(
        "🔥 FIREBASE BODY:",
        req.body
      );

      if (!token || !email) {
        return res.status(400).json({
          success: false,
          message:
            "Token and email required",
        });
      }

      // CHECK USER
      let user =
        await User.findOne({
          email,
        });

      // CREATE USER IF NOT EXISTS
      if (!user) {
        user =
          await User.create({
            username:
              name || "Google User",
            email,
            password: "",
          });
      }

      // JWT TOKEN
      const jwtToken =
        generateToken(user._id);

      // COOKIE
      res.cookie(
        "token",
        jwtToken,
        {
          httpOnly: true,
          secure: false,
          sameSite: "lax",
          maxAge:
            7 *
            24 *
            60 *
            60 *
            1000,
        }
      );

      // EMAIL SEND
      try {
        await sendLoginEmail(
          user.email,
          user.username
        );
      } catch (err) {
        console.log(
          "Email error:",
          err.message
        );
      }

      return res.status(200).json({
        success: true,
        message:
          "Firebase login successful",
        token: jwtToken,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
        },
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

// ======================================================
// GOOGLE AUTH
// ======================================================

export const googleAuth =
  async (req, res) => {
    try {
      const {
        name,
        email,
        photo,
      } = req.body;

      if (!email) {
        return res.status(400).json({
          success: false,
          message:
            "Email is required",
        });
      }

      let user =
        await User.findOne({
          email,
        });

      let isNewUser = false;

      if (!user) {
        isNewUser = true;

        user =
          await User.create({
            username: name,
            email,
            password: "",
            profilePic: photo,
          });
      }

      const token =
        generateToken(user._id);

      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge:
          7 *
          24 *
          60 *
          60 *
          1000,
      });

      try {
        await sendLoginEmail(
          user.email,
          user.username
        );
      } catch (err) {
        console.log(
          "Email error:",
          err.message
        );
      }

      return res.status(200).json({
        success: true,
        message: isNewUser
          ? "Google signup successful"
          : "Google login successful",
        token,
        user,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };