import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#7C4DFF",
    },

    secondary: {
      main: "#00E5FF",
    },

    background: {
      default: "#0F172A",
      paper: "rgba(255,255,255,0.08)",
    },

    text: {
      primary: "#FFFFFF",
      secondary: "#CBD5E1",
    },
  },

  typography: {
    fontFamily: "Poppins, sans-serif",

    h2: {
      fontWeight: 700,
    },

    h3: {
      fontWeight: 700,
    },

    h4: {
      fontWeight: 600,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 20,
  },
});

export default theme;