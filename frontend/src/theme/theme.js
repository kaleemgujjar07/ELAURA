import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#0B3B24", // Deep Emerald Forest Green
      light: "#FAF9F6", // Off-white cream
      dark: "#062315", // Darker Forest
      gold: "#D4AF37", // Warm metallic Champagne Gold
      customBlack: "#121815",
    },
    secondary: {
      main: "#D4AF37", // Gold
      light: "#F7E8A4",
      dark: "#A47E1B",
    },
    background: {
      default: "#FAF9F6",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1A2520",
      secondary: "#5C6F66",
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
          backgroundColor: "#0B3B24",
          color: "#FAF9F6",
          "&:hover": {
            backgroundColor: "#062315",
          },
        },
      },
    },
  },
});

export default theme;