import { useState } from "react";
import axios from "axios";

import {
  Box,
  Paper,
  Stack,
  TextField,
  Typography,
  Button,
  Avatar,
  IconButton,
} from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import PersonIcon from "@mui/icons-material/Person";
import SendIcon from "@mui/icons-material/Send";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import RefreshIcon from "@mui/icons-material/Refresh";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const AIChatBot = ({ currentQuestion }) => {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([
    {
      role: "ai",
      text: "Hi 👋 I'm your AI Quiz Assistant. Ask me doubts regarding the battle.",
    },
  ]);

  // SEND MESSAGE
  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = {
      role: "user",
      text: message,
    };

    setChat((prev) => [...prev, userMsg]);

    const userMessage = message;

    setMessage("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/ai/chat",
        {
          question: currentQuestion,
          message: userMessage,
        }
      );

      const aiMsg = {
        role: "ai",
        text: res.data.reply,
      };

      setChat((prev) => [...prev, aiMsg]);

    } catch (err) {
      console.log(err);

      setChat((prev) => [
        ...prev,
        {
          role: "ai",
          text: "⚠️ AI server error. Please try again.",
        },
      ]);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#0F172A,#111827)",
        p: 3,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          maxWidth: "1400px",
          mx: "auto",
          borderRadius: "30px",
          overflow: "hidden",

          background:
            "rgba(15,23,42,0.9)",

          border:
            "1px solid rgba(124,77,255,0.4)",

          backdropFilter: "blur(15px)",

          boxShadow:
            "0 0 40px rgba(124,77,255,0.2)",
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            px: 4,
            py: 3,

            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",

            borderBottom:
              "1px solid rgba(255,255,255,0.08)",

            background:
              "linear-gradient(90deg,rgba(124,77,255,0.15),rgba(0,229,255,0.05))",
          }}
        >
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
          >
            <Avatar
              sx={{
                width: 60,
                height: 60,

                background:
                  "linear-gradient(45deg,#7C4DFF,#00E5FF)",

                boxShadow:
                  "0 0 25px rgba(124,77,255,0.7)",
              }}
            >
              <SmartToyIcon />
            </Avatar>

            <Box>
              <Typography
                variant="h4"
                sx={{
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                AI Quiz Assistant
              </Typography>

              <Typography
                sx={{
                  color: "#B388FF",
                  mt: 0.5,
                }}
              >
                Your smart learning companion ✨
              </Typography>
            </Box>
          </Stack>
     
       {/* REFRESH CHAT */}
  <Button
    startIcon={<RefreshIcon />}
    onClick={() =>
      setChat([
        {
          role: "ai",
          text: "Hi 👋 I'm your AI Quiz Assistant. Ask me doubts regarding the battle.",
        },
      ])
    }
    sx={{
      color: "#7C4DFF",

      border:
        "1px solid rgba(124,77,255,0.4)",

      borderRadius: "14px",

      px: 3,

      "&:hover": {
        background:
          "rgba(124,77,255,0.08)",
      },
    }}
  >
    New Chat
  </Button>
          {/* BACK BUTTON */}
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/")}
            sx={{
              color: "#00E5FF",

              border:
                "1px solid rgba(0,229,255,0.4)",

              borderRadius: "14px",

              px: 3,

              "&:hover": {
                background:
                  "rgba(0,229,255,0.08)",
              },
            }}
          >
            Back to Home 
          </Button>
        </Box>

        {/* CHAT AREA */}
        <Box
          sx={{
            height: "65vh",
            overflowY: "auto",
            p: 4,

            "&::-webkit-scrollbar": {
              width: "6px",
            },

            "&::-webkit-scrollbar-thumb": {
              background:
                "linear-gradient(#7C4DFF,#00E5FF)",
              borderRadius: "10px",
            },
          }}
        >
          <Stack spacing={3}>
            {chat.map((c, i) => (
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
              >
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="flex-start"
                  justifyContent={
                    c.role === "user"
                      ? "flex-end"
                      : "flex-start"
                  }
                >
                  {c.role === "ai" && (
                    <Avatar
                      sx={{
                        background:
                          "linear-gradient(45deg,#00E5FF,#7C4DFF)",
                      }}
                    >
                      <SmartToyIcon />
                    </Avatar>
                  )}

                  <Box
                    sx={{
                      maxWidth: "75%",

                      p: 2.5,

                      borderRadius: "20px",

                      color: "white",

                      background:
                        c.role === "ai"
                          ? "rgba(0,229,255,0.08)"
                          : "rgba(124,77,255,0.15)",

                      border:
                        c.role === "ai"
                          ? "1px solid rgba(0,229,255,0.2)"
                          : "1px solid rgba(124,77,255,0.2)",

                      backdropFilter: "blur(10px)",
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        mb: 1,
                        color:
                          c.role === "ai"
                            ? "#00E5FF"
                            : "#B388FF",
                      }}
                    >
                      {c.role === "ai"
                        ? "AI"
                        : "You"}
                    </Typography>

                    <Typography
                      sx={{
                        lineHeight: 1.8,
                        color: "#fff",
                      }}
                    >
                      {c.text}
                    </Typography>
                  </Box>

                  {c.role === "user" && (
                    <Avatar
                      sx={{
                        background:
                          "linear-gradient(45deg,#7C4DFF,#B388FF)",
                      }}
                    >
                      <PersonIcon />
                    </Avatar>
                  )}
                </Stack>
              </motion.div>
            ))}
          </Stack>
        </Box>

        {/* INPUT AREA */}
        <Box
          sx={{
            p: 3,

            borderTop:
              "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <Stack direction="row" spacing={2}>
            <TextField
              fullWidth
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }

              placeholder="Ask your doubt..."

              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}

              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "18px",

                  color: "white",

                  background:
                    "rgba(255,255,255,0.03)",

                  "& fieldset": {
                    borderColor:
                      "rgba(124,77,255,0.4)",
                  },

                  "&:hover fieldset": {
                    borderColor: "#7C4DFF",
                  },

                  "&.Mui-focused fieldset": {
                    borderColor: "#00E5FF",
                  },
                },

                input: {
                  color: "white",
                },
              }}
            />

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <IconButton
                onClick={sendMessage}
                sx={{
                  width: 65,
                  height: 65,

                  background:
                    "linear-gradient(45deg,#7C4DFF,#00E5FF)",

                  color: "white",

                  boxShadow:
                    "0 0 20px rgba(124,77,255,0.5)",

                  "&:hover": {
                    background:
                      "linear-gradient(45deg,#6A3DFF,#00D5FF)",
                  },
                }}
              >
                <SendIcon />
              </IconButton>
            </motion.div>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default AIChatBot;