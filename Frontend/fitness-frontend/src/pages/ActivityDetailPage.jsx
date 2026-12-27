import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import {
  deleteActivity,
  getActivities,
  getActivityDetail,
} from "../services/api";
import { formatDate, getType } from "../activityTypes";
import { ConfirmDelete } from "../components/ConfirmDelete";

const Section = ({ title, items }) =>
  items?.length ? (
    <>
      <Divider sx={{ my: 2 }} />
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <Box component="ul" sx={{ pl: 3, m: 0 }}>
        {items.map((item, index) => (
          <Typography component="li" key={index} sx={{ mb: 0.5 }}>
            {typeof item === "string" ? item : JSON.stringify(item)}
          </Typography>
        ))}
      </Box>
    </>
  ) : null;

export const ActivityDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activity, setActivity] = useState(undefined);
  const [recommendation, setRecommendation] = useState(undefined);
  const [confirm, setConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadActivity = async () => {
      try {
        const { data } = await getActivities();
        setActivity(data.find((a) => a.id === id) ?? null);
      } catch (err) {
        console.error("Error fetching activity:", err);
        setActivity(null);
      }
    };
    const loadRecommendation = async () => {
      try {
        const { data } = await getActivityDetail(id);
        setRecommendation(data.activity ? data.recommendation : data);
      } catch (err) {
        console.error("Error fetching recommendation:", err);
        setRecommendation(null);
      }
    };
    loadActivity();
    loadRecommendation();
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteActivity(id);
      navigate("/activities", { replace: true });
    } catch (err) {
      console.error("Error deleting activity:", err);
      setError(`Delete failed (${err.response?.status ?? "network error"})`);
      setDeleting(false);
      setConfirm(false);
    }
  };

  const back = (
    <Button
      startIcon={<ArrowBackIcon />}
      onClick={() => navigate("/activities")}
    >
      Back to dashboard
    </Button>
  );

  if (activity === undefined) {
    return (
      <Box sx={{ textAlign: "center", py: 6 }}>
        <CircularProgress />
      </Box>
    );
  }
  if (activity === null) {
    return (
      <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
        {back}
        <Alert severity="warning">Activity not found.</Alert>
      </Stack>
    );
  }

  const { label, Icon, color } = getType(activity.type);
  const metrics = Object.entries(activity.additionalMetrics ?? {});
  const tiles = [
    ["Duration", `${activity.duration} min`],
    ["Calories", `${activity.caloriesBurned} kcal`],
    ...metrics.map(([key, value]) => [
      key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()),
      String(value),
    ]),
  ];

  return (
    <Box sx={{ maxWidth: 800, mx: "auto" }}>
      <Stack direction="row" sx={{ justifyContent: "space-between", mb: 2 }}>
        {back}
        <Button
          color="error"
          startIcon={<DeleteOutlineIcon />}
          onClick={() => setConfirm(true)}
        >
          Delete
        </Button>
      </Stack>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Card sx={{ mb: 3, borderTop: `4px solid ${color}` }}>
        <CardContent>
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", mb: 3 }}
          >
            <Avatar sx={{ bgcolor: color, width: 56, height: 56 }}>
              <Icon />
            </Avatar>
            <Box>
              <Typography variant="h5">{label}</Typography>
              <Typography color="text.secondary">
                {formatDate(activity)}
              </Typography>
            </Box>
          </Stack>
          <Grid container spacing={2}>
            {tiles.map(([name, value]) => (
              <Grid size={{ xs: 6, sm: 3 }} key={name}>
                <Typography variant="caption" color="text.secondary">
                  {name}
                </Typography>
                <Typography variant="h6">{value}</Typography>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            AI Recommendation
          </Typography>
          {recommendation === undefined ? (
            <CircularProgress size={24} />
          ) : !recommendation ? (
            <Alert severity="info">
              No recommendation available yet. Refresh the page in a moment.
            </Alert>
          ) : (
            <>
              <Typography sx={{ whiteSpace: "pre-line" }}>
                {recommendation.analysis ?? recommendation.recommendation}
              </Typography>
              <Section
                title="Improvements"
                items={recommendation.improvements}
              />
              <Section title="Suggestions" items={recommendation.suggestions} />
              <Section
                title="Safety guidelines"
                items={recommendation.safety ?? recommendation.safetyGuidelines}
              />
            </>
          )}
        </CardContent>
      </Card>

      <ConfirmDelete
        open={confirm}
        busy={deleting}
        onCancel={() => setConfirm(false)}
        onConfirm={handleDelete}
      />
    </Box>
  );
};
