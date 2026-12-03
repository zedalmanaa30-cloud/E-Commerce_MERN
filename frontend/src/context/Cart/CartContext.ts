import { createContext, useContext } from "react";
import type { CartItem } from "../../types/CartItem";


interface CartContextType {
    cartItems: CartItem[];
    totalAmount: number;
    addItemToCart:(productId:string,color:string,size:string) => void;
    updateItemInCart:(productId:string,quantity:number,color:string,size:string) => void;
    removeItemFromCart:(productId:string,color:string,size:string) => void;
    clearCart:() => void;

}

export const CartContext = createContext<CartContextType>({
    cartItems: [],
    totalAmount: 0,
    addItemToCart: () => {},
    updateItemInCart: () => {},
    removeItemFromCart: () => {},
    clearCart: () => {},
});

export const useCart = () => useContext(CartContext);
