import { CheckCircleOutlineOutlined } from "@mui/icons-material";
import { Button, Dialog, DialogContent, Typography } from "@mui/material";


const OrderSuccessPage = () => {
  return (
    <Dialog
  open={true}
  slotProps={{
    paper: { sx: { borderRadius: 4, p: 2, maxWidth: 420 } },
  }}
>
      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 2,
        }}
      >
        <CheckCircleOutlineOutlined sx={{ fontSize: 90, color: "success.main" }} />

        <Typography variant="h6">
          تم استلام طلبك، سيتم التدقيق عليه وإخبارك في أسرع وقت
        </Typography>

        <Button
          variant="contained"
          fullWidth
          onClick={() => (window.location.href = "/")}
        >
          تم
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default OrderSuccessPage;