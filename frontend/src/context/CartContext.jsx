import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api, getAuthHeaders } from "../lib/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem("cartItems") || "[]"));
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(items));
  }, [items]);

  const loadCart = async () => {
    if (!isLoggedIn) return setItems([]);
    const { data } = await api.get("/cart", { headers: getAuthHeaders() });
    setItems(data);
  };

  const addToCart = async (productId) => {
    const { data } = await api.post(
      "/cart/add",
      { productId, quantity: 1 },
      { headers: getAuthHeaders() }
    );
    setItems(data);
  };

  const updateQty = async (productId, quantity) => {
    const { data } = await api.patch(`/cart/${productId}`, { quantity }, { headers: getAuthHeaders() });
    setItems(data);
  };

  const removeItem = async (productId) => {
    const { data } = await api.delete(`/cart/${productId}`, { headers: getAuthHeaders() });
    setItems(data);
  };

  const clear = () => {
    setItems([]);
    localStorage.removeItem("cartItems");
  };

  const totals = useMemo(() => {
    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    return { total, count };
  }, [items]);

  const value = useMemo(
    () => ({ items, ...totals, loadCart, addToCart, updateQty, removeItem, clear }),
    [items, totals]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
