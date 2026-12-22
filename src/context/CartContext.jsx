import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem('sandhya_cart')) || []; } catch { return []; } });
    useEffect(() => { localStorage.setItem('sandhya_cart', JSON.stringify(cart)); }, [cart]);

    const addToCart = (product, size = 'M', quantity = 1) => {
        const existing = cart.find(i => i.id === product.id && i.size === size);
        if (existing) {
            setCart(cart.map(i => i.id === product.id && i.size === size ? { ...i, quantity: i.quantity + quantity } : i));
            toast.success('Quantity updated!');
        } else {
            setCart([...cart, { ...product, size, quantity }]);
            toast.success(`${product.name} added to cart!`);
        }
    };
    const removeFromCart = (id, size) => { setCart(cart.filter(i => !(i.id === id && i.size === size))); toast.success('Item removed'); };
    const updateQuantity = (id, size, q) => { if (q <= 0) return removeFromCart(id, size); setCart(cart.map(i => i.id === id && i.size === size ? { ...i, quantity: q } : i)); };
    const clearCart = () => setCart([]);
    const cartTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

    return <CartContext.Provider value={{ cart, cartTotal, cartCount, addToCart, removeFromCart, updateQuantity, clearCart }}>{children}</CartContext.Provider>;
};
export const useCart = () => useContext(CartContext);