import { Box, Container, Typography } from "@mui/material";
import { useCart } from "../context/Cart/CartContext";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import { useNavigate } from "react-router";

const CartPage = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    totalAmount,
    updateItemInCart,
    removeItemFromCart,
    clearCart,
  } = useCart();

  const handleQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      return;
    }
    updateItemInCart(productId, quantity);
  };
  const handleRemoveItem = (productId: string) => {
    removeItemFromCart(productId);
  };
  const renderCartItems = () => (<><Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
    {cartItems.map((item) => (
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          border: 1,
          borderColor: "#f5f5f5a1",
          backgroundColor: "#fdf9f9",
          padding: 2,
          borderRadius: 5,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexdirection: "row",
            alignItems: "center",
            gap: 2,
          }}
        >
          <img src={item.image} width={150} />
          <Box>
            <Typography variant="h6">{item.title}</Typography>
            <Typography>
              {" "}
              {item.quantity}x{item.unitPrice}ل.س.ج
            </Typography>
            <Button onClick={() => handleRemoveItem(item.productId)}>
              ازالة العنصر{" "}
            </Button>
          </Box>
        </Box>
        <ButtonGroup variant="contained">
          <Button
            onClick={() => handleQuantity(item.productId, item.quantity - 1)}
          >
            -
          </Button>
          <Button
            onClick={() => handleQuantity(item.productId, item.quantity + 1)}
          >
            +
          </Button>
        </ButtonGroup>
      </Box>
    ))}
  </Box><Box
    sx={{
      display: "flex",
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
      <Typography variant="h4">القيمة الكلية: {totalAmount}</Typography>
      <Button variant="contained" sx={{ mt: 2 }} onClick={()=>navigate("/checkout")}>
        اتمام عملية الشراء
      </Button>
    </Box></>)
    
  return (
    <Container fixed sx={{ mt: 2 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        
        <Typography variant="h4" sx={{ mb: 4 }}>
          عربة التسوق
        </Typography>
        <Button onClick={()=>clearCart()}>
          ازالة جميع المنتجات
        </Button>
      </Box>
      {cartItems.length ? (
        renderCartItems()
      ) : (
        <Typography variant="h6">العربة فارغة يمكنك اضافة المنتجات من الصفحة الرئيسية</Typography>
      )}

    </Container>
      
  );
};
export default CartPage;
