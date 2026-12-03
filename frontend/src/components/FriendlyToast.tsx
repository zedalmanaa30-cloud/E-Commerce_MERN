import { Alert, Snackbar } from "@mui/material";

interface FriendlyToastProps {
  open: boolean;
  message: string;
  onClose: () => void;
  severity?: "warning" | "error" | "success" | "info";
}

const FriendlyToast = ({
  open,
  message,
  onClose,
  severity = "warning",
}: FriendlyToastProps) => (
  <Snackbar
    open={open}
    autoHideDuration={4000}
    onClose={onClose}
    anchorOrigin={{ vertical: "top", horizontal: "center" }}
  >
    <Alert
      onClose={onClose}
      severity={severity}
      variant="filled"
      sx={{ width: "100%", borderRadius: 3, fontWeight: 600 }}
    >
      {message}
    </Alert>
  </Snackbar>
);

export default FriendlyToast;