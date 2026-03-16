import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('hc_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  // cart change hone par localStorage update
  useEffect(() => {
    localStorage.setItem('hc_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...prevCart, { ...product, quantity }];
    });

    setToastMsg(`${product.name} Added to Cart!`);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 2000);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("hc_cart");
  };

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, totalPrice }}
    >
      {children}

      {showToast && (
        <div className="fixed bottom-10 right-10 z-[100] animate-bounce">
          <div className="bg-[#8B5E3C] text-[#F5E6D3] px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border-2 border-[#F5E6D3]">
            <div className="bg-white text-[#8B5E3C] rounded-full w-8 h-8 flex items-center justify-center font-bold">
              ✓
            </div>
            <p className="font-bold tracking-wide uppercase text-sm">
              {toastMsg}
            </p>
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);