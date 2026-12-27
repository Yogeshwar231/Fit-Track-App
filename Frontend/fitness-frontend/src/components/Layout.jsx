import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
} from "@mui/material";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import LogoutIcon from "@mui/icons-material/Logout";
import { Link } from "react-router";

export const Layout = ({ user, onLogout, children }) => {
  const name = user?.name ?? user?.preferred_username ?? "Athlete";

  return (
    <Box sx={{ minHeight: "100vh" }}>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{ borderBottom: "1px solid #e8eaf2" }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 1.5 }}>
            <Box
              component={Link}
              to="/activities"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                textDecoration: "none",
                color: "primary.main",
              }}
            >
              <FitnessCenterIcon />
              <Typography variant="h6">FitTrack</Typography>
            </Box>
            <Box sx={{ flexGrow: 1 }} />
            <Avatar sx={{ bgcolor: "primary.main", width: 34, height: 34 }}>
              {name[0].toUpperCase()}
            </Avatar>
            <Typography sx={{ display: { xs: "none", sm: "block" } }}>
              {name}
            </Typography>
            <Button
              color="inherit"
              startIcon={<LogoutIcon />}
              onClick={onLogout}
            >
              Logout
            </Button>
          </Toolbar>
        </Container>
      </AppBar>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {children}
      </Container>
    </Box>
  );
};
