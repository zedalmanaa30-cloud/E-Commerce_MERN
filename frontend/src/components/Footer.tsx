import { Box, Container, Typography } from "@mui/material";

const Footer = () => (
  <Box component="footer" sx={{ bgcolor: "#ff69b4", color: "#fff", mt: 8, pt: 6, pb: 3, borderTopLeftRadius: { xs: 28, md: 56 }, borderTopRightRadius: { xs: 28, md: 56 } }}>
    <Container
      maxWidth="xl"
      sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 4 }}
    >
      <Box sx={{ maxWidth: 380 }}>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>
          fashion hub
        </Typography>
        <Typography sx={{ color: "rgba(255,255,255,0.85)", mt: 1, lineHeight: 1.9 }}>
          ملابس عصرية بقصّات مريحة وخامات تدوم. اختر لونك وقياسك واطلب بخطوات بسيطة.
        </Typography>
      </Box>
      <Box>
        <Typography sx={{ fontWeight: 700, mb: 1 }}>طرق الاستلام</Typography>
        <Typography sx={{ color: "rgba(255,255,255,0.85)" }}>توصيل داخل المدينة</Typography>
        <Typography sx={{ color: "rgba(255,255,255,0.85)" }}>شحن إلى المحافظات</Typography>
      </Box>
    </Container>
    <Typography sx={{ textAlign: "center", color: "rgba(255,255,255,0.7)", mt: 5, fontSize: 13 }}>
      © {new Date().getFullYear()} fashion hub. جميع الحقوق محفوظة
    </Typography>
  </Box>
);

export default Footer;
