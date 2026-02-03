import React, { createContext, useState, useCallback } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [user, setUser] = useState(null);

  // Add item to cart
  const addToCart = useCallback((ticket) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === ticket.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === ticket.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...ticket, quantity: 1 }];
    });
  }, []);

  // Remove item from cart
  const removeFromCart = useCallback((ticketId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== ticketId));
  }, []);

  // Update quantity
  const updateQuantity = useCallback((ticketId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(ticketId);
    } else {
      setCartItems((prevItems) =>
        prevItems.map((item) =>
          item.id === ticketId ? { ...item, quantity } : item
        )
      );
    }
  }, [removeFromCart]);

  // Clear cart
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // Calculate totals
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + (item.price * item.quantity),
    0
  );
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        user,
        setUser,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
