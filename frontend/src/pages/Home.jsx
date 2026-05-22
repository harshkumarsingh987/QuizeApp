import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
  Card,
  CardContent,
} from "@mui/material";

import { motion } from "framer-motion";

import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import ParticlesBackground from "../components/ParticlesBackground";
import Footer from "../components/Footer";

import QuizIcon from "@mui/icons-material/Quiz";
import PsychologyIcon from "@mui/icons-material/Psychology";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import SmartToyIcon from "@mui/icons-material/SmartToy";

const features = [
  {
    icon: <QuizIcon sx={{ fontSize: 50 }} />,
    title: "AI Quiz Battles",
    desc: "Challenge powerful AI-generated quizzes.",
    button: "Start Battle",
    path: "/quiz",
  },

  {
    icon: <PsychologyIcon sx={{ fontSize: 50 }} />,
    title: "Smart Difficulty",
    desc: "AI adapts questions based on your skill.",
    button: "AI Chat",
    path: "/ai-chat",
  },

  {
    icon: <EmojiEventsIcon sx={{ fontSize: 50 }} />,
    title: "Global Leaderboard",
    desc: "Compete and climb the rankings.",
    button: "Leaderboard",
    path: "/result",
  },
];

const Home = () => {
  return (
    <>
      <Navbar />

      <Box
        sx={{
          minHeight: "100vh",
          background:
            "linear-gradient(to right, #0F172A, #111827)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* PURPLE GLOW */}
        <Box
          sx={{
            position: "absolute",
            width: "300px",
            height: "300px",
            background: "#7C4DFF",
            borderRadius: "50%",
            filter: "blur(150px)",
            top: "-100px",
            left: "-100px",
            opacity: 0.3,
            zIndex: 0,
          }}
        />

        {/* BLUE GLOW */}
        <Box
          sx={{
            position: "absolute",
            width: "300px",
            height: "300px",
            background: "#00E5FF",
            borderRadius: "50%",
            filter: "blur(150px)",
            bottom: "-100px",
            right: "-100px",
            opacity: 0.3,
            zIndex: 0,
          }}
        />

        {/* PARTICLES */}
        <Box
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            zIndex: 0,
          }}
        >
          <ParticlesBackground />
        </Box>

        {/* HERO SECTION */}
        <Container
          maxWidth="lg"
          sx={{
            position: "relative",
            zIndex: 1,
          }}
        >
          <Grid
            container
            spacing={6}
            alignItems="center"
            sx={{
              minHeight: "100vh",
              pt: 10,
            }}
          >
            {/* LEFT SIDE */}
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: -80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: "bold",
                    lineHeight: 1.2,
                    mb: 3,
                    fontSize: {
                      xs: "2.5rem",
                      md: "4rem",
                    },
                  }}
                >
                  Challenge The{" "}
                  <Box
                    component="span"
                    sx={{
                      background:
                        "linear-gradient(45deg,#7C4DFF,#00E5FF)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    AI Quiz Master
                  </Box>
                </Typography>

                <Typography
                  variant="h6"
                  sx={{
                    color: "text.secondary",
                    mb: 4,
                    lineHeight: 1.8,
                    fontSize: {
                      xs: "1rem",
                      md: "1.2rem",
                    },
                  }}
                >
                  Battle against AI in futuristic real-time
                  quizzes with animations, live scores,
                  adaptive difficulty, and intelligent
                  challenges.
                </Typography>

                {/* HERO BUTTONS */}
                <Stack
                  direction={{
                    xs: "column",
                    sm: "row",
                  }}
                  spacing={3}
                >
                  {/* START BATTLE */}
                  <motion.div
                    whileHover={{
                      scale: 1.05,
                      y: -3,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                  >
                    <Button
                      component={Link}
                      to="/quiz"
                      variant="contained"
                      size="large"
                      sx={{
                        px: 5,
                        py: 1.8,
                        fontSize: "18px",
                        fontWeight: "bold",
                        borderRadius: "16px",

                        background:
                          "linear-gradient(45deg,#7C4DFF,#00E5FF)",

                        boxShadow:
                          "0 0 25px rgba(124,77,255,0.5)",

                        position: "relative",

                        overflow: "hidden",

                        transition: "0.3s",

                        "&:hover": {
                          boxShadow:
                            "0 0 35px rgba(0,229,255,0.7)",
                        },

                        "&::before": {
                          content: '""',
                          position: "absolute",
                          top: 0,
                          left: "-100%",
                          width: "100%",
                          height: "100%",
                          background:
                            "rgba(255,255,255,0.2)",
                          transition: "0.5s",
                        },

                        "&:hover::before": {
                          left: "100%",
                        },
                      }}
                    >
                      Start Battle
                    </Button>
                  </motion.div>

                  {/* LEARN MORE */}
                  <motion.div
                    whileHover={{
                      scale: 1.05,
                    }}
                  >
                    <Button
                      component={Link}
                      to="/result"
                      variant="outlined"
                      size="large"
                      sx={{
                        px: 5,
                        py: 1.5,
                        borderRadius: "15px",
                        borderColor: "#7C4DFF",
                        color: "#fff",

                        "&:hover": {
                          borderColor: "#00E5FF",
                          background:
                            "rgba(255,255,255,0.05)",
                        },
                      }}
                    >
                      Explore Leaderboard
                    </Button>
                  </motion.div>
                </Stack>
              </motion.div>
            </Grid>

            {/* RIGHT SIDE */}
            <Grid item xs={12} md={6}>
              <motion.div
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    height: {
                      xs: "300px",
                      md: "450px",
                    },
                    borderRadius: "30px",
                    background:
                      "linear-gradient(135deg,#7C4DFF,#00E5FF)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    boxShadow:
                      "0 0 50px rgba(124,77,255,0.5)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Glow Effect */}
                  <Box
                    sx={{
                      position: "absolute",
                      width: "200px",
                      height: "200px",
                      borderRadius: "50%",
                      background:
                        "rgba(255,255,255,0.2)",
                      filter: "blur(40px)",
                    }}
                  />

                  <SmartToyIcon
                    sx={{
                      fontSize: 140,
                      zIndex: 2,
                    }}
                  />
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>

        {/* FEATURES SECTION */}
        <Container
          maxWidth="lg"
          sx={{
            pb: 12,
            position: "relative",
            zIndex: 1,
          }}
        >
          <Typography
            variant="h3"
            textAlign="center"
            sx={{
              mb: 8,
              fontWeight: "bold",
            }}
          >
            Why Choose BrainBattle?
          </Typography>

          <Grid container spacing={4}>
            {features.map((item, index) => (
              <Grid item xs={12} md={4} key={index}>
                <motion.div
                  whileHover={{
                    scale: 1.04,
                    y: -5,
                  }}
                >
                  <Card
                    sx={{
                      background:
                        "rgba(255,255,255,0.08)",
                      backdropFilter: "blur(10px)",
                      border:
                        "1px solid rgba(255,255,255,0.1)",
                      p: 2,
                      height: "100%",
                      borderRadius: "25px",
                      transition: "0.3s",

                      "&:hover": {
                        boxShadow:
                          "0 0 30px rgba(124,77,255,0.3)",
                      },
                    }}
                  >
                    <CardContent>
                      <Box
                        sx={{
                          mb: 3,
                          color: "#00E5FF",
                        }}
                      >
                        {item.icon}
                      </Box>

                      <Typography
                        variant="h5"
                        sx={{
                          mb: 2,
                          fontWeight: "bold",
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        sx={{
                          color: "text.secondary",
                          lineHeight: 1.8,
                          mb: 4,
                        }}
                      >
                        {item.desc}
                      </Typography>

                      <Button
                        component={Link}
                        to={item.path}
                        fullWidth
                        variant="contained"
                        sx={{
                          borderRadius: "14px",
                          py: 1.2,
                          background:
                            "linear-gradient(45deg,#7C4DFF,#00E5FF)",
                        }}
                      >
                        {item.button}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>

        <Footer />
      </Box>
    </>
  );
};

export default Home;