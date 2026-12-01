import { Container, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useAuth } from "../context/Auth/AuthContext";

const CartPage = () => {
    const {token} = useAuth();
    const [cart ,setCart] = useState()
    const [error,setError] = useState("")
    useEffect(() =>{
        if(!token){
            setError("You must be logged in to view your cart");
            return;
        }
        const fetchCart = async () => {
            const response = await fetch(`http://localhost:3000/cart`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });
            if(!response.ok){
                setError("Failed to fetch cart");
                return;
            }
            const data = await response.json();
            setCart(data);
    };
    fetchCart();
},[token]);
  return (
    <Container maxWidth="xl">
      <Typography variant="h4">My Cart</Typography>
    </Container>
  );
};
export default CartPage;
