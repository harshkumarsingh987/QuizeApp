 import { Box, CircularProgress, Typography } from "@mui/material";

const Timer = ({ time }) => {
  return (
    <Box
      sx={{
        position: "relative",
        display: "inline-flex",
      }}
    >
      <CircularProgress
        variant="determinate"
        value={(time / 30) * 100}
        size={90}
        thickness={4}
      />

      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: "absolute",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography variant="h6">
          {time}s
        </Typography>
      </Box>
    </Box>
  );
};

export default Timer;