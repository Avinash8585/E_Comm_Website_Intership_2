import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { api, getAuthHeaders } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function CheckoutPage() {
  const { items, total, loadCart, updateQty, removeItem, clear } = useCart();
  const { isLoggedIn } = useAuth();
  const { showToast } = useToast();
  const [address, setAddress] = useState({
    line1: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });

  useEffect(() => {
    if (isLoggedIn) loadCart();
  }, [isLoggedIn]);

  const handleCheckout = async () => {
    try {
      const { data } = await api.post(
        "/checkout/create-intent",
        { shippingAddress: address },
        { headers: getAuthHeaders() }
      );
      showToast(data.message || `Payment initiated for $${data.amount}`);
      clear();
    } catch {
      showToast("Checkout failed. Please try again.");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900/60 p-6">
          <h2>Please login to checkout</h2>
          <Link to="/auth">Go to authentication</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <h2>Your cart</h2>
        <Link to="/shop">Continue shopping</Link>
      </header>
      <section className="space-y-3">
        {items.map((item) => (
          <motion.div key={item.product._id} className="grid items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-3 md:grid-cols-[120px_1fr_90px_110px]" layout>
            <img className="h-24 w-full rounded-xl object-cover" src={item.product.image} alt={item.product.title} />
            <div>
              <h3>{item.product.title}</h3>
              <p>${item.product.price}</p>
            </div>
            <input className="rounded-xl bg-slate-800 p-2" type="number" min="1" value={item.quantity} onChange={(e) => updateQty(item.product._id, Number(e.target.value))} />
            <button className="rounded-xl bg-white/10 px-3 py-2" onClick={() => removeItem(item.product._id)}>Remove</button>
          </motion.div>
        ))}
      </section>
      <div className="grid gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4">
        <h3 className="text-lg font-medium">Shipping Address</h3>
        <div className="grid gap-2 md:grid-cols-2">
          <input className="rounded-xl bg-slate-800 p-2.5" placeholder="Line 1" value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} />
          <input className="rounded-xl bg-slate-800 p-2.5" placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
          <input className="rounded-xl bg-slate-800 p-2.5" placeholder="State" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
          <input className="rounded-xl bg-slate-800 p-2.5" placeholder="Postal Code" value={address.postalCode} onChange={(e) => setAddress({ ...address, postalCode: e.target.value })} />
          <input className="rounded-xl bg-slate-800 p-2.5 md:col-span-2" placeholder="Country" value={address.country} onChange={(e) => setAddress({ ...address, country: e.target.value })} />
        </div>
        <h3>Total: ${total.toFixed(2)}</h3>
        <button className="rounded-xl bg-emerald-500 py-2.5 disabled:opacity-60" onClick={handleCheckout} disabled={!items.length}>Pay now</button>
      </div>
    </div>
  );
}
