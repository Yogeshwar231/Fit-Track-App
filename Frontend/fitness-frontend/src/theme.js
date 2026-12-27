import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: { main: "#4f46e5" },
    secondary: { main: "#f97316" },
    background: { default: "#f5f6fb" },
    text: { primary: "#111827", secondary: "#6b7280" },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Roboto, Arial, sans-serif',
    h4: { fontWeight: 800 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiCard: {
      styleOverrides: {
        root: {
          border: "1px solid #e8eaf2",
          boxShadow: "0 4px 20px rgba(17,24,39,0.05)",
        },
      },
    },
  },
});
