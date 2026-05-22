 import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  Box,
  Container,
  Typography,
  Stack,
  Button,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import ResultCard from "../components/ResultCard";

const Result = () => {

  const navigate =
    useNavigate();

  const [users, setUsers] =
    useState([]);

  // RANDOM PLAYERS
  const randomUsers = [
    {
      username: "Alex",
      score: 120,
      streak: 4,
    },

    {
      username: "Shadow",
      score: 200,
      streak: 8,
    },

    {
      username: "Neo",
      score: 160,
      streak: 6,
    },

    {
      username: "John",
      score: 90,
      streak: 2,
    },
  ];

  // FETCH
  const fetchLeaderboard =
    async () => {

      try {

        const res =
          await axios.get(
  "http://localhost:5000/api/users/leaderboard"
);

        const backendUsers =
  res.data.users || [];

        // MERGE + SORT
        const merged =
          [
            ...backendUsers,
            ...randomUsers,
          ].sort((a, b) => {
  const scoreA =
    a.score || a.totalScore || 0;

  const scoreB =
    b.score || b.totalScore || 0;

  return scoreB - scoreA;
});

        setUsers(merged);

      } catch (err) {

        console.log(
          "Leaderboard error:",
          err
        );
      }
    };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  return (
    <>
      <Navbar />

      <Box
        sx={{
          minHeight: "100vh",

          pt: 15,

          pb: 6,

          background:
            "linear-gradient(to right,#0F172A,#111827)",
        }}
      >

        <Container maxWidth="md">

          {/* TITLE */}
          <Typography
            variant="h3"

            textAlign="center"

            sx={{
              mb: 2,

              color: "white",

              fontWeight:
                "bold",
            }}
          >
            🏆 Live Leaderboard
          </Typography>

          <Typography
            textAlign="center"

            sx={{
              mb: 5,

              color:
                "rgba(255,255,255,0.6)",
            }}
          >
            Real-time battle rankings
          </Typography>

          {/* LIST */}
          <Stack spacing={3}>

            {users.length > 0 ? (

              users.map(
                (
                  user,
                  index
                ) => (

                  <ResultCard
                    key={
                      user._id ||
                      index
                    }

                    user={user}

                    index={
                      index
                    }
                  />
                )
              )

            ) : (

              <Typography
                color="white"

                textAlign="center"
              >
                No scores yet
              </Typography>
            )}

          </Stack>

          {/* BACK BUTTON */}
          <Box
            sx={{
              textAlign:
                "center",

              mt: 6,
            }}
          >

            <Button
              variant="contained"

              onClick={() =>
                navigate(
                  "/quiz"
                )
              }

              sx={{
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
              ⚔ Back To Battle
            </Button>

          </Box>

        </Container>

      </Box>
    </>
  );
};

export default Result;