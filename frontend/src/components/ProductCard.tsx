import { useState } from "react";
import { brand } from "../theme/brand";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import useMediaQuery from "@mui/material/useMediaQuery";
import CloseIcon from "@mui/icons-material/Close";
import { useCart } from "../context/Cart/CartContext";
import type { Product } from "../types/product";

export default function ProductCard({
  _id,
  title,
  price,
  description,
  images,
  colors,
  sizes,
}: Product) {
  const { addItemToCart } = useCart();
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  // compact: تخطيط عمودي مع شريط سفلي ثابت للزر، phone: المودال بملء الشاشة
  const compact = useMediaQuery("(max-width:899.95px)");
  const phone = useMediaQuery("(max-width:599.95px)");

  const cardImage = images?.[colors?.[0]?.key] ?? Object.values(images ?? {})[0];
  const modalImage = images?.[color] ?? cardImage;
  const selectedColor = colors?.find((c) => c.key === color);

  const handleAdd = () => {
    addItemToCart(_id, color, size);
    setOpen(false);
  };

  const addButton = (
    <Button
      variant="contained"
      size="large"
      fullWidth
      disabled={!color || !size}
      onClick={handleAdd}
      sx={{
        mt: { md: "auto" },
        bgcolor: brand.ink,
        borderRadius: 10,
        py: 1.5,
        "&:hover": { bgcolor: brand.inkHover },
      }}
    >
      {color && size ? "اضافة الى العربة" : "اختر اللون والقياس"}
    </Button>
  );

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
            image={cardImage}
            sx={{
              aspectRatio: "3 / 4",
              objectFit: "cover",
              transition: "transform .4s",
              "&:hover": { transform: "scale(1.04)" },
            }}
          />
        </Box>
        <CardContent sx={{ px: 0.5, pb: 0 }}>
          <Typography sx={{ fontWeight: 700, fontSize: { xs: 15, sm: 16 } }}>{title}</Typography>
          <Typography sx={{ color: "text.secondary", mt: 0.5, fontSize: { xs: 14, sm: 16 } }}>
            {price} ل.س.ج
          </Typography>
          <Button
            variant="contained"
            fullWidth
            onClick={() => setOpen(true)}
            sx={{
              mt: 1.5,
              bgcolor: brand.ink,
              color: "#fff",
              borderRadius: 10,
              py: 1,
              fontSize: { xs: 13, sm: 14 },
              "&:hover": { bgcolor: brand.inkHover },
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
        fullScreen={phone}
        slotProps={{
          paper: {
            sx: {
              borderRadius: phone ? 0 : 4,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            },
          },
        }}
      >
        <IconButton
          onClick={() => setOpen(false)}
          aria-label="إغلاق"
          sx={{
            position: "absolute",
            top: 8,
            left: 8,
            bgcolor: "#fff",
            zIndex: 2,
            boxShadow: 1,
            "&:hover": { bgcolor: "#f0f0f0" },
          }}
        >
          <CloseIcon />
        </IconButton>

        {/* منطقة التمرير: الصورة والتفاصيل */}
        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            overflowY: "auto",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          <Box
            component="img"
            src={modalImage}
            alt={title}
            sx={{
              width: { xs: "100%", md: "50%" },
              aspectRatio: { xs: "4 / 5", md: "auto" },
              maxHeight: { xs: "46vh", md: "none" },
              objectFit: "cover",
              bgcolor: "#eee",
              flexShrink: 0,
            }}
          />
          <Box
            sx={{
              p: { xs: 2.5, md: 5 },
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
            }}
          >
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800, fontSize: { xs: 22, md: 24 } }}>
                {title}
              </Typography>
              <Typography variant="h6" sx={{ mt: 0.5, fontSize: { xs: 17, md: 20 } }}>
                {price} ل.س.ج
              </Typography>
            </Box>
            <Typography sx={{ color: "text.secondary", lineHeight: 1.9 }}>
              {description}
            </Typography>

            <Box>
              <Typography sx={{ fontWeight: 700, mb: 1 }}>
                اللون {selectedColor && `: ${selectedColor.label}`}
              </Typography>
              <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
                {colors?.map((c) => (
                  <Box
                    key={c.key}
                    role="button"
                    aria-label={c.label}
                    onClick={() => setColor(c.key)}
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      bgcolor: c.hex,
                      cursor: "pointer",
                      border: "1px solid #ccc",
                      outline: color === c.key ? `2px solid ${brand.ink}` : "none",
                      outlineOffset: 3,
                    }}
                  />
                ))}
              </Box>
            </Box>

            <Box>
              <Typography sx={{ fontWeight: 700, mb: 1 }}>القياس</Typography>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                {sizes?.map((s) => (
                  <Button
                    key={s}
                    onClick={() => setSize(s)}
                    variant={size === s ? "contained" : "outlined"}
                    sx={{
                      minWidth: 56,
                      minHeight: 44,
                      borderRadius: 2,
                      color: size === s ? "#fff" : brand.ink,
                      bgcolor: size === s ? brand.ink : "transparent",
                      borderColor: brand.ink,
                      "&:hover": {
                        bgcolor: size === s ? brand.ink : "#f0f0f0",
                        borderColor: brand.ink,
                      },
                    }}
                  >
                    {s}
                  </Button>
                ))}
              </Box>
            </Box>

            {/* على الشاشات الكبيرة يبقى الزر داخل عمود التفاصيل */}
            {!compact && addButton}
          </Box>
        </Box>

        {/* على الجوال والتابلت: شريط سفلي ثابت لا يختفي مع التمرير */}
        {compact && (
          <Box
            sx={{
              flexShrink: 0,
              p: 2,
              pb: "calc(16px + env(safe-area-inset-bottom))",
              borderTop: `1px solid ${brand.border}`,
              bgcolor: "#fff",
            }}
          >
            {addButton}
          </Box>
        )}
      </Dialog>
    </>
  );
}