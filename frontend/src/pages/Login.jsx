import {
  Box,
  Button,
  Container,
  Stack,
  TextField,
  Typography,
  Paper,
  Divider,
} from "@mui/material";

import GoogleIcon from "@mui/icons-material/Google";

import axios from "axios";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

/*import {
  signInWithRedirect,
  getRedirectResult,
} from "firebase/auth";
*/
import {
  signInWithPopup,
} from "firebase/auth";
import { auth, provider, db } from "../firebase";

import { doc, setDoc } from "firebase/firestore";

import Navbar from "../components/Navbar";

const Login = () => {
  // ======================================================
  // STATES
  // ======================================================

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [googleLoading, setGoogleLoading] =
    useState(false);

  const navigate = useNavigate();

  // ======================================================
  // NORMAL LOGIN
  // ======================================================

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert("Login Successful");

      navigate("/");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // GOOGLE LOGIN
  // ======================================================

const handleGoogleLogin = async () => {
  try {
    setGoogleLoading(true);

    // GOOGLE POPUP LOGIN
    const result = await signInWithPopup(
      auth,
      provider
    );

    const firebaseUser = result.user;

    console.log(
      "🔥 FIREBASE USER:",
      firebaseUser
    );

    // USER DATA
    const userData = {
      uid: firebaseUser.uid,
      name:
        firebaseUser.displayName,
      email: firebaseUser.email,
      photoURL:
        firebaseUser.photoURL,
      createdAt:
        new Date().toISOString(),
    };

    console.log(
      "🔥 SAVING:",
      userData
    );

    // SAVE TO FIRESTORE
    await setDoc(
      doc(
        db,
        "users",
        firebaseUser.uid
      ),
      userData,
      { merge: true }
    );

    console.log(
      "✅ FIRESTORE SAVED"
    );

    // TOKEN
    const token =
      await firebaseUser.getIdToken();

    // BACKEND LOGIN
   const res = await axios.post(
  "http://localhost:5000/api/auth/firebase-login",
  {
    token,
    email: firebaseUser.email,
    name: firebaseUser.displayName,
  },
  {
    withCredentials: true,
  }
);

    // SAVE USER
    localStorage.setItem(
      "user",
      JSON.stringify(res.data.user)
    );

    alert(
      "Google Login Successful"
    );

    navigate("/");
  } catch (error) {
    console.log(
      "🔥 GOOGLE LOGIN ERROR:",
      error
    );
  } finally {
    setGoogleLoading(false);
  }
};

  return (
    <>
      <Navbar />

      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(to right,#0F172A,#111827)",
          px: 2,
        }}
      >
        <Container maxWidth="sm">
          <motion.div
            initial={{
              opacity: 0,
              y: 60,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
            }}
          >
            <Paper
              elevation={0}
              sx={{
                p: {
                  xs: 3,
                  md: 5,
                },

                background:
                  "rgba(255,255,255,0.08)",

                backdropFilter:
                  "blur(12px)",

                border:
                  "1px solid rgba(255,255,255,0.1)",

                borderRadius: "25px",

                boxShadow:
                  "0 0 30px rgba(124,77,255,0.2)",
              }}
            >
              {/* TITLE */}

              <Typography
                variant="h4"
                textAlign="center"
                sx={{
                  mb: 1,
                  fontWeight: "bold",

                  background:
                    "linear-gradient(45deg,#7C4DFF,#00E5FF)",

                  WebkitBackgroundClip:
                    "text",

                  WebkitTextFillColor:
                    "transparent",
                }}
              >
                Welcome Back
              </Typography>

              <Typography
                textAlign="center"
                sx={{
                  color:
                    "rgba(255,255,255,0.7)",

                  mb: 4,
                }}
              >
                Login to continue
              </Typography>

              {/* FORM */}

              <form
                onSubmit={handleLogin}
              >
                <Stack spacing={3}>
                  {/* EMAIL */}

                  <TextField
                    label="Email"
                    type="email"
                    fullWidth
                    required
                    value={email}
                    onChange={(e) =>
                      setEmail(
                        e.target.value
                      )
                    }
                  />

                  {/* PASSWORD */}

                  <TextField
                    label="Password"
                    type="password"
                    fullWidth
                    required
                    value={password}
                    onChange={(e) =>
                      setPassword(
                        e.target.value
                      )
                    }
                  />

                  {/* LOGIN BUTTON */}

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    disabled={loading}
                  >
                    {loading
                      ? "Logging In..."
                      : "Login"}
                  </Button>

                  {/* DIVIDER */}

                  <Divider>
                    OR
                  </Divider>

                  {/* GOOGLE LOGIN */}

                  <Button
                    fullWidth
                    variant="outlined"
                    size="large"
                    startIcon={
                      <GoogleIcon />
                    }
                    onClick={
                      handleGoogleLogin
                    }
                    disabled={
                      googleLoading
                    }
                  >
                    {googleLoading
                      ? "Connecting..."
                      : "Continue with Google"}
                  </Button>
                </Stack>
              </form>
            </Paper>
          </motion.div>
        </Container>
      </Box>
    </>
  );
};

export default Login;