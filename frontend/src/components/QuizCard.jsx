import { useState, useEffect } from "react";

import {
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  Box,
} from "@mui/material";

import { motion } from "framer-motion";

const QuizCard = ({
  question,
  options = [],
  answer,
  handleAnswer,
  current,
}) => {

  const [selected, setSelected] =
    useState(null);

  const [showResult, setShowResult] =
    useState(false);

  // RESET QUESTION
  useEffect(() => {

    setSelected(null);

    setShowResult(false);

  }, [current]);

  // OPTION CLICK
  const onClickOption = (option) => {

    if (selected) return;

    setSelected(option);

    setShowResult(true);

    setTimeout(() => {

      handleAnswer(option);

      setSelected(null);

      setShowResult(false);

    }, 1000);
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}

      transition={{
        duration: 0.5,
      }}
    >
      <Card
        sx={{
          p: {
            xs: 2,
            md: 4,
          },

          background:
            "rgba(255,255,255,0.08)",

          backdropFilter:
            "blur(12px)",

          color: "white",

          borderRadius: "25px",

          border:
            "1px solid rgba(255,255,255,0.1)",

          boxShadow:
            "0 0 30px rgba(124,77,255,0.2)",
        }}
      >
        <CardContent>

          {/* QUESTION NUMBER */}

          <Typography
            sx={{
              color: "#00E5FF",
              mb: 1,
              fontWeight: "bold",
            }}
          >
            Question {current + 1}
          </Typography>

          {/* QUESTION */}

          <Typography
            variant="h5"

            sx={{
              mb: 4,

              fontWeight: "bold",

              lineHeight: 1.5,

              fontSize: {
                xs: "1.2rem",
                md: "1.6rem",
              },
            }}
          >
            {question}
          </Typography>

          {/* OPTIONS */}

          <Stack spacing={2}>

            {options.map((option, i) => {

              let background =
                "rgba(255,255,255,0.05)";

              let border =
                "1px solid rgba(255,255,255,0.1)";

              // SHOW RESULT
              if (showResult) {

                // CORRECT
                if (option === answer) {

                  background =
                    "linear-gradient(45deg,#00C853,#69F0AE)";

                  border =
                    "1px solid #00E676";
                }

                // WRONG
                else if (
                  option === selected
                ) {

                  background =
                    "linear-gradient(45deg,#D50000,#FF5252)";

                  border =
                    "1px solid #FF1744";
                }
              }

              return (
                <motion.div
                  key={i}

                  whileHover={{
                    scale: 1.02,
                  }}

                  whileTap={{
                    scale: 0.98,
                  }}
                >
                  <Button
                    fullWidth

                    onClick={() =>
                      onClickOption(option)
                    }

                    disabled={!!selected}

                    sx={{
                      justifyContent:
                        "flex-start",

                      textAlign: "left",

                      padding: "16px",

                      borderRadius: "16px",

                      color: "white",

                      border,

                      background,

                      textTransform:
                        "none",

                      fontSize: {
                        xs: "15px",
                        md: "17px",
                      },

                      fontWeight: 500,

                      transition:
                        "0.3s",

                      backdropFilter:
                        "blur(10px)",

                      "&:hover": {
                        background:
                          showResult
                            ? background
                            : "rgba(124,77,255,0.15)",

                        border:
                          "1px solid #7C4DFF",
                      },

                      "&.Mui-disabled":
                        {
                          color: "white",
                        },
                    }}
                  >
                    <Box
                      sx={{
                        width: 35,
                        height: 35,

                        borderRadius: "50%",

                        background:
                          "rgba(255,255,255,0.1)",

                        display: "flex",

                        justifyContent:
                          "center",

                        alignItems:
                          "center",

                        mr: 2,

                        fontWeight: "bold",
                      }}
                    >
                      {String.fromCharCode(
                        65 + i
                      )}
                    </Box>

                    {option}
                  </Button>
                </motion.div>
              );
            })}
          </Stack>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default QuizCard;