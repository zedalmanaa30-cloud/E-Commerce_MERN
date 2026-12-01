import { Box, Container, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useAuth } from "../context/Auth/AuthContext";
import { useCart } from "../context/Cart/CartContext";

const CartPage = () => {
    const {token} = useAuth();
    const {cartItems, totalAmount}  = useCart()
    const [error,setError] = useState("")

  return (
    <Container maxWidth="xl">
      <Typography variant="h4">My Cart</Typography>
      {cartItems.map((item) =>(
        <Box>{item.title}</Box>
      ))}
    </Container>
  );
};
export default CartPage;
