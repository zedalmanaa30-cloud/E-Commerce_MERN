import { Box, Container, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useAuth } from "../context/Auth/AuthContext";
import { useCart } from "../context/Cart/CartContext";

const CartPage = () => {
    const {token} = useAuth();
    const {cartItems, totalAmount}  = useCart()
    const [error,setError] = useState("")
//     useEffect(() =>{
//         if(!token){
//             setError("You must be logged in to view your cart");
//             return;
//         }
//         const fetchCart = async () => {
//             const response = await fetch(`http://localhost:3000/cart`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 }
//             });
//             if(!response.ok){
//                 setError("Failed to fetch cart");
//                 return;
//             }
//             const data = await response.json();
//             setCart(data);
//     };
//     fetchCart();
// },[token]);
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
