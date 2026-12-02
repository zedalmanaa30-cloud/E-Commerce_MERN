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
const CheckoutPage = () => {
    const {token} = useAuth();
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
      const handleConfirmOrder =async () =>{
        const address = phoneNumberRef?.current?.value;
        if(!address)  return;
         const response = await fetch(`${BASE_URL}/cart/checkout`, {
        method:"POST",
        headers: {
            "Content-Type":"application/json",
          Authorization: `Bearer ${token}`,
        },
        body:JSON.stringify({
            address,
        })
      });
      if (!response.ok) {   
        return;  
        }
    navigate('/order-success')
        

    }
  const renderCartItems = () => (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          border: 1,
          borderColor: "#f5f5f5a1",
          backgroundColor: "#fdf9f9",
          padding: 2,
          borderRadius: 5,
        }}
      >
        {cartItems.map((item) => (
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",

              width: "100%",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexdirection: "row",
                alignItems: "center",
                gap: 2,
                width: "100%",
              }}
            >
              <img src={item.image} width={150} />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: "100%",
                }}
              >
                <Typography variant="h6">{item.title}</Typography>
                <Typography>
                  {" "}
                  {item.quantity}x{item.unitPrice}ل.س.ج
                </Typography>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </>
  );

  return (
    <Container fixed sx={{ mt: 2 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h4" sx={{ mb: 4 }}>
          إتمام عملية الشراء
        </Typography>
      </Box>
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
        sx={{ mb: 2 }}
      />

      {renderCartItems()}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          border: 1,
          borderColor: "#f5f5f5a1",
          backgroundColor: "#fdf9f9",
          padding: 2,
          borderRadius: 5,
          mt: 2,
        }}
      >
        <FormControl component="fieldset">
          <FormLabel component="legend">اختيار كيفية استلام الطلب</FormLabel>
          <RadioGroup
            row
            name="orderType"
            value={orderType}
            onChange={(e) =>
              setOrderType(e.target.value as "delivery" | "shipping")
            }
          >
            <FormControlLabel
              value="delivery"
              control={<Radio />}
              label="توصيل"
            />
            <FormControlLabel
              value="shipping"
              control={<Radio />}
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
          <Typography sx={{ mt: 1 }}>
            رسوم التوصيل: {deliveryFee} ل.س.ج
          </Typography>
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
          <Typography sx={{ mt: 1 }}>
            رسوم الشحن: {shippingFee} ل.س.ج
          </Typography>
        )}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            border: 1,
            borderColor: "#f5f5f5a1",
            backgroundColor: "#fdf9f9",
            padding: 2,
            borderRadius: 5,
            mt: 2,
          }}
        >
          <Typography variant="h5" sx={{ textAlign: "center" }}>
            قيمة المنتجات: {totalAmount}
          </Typography>
          <Typography variant="h5" sx={{ textAlign: "center" }}>
            المجموع النهائي: {finalTotal}
          </Typography>
        </Box>
      </Box>
      <Button variant="contained" sx={{ mt: 2 }} fullWidth={true} onClick={handleConfirmOrder} >
        تأكيد الطلب
      </Button>
    </Container>
  );
};
export default CheckoutPage;
