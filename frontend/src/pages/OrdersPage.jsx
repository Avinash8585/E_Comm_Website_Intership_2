import { useEffect, useState } from "react";
import { api, getAuthHeaders } from "../lib/api";
import { useAuth } from "../context/AuthContext";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    const load = async () => {
      if (!isLoggedIn) return;
      const { data } = await api.get("/orders/mine", { headers: getAuthHeaders() });
      setOrders(data);
    };
    load();
  }, [isLoggedIn]);

  if (!isLoggedIn) return <p>Please login to view order history.</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Order history</h1>
      {orders.map((order) => (
        <article key={order._id} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-300">Order #{order._id.slice(-8)}</p>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs">{order.status}</span>
          </div>
          <p className="mt-2 text-sm">Total: ${order.totalPrice}</p>
        </article>
      ))}
    </div>
  );
}
