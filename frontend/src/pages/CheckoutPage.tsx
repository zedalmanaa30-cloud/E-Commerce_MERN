import { Box, Container, Typography } from "@mui/material";
import { useCart } from "../context/Cart/CartContext";
import Button from "@mui/material/Button";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import { useRef, useState } from "react";
import { deliveryAreas } from "../components/deliveryAreas";
import { MenuItem, TextField } from "@mui/material";
import { shippingAreas } from "../components/shippingAreas";
import { BASE_URL } from "../constants/baseUrl";
import { useAuth } from "../context/Auth/AuthContext";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const card = {
  bgcolor: "#fff",
  border: "1px solid #ececec",
  borderRadius: 3,
  p: 2.5,
};
const radioColor = { "&.Mui-checked": { color: "#000" } };

const CheckoutPage = () => {
  const { token } = useAuth();
  const { cartItems, totalAmount } = useCart();
  const [orderType, setOrderType] = useState<"delivery" | "shipping" | "">("");
  const [areaId, setAreaId] = useState("");

  const fullNameRef = useRef<HTMLInputElement>(null);
  const phoneNumberRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const selectedArea = deliveryAreas.find((a) => a.id === areaId);
  const deliveryFee = orderType === "delivery" ? (selectedArea?.fee ?? 0) : 0;
  const shippingFee = orderType === "shipping" ? (selectedArea?.fee ?? 0) : 0;
  const finalTotal = totalAmount + deliveryFee + shippingFee;
  const handleConfirmOrder = async () => {
    const address = phoneNumberRef?.current?.value;
    if (!address) return;
    const response = await fetch(`${BASE_URL}/cart/checkout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        address,
      }),
    });
    if (!response.ok) {
      return;
    }
    navigate("/order-success");
  };
  const renderCartItems = () => (
    <Box sx={{ ...card, display: "flex", flexDirection: "column", gap: 2, mb: 2 }}>
      <Typography sx={{ fontWeight: 700 }}>ملخص المنتجات</Typography>
      {cartItems.map((item) => (
        <Box
          key={item.productId}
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
            <Typography sx={{ fontWeight: 600 }}>{item.title}</Typography>
            <Typography sx={{ color: "text.secondary" }}>
              {item.quantity}x{item.unitPrice} ل.س.ج
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );

  return (
    <Box sx={{ bgcolor: "#f6f5f3" }}>
      <Container fixed sx={{ pt: 5 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>
          إتمام عملية الشراء
        </Typography>

        <Box sx={{ ...card, mb: 2 }}>
          <Typography sx={{ fontWeight: 700, mb: 2 }}>بيانات المستلم</Typography>
          <TextField
            inputRef={fullNameRef}
            fullWidth
            label="الاسم الثلاثي"
            variant="outlined"
            name="fullName"
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            inputRef={phoneNumberRef}
            label="رقم الهاتف"
            variant="outlined"
            name="phoneNumber"
          />
        </Box>

        {renderCartItems()}

        <Box sx={{ ...card }}>
          <FormControl component="fieldset">
            <FormLabel component="legend" sx={{ color: "#000", fontWeight: 700 }}>
              اختيار كيفية استلام الطلب
            </FormLabel>
            <RadioGroup
              row
              name="orderType"
              value={orderType}
              onChange={(e) => setOrderType(e.target.value as "delivery" | "shipping")}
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
          </FormControl>
          {orderType === "delivery" && (
            <TextField
              select
              fullWidth
              label="منطقة التوصيل"
              value={areaId}
              onChange={(e) => setAreaId(e.target.value)}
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
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              المجموع النهائي
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              {finalTotal}
            </Typography>
          </Box>
        </Box>

        <Button
          variant="contained"
          size="large"
          fullWidth={true}
          onClick={handleConfirmOrder}
          sx={{ mt: 2, bgcolor: "#000", borderRadius: 10, py: 1.5, "&:hover": { bgcolor: "#333" } }}
        >
          تأكيد الطلب
        </Button>
      </Container>
      <Footer />
    </Box>
  );
};
export default CheckoutPage;
