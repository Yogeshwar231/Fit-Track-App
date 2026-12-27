import { Box, Button, Card, CardActionArea, CardContent, Grid, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { ACTIVITY_TYPES } from "../activityTypes";

const QUOTES = [
  "Every workout counts, especially the first one.",
  "Start where you are. Build from there.",
  "Small steps, repeated often, go a long way.",
  "You don't have to be fast. You just have to begin.",
];

const STARTERS = [
  { type: "RUNNING", title: "Easy jog", text: "20 minutes at a pace where you can still talk." },
  { type: "CYCLING", title: "Relaxed ride", text: "30 minutes on a flat route." },
  { type: "SWIMMING", title: "Gentle swim", text: "20 minutes, resting whenever you need." },
];

// one quote per day of the week, so it changes without flickering on re-render
const quote = QUOTES[new Date().getDay() % QUOTES.length];

export const EmptyState = ({ onStart }) => (
  <Box>
    <Box
      sx={{
        p: { xs: 4, md: 6 },
        mb: 3,
        borderRadius: "18px",
        color: "#fff",
        textAlign: "center",
        background: "linear-gradient(135deg, #312e81, #4f46e5 55%, #f97316)",
      }}
    >
      <Typography variant="h4" gutterBottom>Welcome to FitTrack!</Typography>
      <Typography variant="h6" sx={{ fontWeight: 400, fontStyle: "italic", mb: 3 }}>
        {quote}
      </Typography>
      <Button
        size="large"
        variant="contained"
        color="inherit"
        startIcon={<AddIcon />}
        onClick={() => onStart("RUNNING")}
        sx={{ color: "primary.main", bgcolor: "#fff" }}
      >
        Log your first activity
      </Button>
    </Box>

    <Typography variant="h6" sx={{ mb: 2 }}>Not sure where to start?</Typography>
    <Grid container spacing={2}>
      {STARTERS.map(({ type, title, text }) => {
        const { Icon, color } = ACTIVITY_TYPES[type];
        return (
          <Grid size={{ xs: 12, sm: 4 }} key={type}>
            <Card sx={{ height: "100%" }}>
              <CardActionArea sx={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "stretch", justifyContent: "flex-start" }} onClick={() => onStart(type)}>
                <Box sx={{ display: "grid", placeItems: "center", height: 120, bgcolor: `${color}1f` }}>
                  <Icon sx={{ fontSize: 64, color }} />
                </Box>
                <CardContent>
                  <Typography variant="h6">{title}</Typography>
                  <Typography color="text.secondary">{text}</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  </Box>
);
