import { CheckCircleOutlineOutlined } from "@mui/icons-material";
import { brand } from "../theme/brand";
import { Button, Dialog, DialogContent, Typography } from "@mui/material";

const OrderSuccessPage = () => {
  return (
    <Dialog
      open={true}
      fullWidth
      maxWidth="xs"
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
        <CheckCircleOutlineOutlined sx={{ fontSize: 90, color: brand.ink }} />

        <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.8 }}>
          تم استلام طلبك، سيتم التدقيق عليه وإخبارك في أسرع وقت
        </Typography>

        <Button
          variant="contained"
          fullWidth
          size="large"
          sx={{ bgcolor: brand.ink, borderRadius: 10, "&:hover": { bgcolor: brand.inkHover } }}
          onClick={() => (window.location.href = "/")}
        >
          تم
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default OrderSuccessPage;
