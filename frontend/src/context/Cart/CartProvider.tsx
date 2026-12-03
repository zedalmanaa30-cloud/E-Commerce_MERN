import { useEffect, useState, type FC, type PropsWithChildren } from "react";
import { CartContext } from "./CartContext";
import type { CartItem } from "../../types/CartItem";
import { BASE_URL } from "../../constants/baseUrl";
import { useAuth } from "../Auth/AuthContext";

const CartProvider: FC<PropsWithChildren> = ({ children }) => {
  const { token } = useAuth();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [totalAmount, setTotalAmount] = useState<number>(0);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      setError("You must be logged in to view your cart");
      return;
    }
    const fetchCart = async () => {
      const response = await fetch(`${BASE_URL}/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        setError("Failed to fetch cart");
        return;
      }
      const cart = await response.json();
      const cartItemsMapped = cart.items.map(
        ({
          product,
          quantity,
          unitPrice,
          color,
          size,
        }: {
          product: any;
          quantity: number;
          unitPrice: number;
          color: string;
          size: string;
        }) => ({
          productId: product._id,
          title: product.title,
          unitPrice,
          image: product.images?.[color],
          quantity,
          color,
          colorLabel:
            product.colors?.find((c: any) => c.key === color)?.label ?? color,
          size,
        }),
      );
      setCartItems([...cartItemsMapped]);
      setTotalAmount(cart.totalAmount);
    };
    fetchCart();
  }, [token]);
  const addItemToCart = async (productId: string, color: string, size: string) => {
    try {
      const response = await fetch(`${BASE_URL}/cart/items`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId,
          quantity: 1,
          color,
          size,
        }),
      });
      if (!response.ok) {
        setError("Failed to add item to cart");
        return;
      }
      const cart = await response.json();
      if (!cart) {
        setError("Failed to add item to cart");
      }
      const cartItemsMapped = cart.items.map(
        ({
          product,
          quantity,
          unitPrice,
          color,
          size,
        }: {
          product: any;
          quantity: number;
          unitPrice: number;
          color: string;
          size: string;
        }) => ({
          productId: product._id,
          title: product.title,
          unitPrice,
          image: product.images?.[color],
          quantity,
          color,
          colorLabel:
            product.colors?.find((c: any) => c.key === color)?.label ?? color,
          size,
        }),
      );
      setCartItems([...cartItemsMapped]);
      setTotalAmount(cart.totalAmount);
    } catch (error) {
      setError("An error occurred while adding item to cart");
    }
  };
  const updateItemInCart = async (
    productId: string,
    quantity: number,
    color: string,
    size: string,
  ) => {
    try {
      const response = await fetch(`${BASE_URL}/cart/items`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId,
          quantity,
          color,
          size,
        }),
      });
      if (!response.ok) {
        setError("Failed to update item in cart");
        return;
      }
      const cart = await response.json();
      if (!cart) {
        setError("Failed to update item in cart");
      }
      const cartItemsMapped = cart.items.map(
        ({
          product,
          quantity,
          unitPrice,
          color,
          size,
        }: {
          product: any;
          quantity: number;
          unitPrice: number;
          color: string;
          size: string;
        }) => ({
          productId: product._id,
          title: product.title,
          unitPrice,
          image: product.images?.[color],
          quantity,
          color,
          colorLabel:
            product.colors?.find((c: any) => c.key === color)?.label ?? color,
          size,
        }),
      );
      setCartItems([...cartItemsMapped]);
      setTotalAmount(cart.totalAmount);
    } catch (error) {
      setError("An error occurred while updating item in cart");
    }
  };
  const removeItemFromCart = async (
    productId: string,
    color: string,
    size: string,
  ) => {
    try {
      const response = await fetch(
        `${BASE_URL}/cart/items/${productId}?color=${encodeURIComponent(color)}&size=${encodeURIComponent(size)}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      if (!response.ok) {
        setError("Failed to remove item from cart");
        return;
      }
      const cart = await response.json();
      if (!cart) {
        setError("Failed to remove item from cart");
      }
      const cartItemsMapped = cart.items.map(
        ({
          product,
          quantity,
          unitPrice,
          color,
          size,
        }: {
          product: any;
          quantity: number;
          unitPrice: number;
          color: string;
          size: string;
        }) => ({
          productId: product._id,
          title: product.title,
          unitPrice,
          image: product.images?.[color],
          quantity,
          color,
          colorLabel:
            product.colors?.find((c: any) => c.key === color)?.label ?? color,
          size,
        }),
      );
      setCartItems([...cartItemsMapped]);
      setTotalAmount(cart.totalAmount);
    } catch (error) {
      setError("An error occurred while updating item in cart");
    }
  };
  const clearCart = async () => {
    try {
      const response = await fetch(`${BASE_URL}/cart`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        setError("Failed to clear cart");
        return;
      }
      const cart = await response.json();
      if (!cart) {
        setError("Failed to clear cart");
      }
  
      setCartItems([]);
      setTotalAmount(0);
    } catch (error) {
      setError("An error occurred while updating item in cart");
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalAmount,
        addItemToCart,
        updateItemInCart,
        removeItemFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
