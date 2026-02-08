import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_PRODUCTS } from '../services/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
    const [products, setProducts] = useState(INITIAL_PRODUCTS);
    const [cart, setCart] = useState([]);
    const [user, setUser] = useState(null); // { role: 'admin' | 'client' }
    const [orders, setOrders] = useState([]); // Local Mock Orders
    const [leads, setLeads] = useState([]); // Event Leads

    // --- ACTIONS ---

    // Stock Management
    const toggleProductStatus = (id) => {
        setProducts(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p));
    };

    // Cart Management
    const addToCart = (product, modifiers = []) => {
        setCart(prev => [...prev, { ...product, modifiers, cartId: Date.now() }]);
    };

    const removeFromCart = (cartId) => {
        setCart(prev => prev.filter(item => item.cartId !== cartId));
    };

    const clearCart = () => setCart([]);

    // Orders
    const placeOrder = (orderData) => {
        const newOrder = {
            id: Date.now(),
            ...orderData,
            status: 'pending',
            createdAt: new Date().toISOString()
        };
        setOrders(prev => [newOrder, ...prev]);
        return newOrder;
    };

    // Auth
    const login = (role) => setUser({ role });
    const logout = () => setUser(null);

    return (
        <AppContext.Provider value={{
            products,
            cart,
            user,
            orders,
            leads,
            toggleProductStatus,
            addToCart,
            removeFromCart,
            clearCart,
            placeOrder,
            setLeads,
            login,
            logout
        }}>
            {children}
        </AppContext.Provider>
    );
}

export const useApp = () => useContext(AppContext);
