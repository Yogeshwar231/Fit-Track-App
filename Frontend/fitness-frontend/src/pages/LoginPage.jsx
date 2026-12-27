import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import LoginIcon from "@mui/icons-material/Login";
import { ACTIVITY_TYPES } from "../activityTypes";

export const LoginPage = ({ onLogin, onRegister }) => (
  <Box
    sx={{
      minHeight: "100vh",
      display: "grid",
      gridTemplateColumns: { xs: "1fr", md: "1.2fr 1fr" },
    }}
  >
    <Box
      sx={{
        display: { xs: "none", md: "flex" },
        flexDirection: "column",
        justifyContent: "center",
        p: 8,
        color: "#fff",
        background: "linear-gradient(135deg, #312e81, #4f46e5 55%, #f97316)",
      }}
    >
      <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
        Train smarter.
        <br />
        Track everything.
      </Typography>
      <Typography sx={{ opacity: 0.85, maxWidth: 440, mb: 4 }}>
        Log your workouts and get AI recommendations for every session.
      </Typography>
      <Stack direction="row" spacing={2}>
        {Object.values(ACTIVITY_TYPES).map(({ label, Icon }) => (
          <Stack
            key={label}
            spacing={1}
            sx={{
              alignItems: "center",
              p: 2,
              width: 110,
              borderRadius: 3,
              bgcolor: "rgba(255,255,255,0.15)",
            }}
          >
            <Icon fontSize="large" />
            <Typography variant="body2">{label}</Typography>
          </Stack>
        ))}
      </Stack>
    </Box>

    <Box sx={{ display: "grid", placeItems: "center", p: 3 }}>
      <Paper
        variant="outlined"
        sx={{ p: 5, width: "100%", maxWidth: 400, textAlign: "center" }}
      >
        <FitnessCenterIcon color="primary" sx={{ fontSize: 56, mb: 1 }} />
        <Typography variant="h4" gutterBottom>
          FitTrack
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Sign in to continue to your dashboard
        </Typography>
        <Button
          fullWidth
          size="large"
          variant="contained"
          startIcon={<LoginIcon />}
          onClick={onLogin}
        >
          Sign in securely
          <Button
            fullWidth
            size="large"
            variant="outlined"
            sx={{ mt: 2 }}
            onClick={onRegister}
          >
            Create account
          </Button>
        </Button>
      </Paper>
    </Box>
  </Box>
);
