import {
  Box,
  Button,
  Container,
  Stack,
  TextField,
  Typography,
  Paper,
} from "@mui/material";

import axios from "axios";
import { useState } from "react";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";

const Register = () => {
  // STATES
  const [username, setUsername] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // REGISTER FUNCTION
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          username,
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      console.log(res.data);

      alert("Registration Successful");

      // CLEAR INPUTS
      setUsername("");
      setEmail("");
      setPassword("");

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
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
                Create Account
              </Typography>

              <Typography
                textAlign="center"
                sx={{
                  color:
                    "rgba(255,255,255,0.7)",
                  mb: 4,
                }}
              >
                Join BrainBattle AI
              </Typography>

              {/* FORM */}

              <form onSubmit={handleSubmit}>
                <Stack spacing={3}>
                  {/* USERNAME */}

                  <TextField
                    label="Username"
                    fullWidth
                    required
                    value={username}
                    onChange={(e) =>
                      setUsername(
                        e.target.value
                      )
                    }

                    sx={{
                      input: {
                        color: "#fff",
                      },

                      label: {
                        color:
                          "rgba(255,255,255,0.7)",
                      },

                      "& .MuiOutlinedInput-root":
                        {
                          borderRadius:
                            "15px",

                          "& fieldset": {
                            borderColor:
                              "rgba(255,255,255,0.2)",
                          },

                          "&:hover fieldset":
                            {
                              borderColor:
                                "#7C4DFF",
                            },

                          "&.Mui-focused fieldset":
                            {
                              borderColor:
                                "#00E5FF",
                            },
                        },
                    }}
                  />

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

                    sx={{
                      input: {
                        color: "#fff",
                      },

                      label: {
                        color:
                          "rgba(255,255,255,0.7)",
                      },

                      "& .MuiOutlinedInput-root":
                        {
                          borderRadius:
                            "15px",

                          "& fieldset": {
                            borderColor:
                              "rgba(255,255,255,0.2)",
                          },

                          "&:hover fieldset":
                            {
                              borderColor:
                                "#7C4DFF",
                            },

                          "&.Mui-focused fieldset":
                            {
                              borderColor:
                                "#00E5FF",
                            },
                        },
                    }}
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

                    sx={{
                      input: {
                        color: "#fff",
                      },

                      label: {
                        color:
                          "rgba(255,255,255,0.7)",
                      },

                      "& .MuiOutlinedInput-root":
                        {
                          borderRadius:
                            "15px",

                          "& fieldset": {
                            borderColor:
                              "rgba(255,255,255,0.2)",
                          },

                          "&:hover fieldset":
                            {
                              borderColor:
                                "#7C4DFF",
                            },

                          "&.Mui-focused fieldset":
                            {
                              borderColor:
                                "#00E5FF",
                            },
                        },
                    }}
                  />

                  {/* BUTTON */}

                  <motion.div
                    whileHover={{
                      scale: 1.02,
                    }}

                    whileTap={{
                      scale: 0.98,
                    }}
                  >
                    <Button
                      type="submit"
                      fullWidth
                      variant="contained"
                      size="large"
                      disabled={loading}
                      sx={{
                        py: 1.7,

                        borderRadius:
                          "15px",

                        fontSize: "16px",

                        fontWeight: "bold",

                        background:
                          "linear-gradient(45deg,#7C4DFF,#00E5FF)",

                        boxShadow:
                          "0 0 25px rgba(124,77,255,0.4)",

                        "&:hover": {
                          boxShadow:
                            "0 0 35px rgba(0,229,255,0.6)",
                        },
                      }}
                    >
                      {loading
                        ? "Creating..."
                        : "Register"}
                    </Button>
                  </motion.div>
                </Stack>
              </form>
            </Paper>
          </motion.div>
        </Container>
      </Box>
    </>
  );
};

export default Register;