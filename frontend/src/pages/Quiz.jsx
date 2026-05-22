import { useState, useEffect } from "react";

import axios from "axios";

import {
  Box,
  Typography,
  Button,
  Stack,
  Slide,
  Chip,
  Paper,
  LinearProgress,
  Fade,
} from "@mui/material";

import QuizCard from "../components/QuizCard";
import Navbar from "../components/Navbar";
import CircularTimer from "../components/CircularTimer";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";

import { useNavigate } from "react-router-dom";

const Quiz = () => {

  const navigate = useNavigate();

  // ================= STATES =================

  const [questions, setQuestions] =
    useState([]);

  const [current, setCurrent] =
    useState(0);

  const [score, setScore] =
    useState(0);

  const [streak, setStreak] =
    useState(0);

  const [bestStreak, setBestStreak] =
    useState(0);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [showResult, setShowResult] =
    useState(false);

  const [timeLeft, setTimeLeft] =
    useState(20);

  const [shake, setShake] =
    useState(false);

  const [rank, setRank] =
    useState(999);

  const [showAIPopup, setShowAIPopup] =
    useState(false);

  // ================= FETCH QUIZ =================

  const startBattle = async () => {

    try {

      setLoading(true);

      setError("");

      setShowResult(false);

      const storedUser =
        JSON.parse(
          localStorage.getItem("user")
        );

      const res =
        await axios.post(
          "http://localhost:5000/api/quiz/generate-ai",
          {
            topic: "JavaScript",

            difficulty:
              "medium",

            userId:
              storedUser?.id ||
              storedUser?._id,
          }
        );

      const data =
        res.data.quiz || [];

      setQuestions(data);

      setCurrent(0);

      setScore(0);

      setStreak(0);

      setBestStreak(0);

      setTimeLeft(20);

      setRank(999);

    } catch (err) {

      console.log(err);

      setError(
        "Failed to load quiz"
      );

    } finally {

      setLoading(false);
    }
  };

  // ================= POINT SYSTEM =================

  const calculatePoints = (
    isCorrect,
    timeTaken
  ) => {

    if (!isCorrect) return 0;

    let multiplier = 1;

    if (streak >= 8) {

      multiplier = 5;

    } else if (streak >= 5) {

      multiplier = 3;

    } else if (streak >= 2) {

      multiplier = 2;
    }

    let speedBonus = 1;

    if (timeTaken <= 5) {

      speedBonus = 10;

    } else if (
      timeTaken <= 10
    ) {

      speedBonus = 5;

    } else {

      speedBonus = 2;
    }

    return (
      10 * multiplier +
      speedBonus
    );
  };

  // ================= SAVE SCORE =================

  const saveScore = async (
    finalScore,
    didWin = true
  ) => {

    try {

      const storedUser =
        JSON.parse(
          localStorage.getItem("user")
        );

      if (
        !storedUser?.id &&
        !storedUser?._id
      ) {

        console.log(
          "User ID missing"
        );

        return;
      }

      const res =
        await axios.post(
          "http://localhost:5000/api/quiz/submit",
          {
            userId:
              storedUser?.id ||
              storedUser?._id,

            score:
              finalScore,

            isWinner:
              didWin,
          }
        );

      // UPDATED USER
      const updatedUser =
        res.data.user;

      // SAVE UPDATED USER
      localStorage.setItem(
        "user",
        JSON.stringify(
          updatedUser
        )
      );

      console.log(
        "Quiz Stats Updated"
      );

      console.log(
        updatedUser
      );

    } catch (error) {

      console.log(
        error.response?.data ||
        error.message
      );
    }
  };

  // ================= HANDLE ANSWER =================

  const handleAnswer = async (
    selected
  ) => {

    const correct =
      questions[current]?.answer;

    const isCorrect =
      selected === correct;

    const timeTaken =
      20 - timeLeft;

    let finalScore = score;

    // CORRECT ANSWER
    if (isCorrect) {

      const newStreak =
        streak + 1;

      setStreak(newStreak);

      if (
        newStreak >
        bestStreak
      ) {

        setBestStreak(
          newStreak
        );
      }

      const points =
        calculatePoints(
          isCorrect,
          timeTaken
        );

      finalScore =
        score + points;

      setScore(finalScore);

      // LIVE RANK
      if (newStreak >= 8) {

        setRank(1);

      } else if (
        newStreak >= 5
      ) {

        setRank(2);

      } else if (
        newStreak >= 3
      ) {

        setRank(5);
      }

    } else {

      // WRONG ANSWER

      setStreak(0);

      setShake(true);

      setTimeout(() => {

        setShake(false);

      }, 400);
    }

    // LAST QUESTION
    const isLast =
      current + 1 >=
      questions.length;

    if (isLast) {

      setShowResult(true);

      // SAVE PERFORMANCE
      await saveScore(
        finalScore,
        finalScore > 0
      );

      return;
    }

    // NEXT QUESTION
    setCurrent((prev) =>
      prev + 1
    );

    setTimeLeft(20);
  };

  // ================= AUTO START =================

  useEffect(() => {

    startBattle();

  }, []);

  // ================= TIMER =================

  useEffect(() => {

    if (
      showResult ||
      questions.length === 0
    ) {
      return;
    }

    const timer =
      setInterval(() => {

        setTimeLeft((prev) => {

          if (prev === 1) {

            handleAnswer("");

            return 20;
          }

          return prev - 1;
        });

      }, 1000);

    return () =>
      clearInterval(timer);

  }, [
    current,
    showResult,
    questions,
  ]);

  // ================= AI POPUP =================

  useEffect(() => {

    if (showResult) return;

    const interval =
      setInterval(() => {

        setShowAIPopup(true);

        setTimeout(() => {

          setShowAIPopup(false);

        }, 3000);

      }, 5000);

    return () =>
      clearInterval(interval);

  }, [showResult]);

  // ================= PROGRESS =================

  const progress =
    questions.length > 0
      ? (
          ((current + 1) /
            questions.length) *
          100
        )
      : 0;

  return (
    <Box
      sx={{
        minHeight: "100vh",

        px: 2,
        pb: 5,

        background:
          "linear-gradient(to right,#0F172A,#111827)",

        transition: "0.3s",

        transform: shake
          ? "translateX(-10px)"
          : "none",
      }}
    >

      <Navbar />

      {/* AI POPUP */}

      <Slide
        direction="left"
        in={showAIPopup}
        mountOnEnter
        unmountOnExit
      >
        <Paper
          onClick={() =>
            navigate("/ai-chat")
          }
          sx={{
            position: "fixed",

            right: 20,
            bottom: 30,

            zIndex: 9999,

            px: 3,
            py: 2,

            cursor: "pointer",

            borderRadius: "20px",

            background:
              "linear-gradient(45deg,#7C4DFF,#00E5FF)",

            color: "white",

            boxShadow:
              "0 10px 30px rgba(0,0,0,0.4)",
          }}
        >
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
          >
            <SmartToyIcon />

            <Typography
              fontWeight="bold"
            >
              Need Help? Ask AI 🤖
            </Typography>
          </Stack>
        </Paper>
      </Slide>

      {/* TOP SECTION */}

      <Paper
        elevation={0}
        sx={{
          mt: 12,

          mx: "auto",

          maxWidth: "1100px",

          p: 3,

          borderRadius: "25px",

          background:
            "rgba(255,255,255,0.06)",

          backdropFilter:
            "blur(12px)",

          border:
            "1px solid rgba(255,255,255,0.08)",
        }}
      >

        <Stack
          direction={{
            xs: "column",
            md: "row",
          }}
          justifyContent="space-between"
          alignItems="center"
          spacing={3}
        >

          {/* LEFT */}

          <Box>

            <Typography
              variant="h4"
              sx={{
                color: "white",
                fontWeight: "bold",
              }}
            >
              ⚔ BrainBattle Arena
            </Typography>

            <Typography
              sx={{
                color:
                  "rgba(255,255,255,0.7)",

                mt: 1,
              }}
            >
              Question {current + 1}
              {" / "}
              {questions.length}
            </Typography>

          </Box>

          {/* TIMER */}

          {!showResult &&
            questions.length > 0 && (
              <CircularTimer
                timeLeft={timeLeft}
                total={20}
              />
            )}

          {/* STATS */}

          <Stack
            direction="row"
            spacing={2}
            flexWrap="wrap"
            justifyContent="center"
          >

            <Chip
              icon={
                <EmojiEventsIcon />
              }
              label={`${score} pts`}
              sx={{
                background:
                  "#7C4DFF",

                color: "white",

                fontWeight: "bold",
              }}
            />

            <Chip
              icon={
                <LocalFireDepartmentIcon />
              }
              label={`${streak} streak`}
              sx={{
                background:
                  "#FF6D00",

                color: "white",

                fontWeight: "bold",
              }}
            />

            <Chip
              label={`⚡ Rank #${rank}`}
              sx={{
                background:
                  "#00C853",

                color: "white",

                fontWeight: "bold",
              }}
            />

          </Stack>
        </Stack>

        {/* PROGRESS */}

        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            mt: 4,

            height: 10,

            borderRadius: "20px",

            background:
              "rgba(255,255,255,0.1)",
          }}
        />

      </Paper>

      {/* ERROR */}

      {error && (
        <Typography
          color="error"
          textAlign="center"
          mt={4}
        >
          {error}
        </Typography>
      )}

      {/* LOADING */}

      {loading && (
        <Typography
          color="white"
          textAlign="center"
          mt={5}
        >
          Loading Battle...
        </Typography>
      )}

      {/* QUIZ */}

      {!loading &&
        !error &&
        questions.length > 0 &&
        !showResult && (

          <Fade in timeout={500}>

            <Box
              sx={{
                maxWidth: "1100px",

                mx: "auto",

                mt: 5,
              }}
            >

              <QuizCard
                question={
                  questions[current]
                    ?.question
                }

                options={
                  questions[current]
                    ?.options || []
                }

                answer={
                  questions[current]
                    ?.answer
                }

                handleAnswer={
                  handleAnswer
                }

                current={current}
              />

            </Box>

          </Fade>
        )}

      {/* RESULT */}

      {showResult && (

        <Paper
          elevation={0}
          sx={{
            mt: 8,

            mx: "auto",

            maxWidth: "700px",

            p: 5,

            textAlign: "center",

            borderRadius: "30px",

            background:
              "rgba(255,255,255,0.06)",

            backdropFilter:
              "blur(12px)",

            border:
              "1px solid rgba(255,255,255,0.08)",
          }}
        >

          <Typography
            variant="h2"
            sx={{
              color: "white",

              fontWeight: "bold",
            }}
          >
            🎉 Victory
          </Typography>

          <Typography
            variant="h5"
            sx={{
              mt: 3,

              color: "#00E5FF",
            }}
          >
            Final Score: {score}
          </Typography>

          <Typography
            sx={{
              mt: 2,

              color: "#FF9800",

              fontSize: "20px",
            }}
          >
            🔥 Best Streak:
            {" "}
            {bestStreak}
          </Typography>

          <Typography
            sx={{
              mt: 2,

              color:
                "rgba(255,255,255,0.7)",
            }}
          >
            ⚡ Final Rank:
            {" "}
            #{rank}
          </Typography>

          <Button
            variant="contained"

            onClick={startBattle}

            sx={{
              mt: 5,

              px: 5,
              py: 1.5,

              borderRadius:
                "15px",

              fontWeight:
                "bold",

              background:
                "linear-gradient(45deg,#7C4DFF,#00E5FF)",
            }}
          >
            Play Again
          </Button>

        </Paper>
      )}

    </Box>
  );
};

export default Quiz;