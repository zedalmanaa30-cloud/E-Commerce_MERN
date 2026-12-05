import { Box, Container, Typography } from "@mui/material";
import { brand } from "../theme/brand";
import { useCart } from "../context/Cart/CartContext";
import Button from "@mui/material/Button";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import FormHelperText from "@mui/material/FormHelperText";
import { useState } from "react";
import { deliveryAreas } from "../components/deliveryAreas";
import { MenuItem, TextField } from "@mui/material";
import { shippingAreas } from "../components/shippingAreas";
import { BASE_URL } from "../constants/baseUrl";
import { useAuth } from "../context/Auth/AuthContext";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const card = {
  bgcolor: "#fff",
  border: `1px solid ${brand.border}`,
  borderRadius: 3,
  p: { xs: 2, sm: 2.5 },
};
const radioColor = { "&.Mui-checked": { color: brand.ink } };

const CheckoutPage = () => {
  const { token } = useAuth();
  const { cartItems, totalAmount, clearCart } = useCart();
  const [orderType, setOrderType] = useState<"delivery" | "shipping" | "">("");
  const [areaId, setAreaId] = useState("");
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();

  const areas = orderType === "shipping" ? shippingAreas : deliveryAreas;
  const selectedArea = areas.find((a) => a.id === areaId);
  const deliveryFee = orderType === "delivery" ? (selectedArea?.fee ?? 0) : 0;
  const shippingFee = orderType === "shipping" ? (selectedArea?.fee ?? 0) : 0;
  const finalTotal = totalAmount + deliveryFee + shippingFee;

  const fullNameError = fullName.trim().length < 5 ? "الاسم يجب ألا يقل عن 5 محارف" : "";
  const phoneError = !/^\d{10}$/.test(phoneNumber) ? "رقم الهاتف يجب أن يتكون من 10 أرقام" : "";
  const orderTypeError = !orderType ? "اختر كيفية استلام الطلب" : "";
  const areaError = orderType && !selectedArea ? "اختر المنطقة" : "";

  const handleConfirmOrder = async () => {
    setSubmitted(true);
    setServerError("");
    if (!cartItems.length) {
      setServerError("العربة فارغة");
      return;
    }
    if (fullNameError || phoneError || orderTypeError || areaError || !selectedArea) return;
    const response = await fetch(`${BASE_URL}/cart/checkout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        fullName: fullName.trim(),
        phoneNumber,
        address: selectedArea.name,
        orderType: orderType === "delivery" ? "توصيل" : "شحن",
        deleveryFee: deliveryFee,
        shippingFee,
      }),
    });
    if (!response.ok) {
      const message = await response.text();
      setServerError(message || "تعذر إتمام الطلب، حاول مرة أخرى");
      return;
    }
    await clearCart();
    navigate("/order-success");
  };
  const renderCartItems = () => (
    <Box sx={{ ...card, display: "flex", flexDirection: "column", gap: 2, mb: 2 }}>
      <Typography sx={{ fontWeight: 700 }}>ملخص المنتجات</Typography>
      {cartItems.map((item) => (
        <Box
          key={`${item.productId}-${item.color}-${item.size}`}
          sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 2, width: "100%" }}
        >
          <Box
            component="img"
            src={item.image}
            sx={{ width: 70, height: 90, objectFit: "cover", borderRadius: 2 }}
          />
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
            }}
          >
            <Box>
              <Typography sx={{ fontWeight: 600 }}>{item.title}</Typography>
              <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
                {item.colorLabel} | {item.size}
              </Typography>
            </Box>
            <Typography sx={{ color: "text.secondary", whiteSpace: "nowrap", fontSize: { xs: 13, sm: 16 } }}>
              {item.quantity}x{item.unitPrice} ل.س.ج
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );

  return (
    <Box sx={{ bgcolor: brand.pageBg }}>
      <Container fixed sx={{ pt: { xs: 3, md: 5 } }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 3, fontSize: { xs: 24, md: 34 } }}>
          إتمام عملية الشراء
        </Typography>

        <Box sx={{ ...card, mb: 2 }}>
          <Typography sx={{ fontWeight: 700, mb: 2 }}>بيانات المستلم</Typography>
          <TextField
            fullWidth
            label="الاسم الثلاثي"
            variant="outlined"
            name="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            error={submitted && !!fullNameError}
            helperText={submitted ? fullNameError : ""}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="رقم الهاتف"
            variant="outlined"
            name="phoneNumber"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
            error={submitted && !!phoneError}
            helperText={submitted ? phoneError : ""}
            slotProps={{ htmlInput: { inputMode: "numeric", maxLength: 10 } }}
          />
        </Box>

        {renderCartItems()}

        <Box sx={{ ...card }}>
          <FormControl component="fieldset" error={submitted && !!orderTypeError}>
            <FormLabel component="legend" sx={{ color: brand.ink, fontWeight: 700 }}>
              اختيار كيفية استلام الطلب
            </FormLabel>
            <RadioGroup
              row
              name="orderType"
              value={orderType}
              onChange={(e) => {
                setOrderType(e.target.value as "delivery" | "shipping");
                setAreaId("");
              }}
            >
              <FormControlLabel
                value="delivery"
                control={<Radio sx={radioColor} />}
                label="توصيل"
              />
              <FormControlLabel
                value="shipping"
                control={<Radio sx={radioColor} />}
                label="شحن"
              />
            </RadioGroup>
            {submitted && orderTypeError && <FormHelperText>{orderTypeError}</FormHelperText>}
          </FormControl>
          {orderType === "delivery" && (
            <TextField
              select
              fullWidth
              label="منطقة التوصيل"
              value={areaId}
              onChange={(e) => setAreaId(e.target.value)}
              error={submitted && !!areaError}
              helperText={submitted ? areaError : ""}
              sx={{ mt: 2 }}
            >
              {deliveryAreas.map((a) => (
                <MenuItem key={a.id} value={a.id}>
                  {a.name} - {a.fee} ل.س.ج
                </MenuItem>
              ))}
            </TextField>
          )}
          {orderType === "delivery" && selectedArea && (
            <Typography sx={{ mt: 1 }}>رسوم التوصيل: {deliveryFee} ل.س.ج</Typography>
          )}
          {orderType === "shipping" && (
            <TextField
              select
              fullWidth
              label="منطقة الشحن"
              value={areaId}
              onChange={(e) => setAreaId(e.target.value)}
              error={submitted && !!areaError}
              helperText={submitted ? areaError : ""}
              sx={{ mt: 2 }}
            >
              {shippingAreas.map((a) => (
                <MenuItem key={a.id} value={a.id}>
                  {a.name} - {a.fee} ل.س.ج
                </MenuItem>
              ))}
            </TextField>
          )}
          {orderType === "shipping" && selectedArea && (
            <Typography sx={{ mt: 1 }}>رسوم الشحن: {shippingFee} ل.س.ج</Typography>
          )}
        </Box>

        <Box sx={{ ...card, mt: 2, display: "flex", flexDirection: "column", gap: 1 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography>قيمة المنتجات</Typography>
            <Typography>{totalAmount}</Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="h5" sx={{ fontWeight: 800, fontSize: { xs: 19, sm: 24 } }}>
              المجموع النهائي
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 800, fontSize: { xs: 19, sm: 24 } }}>
              {finalTotal}
            </Typography>
          </Box>
        </Box>

        {serverError && (
          <Typography color="error" sx={{ mt: 2 }}>
            {serverError}
          </Typography>
        )}

        <Button
          variant="contained"
          size="large"
          fullWidth={true}
          onClick={handleConfirmOrder}
          sx={{ mt: 2, bgcolor: brand.ink, borderRadius: 10, py: 1.5, "&:hover": { bgcolor: brand.inkHover } }}
        >
          تأكيد الطلب
        </Button>
      </Container>
      <Footer />
    </Box>
  );
};
export default CheckoutPage;
