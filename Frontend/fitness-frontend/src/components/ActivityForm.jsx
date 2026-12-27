// import { useState } from "react";
// import {
//   Alert,
//   Button,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   Stack,
//   TextField,
//   ToggleButton,
//   ToggleButtonGroup,
// } from "@mui/material";
// import { addActivity } from "../services/api";
// import { ACTIVITY_TYPES } from "../activityTypes";

// const now = () => {
//   const d = new Date();
//   d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
//   return d.toISOString().slice(0, 16);
// };

// const emptyForm = () => ({
//   type: "RUNNING",
//   duration: "",
//   caloriesBurned: "",
//   distanceKm: "",
//   startTime: now(),
// });

// export const ActivityForm = ({ open, onClose, onActivityAdded }) => {
//   const [form, setForm] = useState(emptyForm);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   const change = (field) => (e) =>
//     setForm((f) => ({ ...f, [field]: e.target.value }));

//   const close = () => {
//     setForm(emptyForm());
//     setError("");
//     onClose();
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSaving(true);
//     setError("");
//     try {
//       await addActivity({
//         type: form.type,
//         duration: Number(form.duration),
//         caloriesBurned: Number(form.caloriesBurned),
//         startTime: form.startTime,
//         additionalMetrics: form.distanceKm
//           ? { distanceKm: Number(form.distanceKm) }
//           : {},
//       });
//       close();
//       onActivityAdded();
//     } catch (err) {
//       console.error("Error submitting activity:", err);
//       setError("Could not save the activity. Please try again.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const number = { htmlInput: { min: 1, step: 1 } };

//   return (
//     <Dialog open={open} onClose={close} fullWidth maxWidth="sm">
//       <form onSubmit={handleSubmit}>
//         <DialogTitle>Add activity</DialogTitle>
//         <DialogContent>
//           <Stack spacing={2.5} sx={{ pt: 1 }}>
//             {error && <Alert severity="error">{error}</Alert>}
//             <ToggleButtonGroup
//               exclusive
//               fullWidth
//               color="primary"
//               value={form.type}
//               onChange={(e, type) => type && setForm((f) => ({ ...f, type }))}
//             >
//               {Object.entries(ACTIVITY_TYPES).map(([key, { label, Icon }]) => (
//                 <ToggleButton key={key} value={key} sx={{ gap: 1 }}>
//                   <Icon fontSize="small" /> {label}
//                 </ToggleButton>
//               ))}
//             </ToggleButtonGroup>
//             <TextField
//               required
//               type="number"
//               label="Duration (minutes)"
//               value={form.duration}
//               onChange={change("duration")}
//               slotProps={number}
//             />
//             <TextField
//               required
//               type="number"
//               label="Calories burned"
//               value={form.caloriesBurned}
//               onChange={change("caloriesBurned")}
//               slotProps={number}
//             />
//             <TextField
//               type="number"
//               label="Distance in km (optional)"
//               value={form.distanceKm}
//               onChange={change("distanceKm")}
//               slotProps={{ htmlInput: { min: 0, step: "any" } }}
//             />
//             <TextField
//               required
//               type="datetime-local"
//               label="Start time"
//               value={form.startTime}
//               onChange={change("startTime")}
//               slotProps={{ inputLabel: { shrink: true } }}
//             />
//           </Stack>
//         </DialogContent>
//         <DialogActions sx={{ px: 3, pb: 2 }}>
//           <Button onClick={close}>Cancel</Button>
//           <Button type="submit" variant="contained" disabled={saving}>
//             {saving ? "Saving..." : "Save activity"}
//           </Button>
//         </DialogActions>
//       </form>
//     </Dialog>
//   );
// };

import { useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import { addActivity } from "../services/api";
import { ACTIVITY_TYPES } from "../activityTypes";

// current local time in the format <input type="datetime-local"> expects
const now = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

const emptyForm = (type = "RUNNING") => ({
  type,
  duration: "",
  caloriesBurned: "",
  distanceKm: "",
  startTime: now(),
});

export const ActivityForm = ({
  open,
  initialType,
  onClose,
  onActivityAdded,
}) => {
  const [form, setForm] = useState(() => emptyForm(initialType));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const change = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const close = () => {
    setForm(emptyForm());
    setError("");
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await addActivity({
        type: form.type,
        duration: Number(form.duration),
        caloriesBurned: Number(form.caloriesBurned),
        startTime: form.startTime,
        additionalMetrics: form.distanceKm
          ? { distanceKm: Number(form.distanceKm) }
          : {},
      });
      close();
      onActivityAdded();
    } catch (err) {
      console.error("Error submitting activity:", err);
      setError("Could not save the activity. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const number = { htmlInput: { min: 1, step: 1 } };

  return (
    <Dialog open={open} onClose={close} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>Add activity</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ pt: 1 }}>
            {error && <Alert severity="error">{error}</Alert>}
            <ToggleButtonGroup
              exclusive
              fullWidth
              color="primary"
              value={form.type}
              onChange={(e, type) => type && setForm((f) => ({ ...f, type }))}
            >
              {Object.entries(ACTIVITY_TYPES).map(([key, { label, Icon }]) => (
                <ToggleButton key={key} value={key} sx={{ gap: 1 }}>
                  <Icon fontSize="small" /> {label}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
            <TextField
              required
              type="number"
              label="Duration (minutes)"
              value={form.duration}
              onChange={change("duration")}
              slotProps={number}
            />
            <TextField
              required
              type="number"
              label="Calories burned"
              value={form.caloriesBurned}
              onChange={change("caloriesBurned")}
              slotProps={number}
            />
            <TextField
              type="number"
              label="Distance in km (optional)"
              value={form.distanceKm}
              onChange={change("distanceKm")}
              slotProps={{ htmlInput: { min: 0, step: "any" } }}
            />
            <TextField
              required
              type="datetime-local"
              label="Start time"
              value={form.startTime}
              onChange={change("startTime")}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={close}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={saving}>
            {saving ? "Saving..." : "Save activity"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
