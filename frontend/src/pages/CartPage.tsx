import { Box, Container, Typography } from "@mui/material";
import { brand } from "../theme/brand";
import { useCart } from "../context/Cart/CartContext";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import { useNavigate } from "react-router";
import Footer from "../components/Footer";

const card = {
  bgcolor: "#fff",
  border: `1px solid ${brand.border}`,
  borderRadius: 3,
  p: { xs: 2, sm: 2.5 },
};
const blackBtn = { bgcolor: brand.ink, color: "#fff", borderRadius: 10, px: 4, "&:hover": { bgcolor: brand.inkHover } };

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
            <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 2, minWidth: 0, flex: "1 1 220px" }}>
              <Box
                component="img"
                src={item.image}
                sx={{ width: { xs: 80, sm: 100 }, height: { xs: 104, sm: 130 }, objectFit: "cover", borderRadius: 2, flexShrink: 0 }}
              />
              <Box sx={{ minWidth: 0 }}>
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
                  sx={{ color: brand.danger, p: 0, mt: 1 }}
                >
                  ازالة العنصر
                </Button>
              </Box>
            </Box>
            <ButtonGroup variant="outlined" sx={{ direction: "ltr" }}>
              <Button
                sx={{ color: brand.ink, borderColor: brand.ink }}
                onClick={() =>
                  handleQuantity(item.productId, item.quantity - 1, item.color, item.size)
                }
              >
                -
              </Button>
              <Button disabled sx={{ color: `${brand.ink} !important`, borderColor: `${brand.ink} !important` }}>
                {item.quantity}
              </Button>
              <Button
                sx={{ color: brand.ink, borderColor: brand.ink }}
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
        <Typography variant="h5" sx={{ fontWeight: 800, fontSize: { xs: 19, sm: 24 } }}>
          القيمة الكلية: {totalAmount}
        </Typography>
        <Button variant="contained" size="large" sx={{ ...blackBtn, width: { xs: "100%", sm: "auto" } }} onClick={() => navigate("/checkout")}>
          اتمام عملية الشراء
        </Button>
      </Box>
    </>
  );

  return (
    <Box sx={{ bgcolor: brand.pageBg }}>
      <Container fixed sx={{ pt: { xs: 3, md: 5 }, minHeight: "60vh" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1, mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 800, fontSize: { xs: 24, md: 34 } }}>
            عربة التسوق
          </Typography>
          {cartItems.length > 0 && (
            <Button onClick={() => clearCart()} sx={{ color: brand.danger }}>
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
            <Button sx={blackBtn} variant="contained" onClick={() => navigate("/")}>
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