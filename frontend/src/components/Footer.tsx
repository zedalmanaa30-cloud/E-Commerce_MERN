import { Box, Container, Typography } from "@mui/material";
import { brand } from "../theme/brand";
import logo from "../assets/logo.png";

const Footer = () => (
  <Box
    component="footer"
    sx={{ background: brand.footerGradient, color: "#fff", mt: 8, pt: 6, pb: 3 }}
  >
    <Container
      maxWidth="xl"
      sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 4 }}
    >
      <Box sx={{ maxWidth: 380 }}>
        <Box
          component="img"
          src={logo}
          alt="Verona Fashion"
          sx={{ height: 64, display: "block" }}
        />
        <Typography sx={{ color: brand.onDarkMuted, mt: 1.5, lineHeight: 1.9 }}>
          ملابس عصرية بقصّات مريحة وخامات تدوم. اختر لونك وقياسك واطلب بخطوات بسيطة.
        </Typography>
      </Box>
      <Box>
        <Typography sx={{ fontWeight: 700, mb: 1 }}>طرق الاستلام</Typography>
        <Typography sx={{ color: brand.onDarkMuted }}>توصيل داخل المدينة</Typography>
        <Typography sx={{ color: brand.onDarkMuted }}>شحن إلى المحافظات</Typography>
      </Box>
    </Container>
    <Typography sx={{ textAlign: "center", color: brand.onDarkFaint, mt: 5, fontSize: 13 }}>
      © {new Date().getFullYear()} Verona Fashion. جميع الحقوق محفوظة
    </Typography>
  </Box>
);

export default Footer;