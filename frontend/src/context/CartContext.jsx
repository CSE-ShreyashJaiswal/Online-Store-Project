import { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from './AuthContext';
import { getCart, addToCart, removeCartItem } from '../services/api';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(null);
    const { user } = useAuth();

    const fetchCart = async () => {
        if (!user) {
            setCart(null);
            return;
        }
        try {
            const { data } = await getCart(user.id);
            setCart(data);
        } catch (error) {
            console.error("Failed to fetch cart", error);
            setCart(null);
        }
    };

    useEffect(() => {
        fetchCart();
    }, [user]);

    const addItem = async (itemId, quantity = 1) => {
        if (!user) return false;
        try {
            await addToCart(user.id, { itemId, quantity });
            await fetchCart();
            return true;
        } catch (error) {
            console.error("Failed to add to cart", error);
            return false;
        }
    };

    const removeItem = async (cartItemId) => {
        if (!user) return;
        try {
            await removeCartItem(user.id, cartItemId);
            await fetchCart();
        } catch (error) {
            console.error("Failed to remove item", error);
        }
    };

    const clearCart = () => setCart(null);

    return (
        <CartContext.Provider value={{ cart, fetchCart, addItem, removeItem, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};
