import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import DirectionsBikeIcon from "@mui/icons-material/DirectionsBike";
import PoolIcon from "@mui/icons-material/Pool";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";

export const ACTIVITY_TYPES = {
  RUNNING: { label: "Running", Icon: DirectionsRunIcon, color: "#f97316" },
  CYCLING: { label: "Cycling", Icon: DirectionsBikeIcon, color: "#10b981" },
  SWIMMING: { label: "Swimming", Icon: PoolIcon, color: "#0ea5e9" },
};

export const getType = (type) =>
  ACTIVITY_TYPES[type] ?? {
    label: type ?? "Activity",
    Icon: FitnessCenterIcon,
    color: "#6366f1",
  };

export const formatDate = (activity) => {
  const value = activity.startTime ?? activity.createdAt ?? activity.CreatedAt;
  if (!value) return "Date not set";
  return new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
};
