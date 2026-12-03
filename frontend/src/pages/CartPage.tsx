import { Box, Container, Typography } from "@mui/material";
import { useCart } from "../context/Cart/CartContext";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import { useNavigate } from "react-router";
import Footer from "../components/Footer";

const card = {
  bgcolor: "#fff",
  border: "1px solid #ffd9ec",
  borderRadius: 3,
  p: 2.5,
};
const primaryBtn = { bgcolor: "#ff69b4", color: "#fff", borderRadius: 10, px: 4, "&:hover": { bgcolor: "#e0509c" } };

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItems, totalAmount, updateItemInCart, removeItemFromCart, clearCart } = useCart();

  const handleQuantity = (productId: string, quantity: number, color: string, size: string) => {
    if (quantity <= 0) {
      return;
    }
    updateItemInCart(productId, quantity, color, size);
  };
  const handleRemoveItem = (productId: string, color: string, size: string) => {
    removeItemFromCart(productId, color, size);
  };
  const renderCartItems = () => (
    <>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {cartItems.map((item) => (
          <Box
            key={`${item.productId}-${item.color}-${item.size}`}
            sx={{
              ...card,
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 2 }}>
              <Box
                component="img"
                src={item.image}
                sx={{ width: 100, height: 130, objectFit: "cover", borderRadius: 2 }}
              />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {item.title}
                </Typography>
                <Typography sx={{ color: "text.secondary" }}>
                  اللون: {item.colorLabel} | القياس: {item.size}
                </Typography>
                <Typography sx={{ color: "text.secondary" }}>
                  {item.quantity}x{item.unitPrice} ل.س.ج
                </Typography>
                <Button
                  onClick={() => handleRemoveItem(item.productId, item.color, item.size)}
                  sx={{ color: "#b3261e", p: 0, mt: 1 }}
                >
                  ازالة العنصر
                </Button>
              </Box>
            </Box>
            <ButtonGroup variant="outlined" sx={{ direction: "ltr" }}>
              <Button
                sx={{ color: "#ff69b4", borderColor: "#ff69b4" }}
                onClick={() =>
                  handleQuantity(item.productId, item.quantity - 1, item.color, item.size)
                }
              >
                -
              </Button>
              <Button disabled sx={{ color: "#ff69b4 !important", borderColor: "#ff69b4 !important" }}>
                {item.quantity}
              </Button>
              <Button
                sx={{ color: "#ff69b4", borderColor: "#ff69b4" }}
                onClick={() =>
                  handleQuantity(item.productId, item.quantity + 1, item.color, item.size)
                }
              >
                +
              </Button>
            </ButtonGroup>
          </Box>
        ))}
      </Box>
      <Box
        sx={{
          ...card,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mt: 3,
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 800 }}>
          القيمة الكلية: {totalAmount}
        </Typography>
        <Button variant="contained" size="large" sx={primaryBtn} onClick={() => navigate("/checkout")}>
          اتمام عملية الشراء
        </Button>
      </Box>
    </>
  );

  return (
    <Box sx={{ bgcolor: "#ffffff" }}>
      <Container fixed sx={{ pt: 5, minHeight: "60vh" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>
            عربة التسوق
          </Typography>
          {cartItems.length > 0 && (
            <Button onClick={() => clearCart()} sx={{ color: "#b3261e" }}>
              ازالة جميع المنتجات
            </Button>
          )}
        </Box>
        {cartItems.length ? (
          renderCartItems()
        ) : (
          <Box sx={{ ...card, textAlign: "center", py: 6 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              العربة فارغة
            </Typography>
            <Button sx={primaryBtn} variant="contained" onClick={() => navigate("/")}>
              تصفح المنتجات
            </Button>
          </Box>
        )}
      </Container>
      <Footer />
    </Box>
  );
};
export default CartPage;
