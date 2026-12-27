// import { useCallback, useEffect, useState } from "react";
// import {
//   Alert,
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Chip,
//   CircularProgress,
//   Grid,
//   Snackbar,
//   Stack,
//   Typography,
// } from "@mui/material";
// import AddIcon from "@mui/icons-material/Add";
// import { deleteActivity, getActivities } from "../services/api";
// import { ACTIVITY_TYPES } from "../activityTypes";
// import { ActivityForm } from "../components/ActivityForm";
// import { ActivityList } from "../components/ActivityList";
// import { ConfirmDelete } from "../components/ConfirmDelete";

// export const DashboardPage = () => {
//   const [activities, setActivities] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [filter, setFilter] = useState("ALL");
//   const [formOpen, setFormOpen] = useState(false);
//   const [toDelete, setToDelete] = useState(null);
//   const [deleting, setDeleting] = useState(false);
//   const [message, setMessage] = useState("");
//   const [reload, setReload] = useState(0);

//   useEffect(() => {
//     const load = async () => {
//       try {
//         const response = await getActivities();
//         setActivities(response.data);
//         setError("");
//       } catch (err) {
//         console.error("Error fetching activities:", err);
//         setError("Could not load your activities.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     load();
//   }, [reload]);

//   const handleAdded = useCallback(() => {
//     setMessage("Activity added");
//     setReload((n) => n + 1);
//   }, []);

//   const handleDelete = async () => {
//     setDeleting(true);
//     try {
//       await deleteActivity(toDelete.id);
//       setActivities((list) => list.filter((a) => a.id !== toDelete.id));
//       setMessage("Activity deleted");
//     } catch (err) {
//       console.error("Error deleting activity:", err);
//       setMessage(`Delete failed (${err.response?.status ?? "network error"})`);
//     } finally {
//       setDeleting(false);
//       setToDelete(null);
//     }
//   };

//   const total = (field) =>
//     activities.reduce((sum, a) => sum + (a[field] ?? 0), 0);
//   const stats = [
//     ["Workouts", activities.length],
//     ["Total minutes", total("duration")],
//     ["Calories burned", total("caloriesBurned")],
//   ];
//   const visible = activities.filter(
//     (a) => filter === "ALL" || a.type === filter,
//   );

//   return (
//     <>
//       <Stack
//         direction="row"
//         sx={{
//           justifyContent: "space-between",
//           alignItems: "center",
//           mb: 3,
//           gap: 2,
//         }}
//       >
//         <Box>
//           <Typography variant="h4">Dashboard</Typography>
//           <Typography color="text.secondary">
//             Your training at a glance
//           </Typography>
//         </Box>
//         <Button
//           variant="contained"
//           size="large"
//           startIcon={<AddIcon />}
//           onClick={() => setFormOpen(true)}
//         >
//           Add activity
//         </Button>
//       </Stack>

//       <Grid container spacing={2} sx={{ mb: 3 }}>
//         {stats.map(([label, value]) => (
//           <Grid size={{ xs: 12, sm: 4 }} key={label}>
//             <Card>
//               <CardContent>
//                 <Typography color="text.secondary">{label}</Typography>
//                 <Typography variant="h4">{value}</Typography>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>

//       <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, mb: 3 }}>
//         {[["ALL", { label: "All" }], ...Object.entries(ACTIVITY_TYPES)].map(
//           ([key, { label }]) => (
//             <Chip
//               key={key}
//               label={label}
//               color={filter === key ? "primary" : "default"}
//               onClick={() => setFilter(key)}
//             />
//           ),
//         )}
//       </Stack>

//       {error && (
//         <Alert severity="error" sx={{ mb: 2 }}>
//           {error}
//         </Alert>
//       )}
//       {loading ? (
//         <Box sx={{ textAlign: "center", py: 6 }}>
//           <CircularProgress />
//         </Box>
//       ) : visible.length === 0 ? (
//         !error && (
//           <Alert severity="info">
//             No activities yet. Add your first workout.
//           </Alert>
//         )
//       ) : (
//         <ActivityList activities={visible} onDelete={setToDelete} />
//       )}

//       {formOpen && (
//         <ActivityForm
//           open
//           onClose={() => setFormOpen(false)}
//           onActivityAdded={handleAdded}
//         />
//       )}
//       <ConfirmDelete
//         open={Boolean(toDelete)}
//         busy={deleting}
//         onCancel={() => setToDelete(null)}
//         onConfirm={handleDelete}
//       />
//       <Snackbar
//         open={Boolean(message)}
//         autoHideDuration={3000}
//         onClose={() => setMessage("")}
//         message={message}
//       />
//     </>
//   );
// };

import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Grid,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { deleteActivity, getActivities } from "../services/api";
import { ACTIVITY_TYPES } from "../activityTypes";
import { ActivityForm } from "../components/ActivityForm";
import { ActivityList } from "../components/ActivityList";
import { ConfirmDelete } from "../components/ConfirmDelete";
import { EmptyState } from "../components/EmptyState";

export const DashboardPage = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [formType, setFormType] = useState(null); // null = form closed
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await getActivities();
        setActivities(response.data);
        setError("");
      } catch (err) {
        console.error("Error fetching activities:", err);
        setError("Could not load your activities.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [reload]);

  const handleAdded = useCallback(() => {
    setMessage("Activity added");
    setReload((n) => n + 1);
  }, []);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteActivity(toDelete.id);
      setActivities((list) => list.filter((a) => a.id !== toDelete.id));
      setMessage("Activity deleted");
    } catch (err) {
      console.error("Error deleting activity:", err);
      setMessage(`Delete failed (${err.response?.status ?? "network error"})`);
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  const total = (field) =>
    activities.reduce((sum, a) => sum + (a[field] ?? 0), 0);
  const stats = [
    ["Workouts", activities.length],
    ["Total minutes", total("duration")],
    ["Calories burned", total("caloriesBurned")],
  ];
  const visible = activities.filter(
    (a) => filter === "ALL" || a.type === filter,
  );

  return (
    <>
      <Stack
        direction="row"
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4">Dashboard</Typography>
          <Typography color="text.secondary">
            Your training at a glance
          </Typography>
        </Box>
        <Button
          variant="contained"
          size="large"
          startIcon={<AddIcon />}
          onClick={() => setFormType("RUNNING")}
        >
          Add activity
        </Button>
      </Stack>

      {activities.length > 0 && (
        <>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {stats.map(([label, value]) => (
              <Grid size={{ xs: 12, sm: 4 }} key={label}>
                <Card>
                  <CardContent>
                    <Typography color="text.secondary">{label}</Typography>
                    <Typography variant="h4">{value}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, mb: 3 }}>
            {[["ALL", { label: "All" }], ...Object.entries(ACTIVITY_TYPES)].map(
              ([key, { label }]) => (
                <Chip
                  key={key}
                  label={label}
                  color={filter === key ? "primary" : "default"}
                  onClick={() => setFilter(key)}
                />
              ),
            )}
          </Stack>
        </>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      {loading ? (
        <Box sx={{ textAlign: "center", py: 6 }}>
          <CircularProgress />
        </Box>
      ) : visible.length === 0 ? (
        !error &&
        (activities.length === 0 ? (
          <EmptyState onStart={setFormType} />
        ) : (
          <Alert severity="info">No activities of this type yet.</Alert>
        ))
      ) : (
        <ActivityList activities={visible} onDelete={setToDelete} />
      )}

      {formType && (
        <ActivityForm
          open
          initialType={formType}
          onClose={() => setFormType(null)}
          onActivityAdded={handleAdded}
        />
      )}
      <ConfirmDelete
        open={Boolean(toDelete)}
        busy={deleting}
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
      />
      <Snackbar
        open={Boolean(message)}
        autoHideDuration={3000}
        onClose={() => setMessage("")}
        message={message}
      />
    </>
  );
};
