import { useState } from "react";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import { useAuth } from "../context/Auth/AuthContext";
import { BASE_URL } from "../constants/baseUrl";
import FriendlyToast from "./FriendlyToast";
import {
  FRIENDLY_SERVER_MESSAGE,
  FRIENDLY_VALIDATION_MESSAGE,
  hasErrors,
  validateProductDescription,
  validateProductPrice,
  validateProductTitle,
} from "../utils/validators";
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
  onUpdated,
}: Product & { onUpdated?: () => void }) {
  const { addItemToCart } = useCart();
  const { isAdmin, token } = useAuth();

  // ---- تعديل المنتج (للأدمن) ----
  const [editOpen, setEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: "", price: "", description: "" });
  const [errors, setErrors] = useState({ title: "", price: "", description: "" });
  const [toast, setToast] = useState<{
    open: boolean;
    message: string;
    severity: "warning" | "success";
  }>({ open: false, message: "", severity: "warning" });
  const showToast = (message: string, severity: "warning" | "success" = "warning") =>
    setToast({ open: true, message, severity });

  const openEdit = () => {
    setForm({ title, price: String(price), description });
    setErrors({ title: "", price: "", description: "" });
    setEditOpen(true);
  };

  const handleSave = async () => {
    const newErrors = {
      title: validateProductTitle(form.title),
      price: validateProductPrice(form.price),
      description: validateProductDescription(form.description),
    };
    setErrors(newErrors);
    if (hasErrors(newErrors)) {
      showToast(FRIENDLY_VALIDATION_MESSAGE);
      return;
    }

    setSaving(true);
    try {
      const response = await fetch(`${BASE_URL}/product/${_id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: form.title.trim(),
          price: Number(form.price),
          description: form.description.trim(),
        }),
      });
      if (!response.ok) {
        const serverMessage = await response.text().catch(() => "");
        const isArabic = /[\u0600-\u06FF]/.test(serverMessage);
        showToast(isArabic ? `عذرًا 😊 ${serverMessage}` : FRIENDLY_SERVER_MESSAGE);
        return;
      }
      setEditOpen(false);
      showToast("تم حفظ التعديلات بنجاح ✅", "success");
      onUpdated?.(); // تحديث قائمة المنتجات في الصفحة الرئيسية
    } catch {
      showToast(FRIENDLY_SERVER_MESSAGE);
    } finally {
      setSaving(false);
    }
  };
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");

  const cardImage = images?.[colors?.[0]?.key] ?? Object.values(images ?? {})[0];
  const modalImage = images?.[color] ?? cardImage;
  const selectedColor = colors?.find((c) => c.key === color);

  const handleAdd = () => {
    addItemToCart(_id, color, size);
    setOpen(false);
  };

  return (
    <>
      <Card elevation={0} sx={{ width: "100%", bgcolor: "transparent", borderRadius: 3 }}>
        <Box
          onClick={() => setOpen(true)}
          sx={{ cursor: "pointer", overflow: "hidden", borderRadius: 3, bgcolor: "#ffe6f3" }}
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
          <Typography sx={{ fontWeight: 700 }}>{title}</Typography>
          <Typography sx={{ color: "text.secondary", mt: 0.5 }}>{price} ل.س.ج</Typography>
          <Button
            variant="contained"
            fullWidth
            onClick={() => setOpen(true)}
            sx={{
              mt: 1.5,
              bgcolor: "#ff69b4",
              color: "#fff",
              borderRadius: 10,
              py: 1,
              "&:hover": { bgcolor: "#e0509c" },
            }}
          >
            اضافة الى العربة
          </Button>
          {isAdmin && (
            <Button
              variant="outlined"
              fullWidth
              onClick={openEdit}
              sx={{
                mt: 1,
                color: "#ff69b4",
                borderColor: "#ff69b4",
                borderRadius: 10,
                py: 1,
                "&:hover": { borderColor: "#ff69b4", bgcolor: "#ffe6f3" },
              }}
            >
              تعديل المنتج
            </Button>
          )}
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
            src={modalImage}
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
              {description}
            </Typography>

            <Box>
              <Typography sx={{ fontWeight: 700, mb: 1 }}>
                اللون {selectedColor && `: ${selectedColor.label}`}
              </Typography>
              <Box sx={{ display: "flex", gap: 1.5 }}>
                {colors?.map((c) => (
                  <Box
                    key={c.key}
                    role="button"
                    aria-label={c.label}
                    onClick={() => setColor(c.key)}
                    sx={{
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      bgcolor: c.hex,
                      cursor: "pointer",
                      border: "1px solid #ccc",
                      outline: color === c.key ? "2px solid #ff69b4" : "none",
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
                      borderRadius: 2,
                      color: size === s ? "#fff" : "#ff69b4",
                      bgcolor: size === s ? "#ff69b4" : "transparent",
                      borderColor: "#ff69b4",
                      "&:hover": { bgcolor: size === s ? "#ff69b4" : "#ffe6f3", borderColor: "#ff69b4" },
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
                bgcolor: "#ff69b4",
                borderRadius: 10,
                py: 1.5,
                "&:hover": { bgcolor: "#e0509c" },
              }}
            >
              {color && size ? "اضافة الى العربة" : "اختر اللون والقياس"}
            </Button>
          </Box>
        </Box>
      </Dialog>

      {isAdmin && (
        <Dialog
          open={editOpen}
          onClose={() => !saving && setEditOpen(false)}
          fullWidth
          maxWidth="sm"
          slotProps={{ paper: { sx: { borderRadius: 4 } } }}
        >
          <DialogTitle sx={{ fontWeight: 800 }}>تعديل المنتج</DialogTitle>
          <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: "8px !important" }}>
            <TextField
              label="اسم المنتج"
              value={form.title}
              onChange={(e) => {
                setForm((f) => ({ ...f, title: e.target.value }));
                setErrors((p) => ({ ...p, title: validateProductTitle(e.target.value) }));
              }}
              error={!!errors.title}
              helperText={errors.title}
            />
            <TextField
              label="السعر"
              value={form.price}
              onChange={(e) => {
                setForm((f) => ({ ...f, price: e.target.value }));
                setErrors((p) => ({ ...p, price: validateProductPrice(e.target.value) }));
              }}
              error={!!errors.price}
              helperText={errors.price}
              slotProps={{ htmlInput: { inputMode: "decimal" } }}
            />
            <TextField
              label="الوصف"
              value={form.description}
              multiline
              minRows={3}
              onChange={(e) => {
                setForm((f) => ({ ...f, description: e.target.value }));
                setErrors((p) => ({
                  ...p,
                  description: validateProductDescription(e.target.value),
                }));
              }}
              error={!!errors.description}
              helperText={errors.description}
            />
          </DialogContent>
          <DialogActions sx={{ p: 3, pt: 1, gap: 1 }}>
            <Button onClick={() => setEditOpen(false)} disabled={saving} sx={{ color: "#ff69b4" }}>
              إلغاء
            </Button>
            <Button
              variant="contained"
              onClick={handleSave}
              disabled={saving}
              sx={{ bgcolor: "#ff69b4", borderRadius: 10, px: 4, "&:hover": { bgcolor: "#e0509c" } }}
            >
              {saving ? "جار الحفظ..." : "حفظ التعديلات"}
            </Button>
          </DialogActions>
        </Dialog>
      )}

      <FriendlyToast
        open={toast.open}
        message={toast.message}
        severity={toast.severity}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
      />
    </>
  );
}
