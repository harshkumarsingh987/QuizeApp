 import { Box, Typography } from "@mui/material";

const CircularTimer = ({ timeLeft = 20, total = 20 }) => {
  const radius = 40;
  const stroke = 6;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  const progress = (timeLeft / total) * 100;
  const strokeDashoffset =
    circumference - (progress / 100) * circumference;

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        mb: 2,
      }}
    >
      <svg height={100} width={100}>
        {/* BACK CIRCLE */}
        <circle
          stroke="rgba(255,255,255,0.2)"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={50}
          cy={50}
        />

        {/* PROGRESS CIRCLE */}
        <circle
          stroke={progress > 50 ? "#00E5FF" : "#FF5252"}
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference + " " + circumference}
          style={{ strokeDashoffset }}
          r={normalizedRadius}
          cx={50}
          cy={50}
        />
      </svg>

      {/* TEXT INSIDE */}
      <Typography
        sx={{
          position: "absolute",
          fontSize: "18px",
          fontWeight: "bold",
          color: "white",
        }}
      >
        {timeLeft}s
      </Typography>
    </Box>
  );
};

export default CircularTimer;