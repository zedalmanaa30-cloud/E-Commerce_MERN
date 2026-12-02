import { useState } from "react";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import CloseIcon from "@mui/icons-material/Close";
import { useCart } from "../context/Cart/CartContext";

interface props {
  _id: string;
  title: string;
  price: string;
  image: string;
}

const colors = [
  { name: "اسود", hex: "#111111" },
  { name: "ابيض", hex: "#ffffff" },
  { name: "بيج", hex: "#d8c3a5" },
];
const sizes = ["S", "M", "L", "XL"];

export default function ProductCard({ _id, image, title, price }: props) {
  const { addItemToCart } = useCart();
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");

  const handleAdd = () => {
    addItemToCart(_id);
    setOpen(false);
  };

  return (
    <>
      <Card elevation={0} sx={{ width: "100%", bgcolor: "transparent", borderRadius: 3 }}>
        <Box
          onClick={() => setOpen(true)}
          sx={{ cursor: "pointer", overflow: "hidden", borderRadius: 3, bgcolor: "#eee" }}
        >
          <CardMedia
            component="img"
            alt={title}
            image={image}
            sx={{
              aspectRatio: "3 / 4",
              objectFit: "cover",
              transition: "transform .4s",
              "&:hover": { transform: "scale(1.04)" },
            }}
          />
        </Box>
        <CardContent sx={{ px: 0.5, pb: 0 }}>
          <Typography sx={{ fontWeight: 700 }}>{title}</Typography>
          <Typography sx={{ color: "text.secondary", mt: 0.5 }}>{price} ل.س.ج</Typography>
          <Button
            variant="contained"
            fullWidth
            onClick={() => setOpen(true)}
            sx={{
              mt: 1.5,
              bgcolor: "#000",
              color: "#fff",
              borderRadius: 10,
              py: 1,
              "&:hover": { bgcolor: "#333" },
            }}
          >
            اضافة الى العربة
          </Button>
        </CardContent>
      </Card>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="md"
        slotProps={{ paper: { sx: { borderRadius: 4, overflow: "hidden" } } }}
      >
        <IconButton
          onClick={() => setOpen(false)}
          aria-label="إغلاق"
          sx={{ position: "absolute", top: 8, left: 8, bgcolor: "#fff", zIndex: 1 }}
        >
          <CloseIcon />
        </IconButton>
        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" } }}>
          <Box
            component="img"
            src={image}
            alt={title}
            sx={{
              width: { xs: "100%", md: "50%" },
              maxHeight: { xs: 360, md: "none" },
              objectFit: "cover",
            }}
          />
          <Box sx={{ p: { xs: 3, md: 5 }, flex: 1, display: "flex", flexDirection: "column", gap: 2.5 }}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>
                {title}
              </Typography>
              <Typography variant="h6" sx={{ mt: 0.5 }}>
                {price} ل.س.ج
              </Typography>
            </Box>
            <Typography sx={{ color: "text.secondary", lineHeight: 1.9 }}>
              قطعة مريحة للاستخدام اليومي بخامة ناعمة وقصّة متوازنة، تناسب الخروج
              والعمل على حد سواء.
            </Typography>

            <Box>
              <Typography sx={{ fontWeight: 700, mb: 1 }}>اللون {color && `: ${color}`}</Typography>
              <Box sx={{ display: "flex", gap: 1.5 }}>
                {colors.map((c) => (
                  <Box
                    key={c.name}
                    role="button"
                    aria-label={c.name}
                    onClick={() => setColor(c.name)}
                    sx={{
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      bgcolor: c.hex,
                      cursor: "pointer",
                      border: "1px solid #ccc",
                      outline: color === c.name ? "2px solid #000" : "none",
                      outlineOffset: 3,
                    }}
                  />
                ))}
              </Box>
            </Box>

            <Box>
              <Typography sx={{ fontWeight: 700, mb: 1 }}>القياس</Typography>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                {sizes.map((s) => (
                  <Button
                    key={s}
                    onClick={() => setSize(s)}
                    variant={size === s ? "contained" : "outlined"}
                    sx={{
                      minWidth: 56,
                      borderRadius: 2,
                      color: size === s ? "#fff" : "#000",
                      bgcolor: size === s ? "#000" : "transparent",
                      borderColor: "#000",
                      "&:hover": { bgcolor: size === s ? "#000" : "#f0f0f0", borderColor: "#000" },
                    }}
                  >
                    {s}
                  </Button>
                ))}
              </Box>
            </Box>

            <Button
              variant="contained"
              size="large"
              disabled={!color || !size}
              onClick={handleAdd}
              sx={{
                mt: "auto",
                bgcolor: "#000",
                borderRadius: 10,
                py: 1.5,
                "&:hover": { bgcolor: "#333" },
              }}
            >
              {color && size ? "اضافة الى العربة" : "اختر اللون والقياس"}
            </Button>
          </Box>
        </Box>
      </Dialog>
    </>
  );
}
