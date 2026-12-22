import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#4A192C", // Deep Rose Plum
      light: "#FAF7F4", // Warm Ivory
      dark: "#320F1D", // Deeper Plum
      gold: "#C89B3C", // Champagne Gold
      customBlack: "#1E1418",
    },
    secondary: {
      main: "#C89B3C", // Champagne Gold
      light: "#F5E7C4",
      dark: "#9C7521",
    },
    background: {
      default: "#FAF7F4",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#23141B",
      secondary: "#6E5A63",
    },
  },

  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  typography: {
    fontFamily: "'Poppins', 'Segoe UI', sans-serif",
    h1: {
      fontSize: "4.5rem",
      fontWeight: 700,
      "@media (max-width:960px)": {
        fontSize: "3.5rem",
      },
      "@media (max-width:600px)": {
        fontSize: "2.5rem",
      },
    },
    h2: {
      fontSize: "3rem",
      fontWeight: 600,
      "@media (max-width:960px)": {
        fontSize: "2.4rem",
      },
      "@media (max-width:600px)": {
        fontSize: "1.8rem",
      },
    },
    h3: {
      fontSize: "2.25rem",
      fontWeight: 600,
      "@media (max-width:960px)": {
        fontSize: "1.8rem",
      },
      "@media (max-width:600px)": {
        fontSize: "1.4rem",
      },
    },
    h4: {
      fontSize: "1.75rem",
      fontWeight: 500,
      "@media (max-width:960px)": {
        fontSize: "1.4rem",
      },
      "@media (max-width:600px)": {
        fontSize: "1.2rem",
      },
    },
    h5: {
      fontSize: "1.25rem",
      fontWeight: 500,
    },
    h6: {
      fontSize: "1.1rem",
      fontWeight: 500,
    },
    body1: {
      fontSize: "0.95rem",
      lineHeight: 1.6,
    },
    body2: {
      fontSize: "0.85rem",
      lineHeight: 1.5,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: "6px",
          fontWeight: 500,
        },
        containedPrimary: {
          backgroundColor: "#4A192C",
          color: "#FAF7F4",
          "&:hover": {
            backgroundColor: "#320F1D",
          },
        },
      },
    },
  },
});

export default theme;