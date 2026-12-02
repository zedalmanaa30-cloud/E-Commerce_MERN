import { Box, Container, Typography } from "@mui/material";

const Footer = () => (
  <Box component="footer" sx={{ bgcolor: "#000", color: "#fff", mt: 8, pt: 6, pb: 3 }}>
    <Container
      maxWidth="xl"
      sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 4 }}
    >
      <Box sx={{ maxWidth: 380 }}>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>
          fashion hub
        </Typography>
        <Typography sx={{ color: "#aaa", mt: 1, lineHeight: 1.9 }}>
          ملابس عصرية بقصّات مريحة وخامات تدوم. اختر لونك وقياسك واطلب بخطوات بسيطة.
        </Typography>
      </Box>
      <Box>
        <Typography sx={{ fontWeight: 700, mb: 1 }}>طرق الاستلام</Typography>
        <Typography sx={{ color: "#aaa" }}>توصيل داخل المدينة</Typography>
        <Typography sx={{ color: "#aaa" }}>شحن إلى المحافظات</Typography>
      </Box>
    </Container>
    <Typography sx={{ textAlign: "center", color: "#777", mt: 5, fontSize: 13 }}>
      © {new Date().getFullYear()} fashion hub. جميع الحقوق محفوظة
    </Typography>
  </Box>
);

export default Footer;
