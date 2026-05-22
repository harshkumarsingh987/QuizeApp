import {
  Avatar,
  Paper,
  Stack,
  Typography,
  Chip,
} from "@mui/material";

import { motion } from "framer-motion";

const ResultCard = ({
  user,
  index,
}) => {

  // 🥇 TOP 3 COLORS
  const rankColor =
    index === 0
      ? "#FFD700"
      : index === 1
      ? "#C0C0C0"
      : index === 2
      ? "#CD7F32"
      : "#7C4DFF";

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -40,
      }}

      animate={{
        opacity: 1,
        x: 0,
      }}

      transition={{
        duration: 0.3,
        delay: index * 0.1,
      }}
    >
      <Paper
        sx={{
          p: 3,

          background:
            "rgba(255,255,255,0.08)",

          backdropFilter:
            "blur(10px)",

          borderRadius: "20px",

          border:
            "1px solid rgba(255,255,255,0.08)",

          transition: "0.3s",

          "&:hover": {
            transform:
              "translateY(-4px)",
          },
        }}
      >

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >

          {/* LEFT */}
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
          >

            <Avatar
              sx={{
                bgcolor:
                  rankColor,

                fontWeight:
                  "bold",
              }}
            >
              {user.username?.[0]}
            </Avatar>

            <Stack>

              <Typography
                variant="h6"
                color="white"
              >
                #{index + 1}
                {" "}
                {user.username}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color:
                    "rgba(255,255,255,0.6)",
                }}
              >
                🔥 Streak:
                {" "}
                {user.streak || 0}
              </Typography>

            </Stack>

          </Stack>

          {/* RIGHT */}
          <Chip
            label={`${user.score} pts`}

            sx={{
              background:
                "linear-gradient(45deg,#7C4DFF,#00E5FF)",

              color: "white",

              fontWeight:
                "bold",

              fontSize: "15px",
            }}
          />

        </Stack>

      </Paper>
    </motion.div>
  );
};

export default ResultCard;