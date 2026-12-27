import {
  Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle,
} from "@mui/material";

export const ConfirmDelete = ({ open, busy, onCancel, onConfirm }) => (
  <Dialog open={open} onClose={busy ? undefined : onCancel}>
    <DialogTitle>Delete activity?</DialogTitle>
    <DialogContent>
      <DialogContentText>This cannot be undone.</DialogContentText>
    </DialogContent>
    <DialogActions sx={{ px: 3, pb: 2 }}>
      <Button onClick={onCancel} disabled={busy}>Cancel</Button>
      <Button color="error" variant="contained" onClick={onConfirm} disabled={busy}>
        {busy ? "Deleting..." : "Delete"}
      </Button>
    </DialogActions>
  </Dialog>
);
