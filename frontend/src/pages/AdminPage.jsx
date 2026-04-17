import { useEffect, useState } from "react";
import { api, getAuthHeaders } from "../lib/api";
import { useToast } from "../context/ToastContext";

const initialForm = {
  title: "",
  description: "",
  price: "",
  image: "",
  category: "",
  stock: "",
};

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(initialForm);
  const { showToast } = useToast();

  const loadAdminData = async () => {
    const headers = { headers: getAuthHeaders() };
    const [prodRes, orderRes, usersRes] = await Promise.all([
      api.get("/products", { params: { page: 1, limit: 50 } }),
      api.get("/orders", headers),
      api.get("/users", headers),
    ]);
    setProducts(prodRes.data.products || []);
    setOrders(orderRes.data || []);
    setUsers(usersRes.data || []);
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post(
      "/products",
      { ...form, price: Number(form.price), stock: Number(form.stock), rating: 4.5 },
      { headers: getAuthHeaders() }
    );
    setForm(initialForm);
    showToast("Product created.");
    loadAdminData();
  };

  const handleDelete = async (id) => {
    await api.delete(`/products/${id}`, { headers: getAuthHeaders() });
    showToast("Product deleted.");
    loadAdminData();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Admin dashboard</h1>
      <form onSubmit={handleCreate} className="grid gap-2 rounded-2xl border border-white/10 bg-slate-900/60 p-4 md:grid-cols-3">
        {Object.keys(initialForm).map((key) => (
          <input
            key={key}
            className="rounded-xl bg-slate-800 p-2.5"
            placeholder={key}
            value={form[key]}
            onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
            required
          />
        ))}
        <button className="rounded-xl bg-indigo-500 py-2.5 md:col-span-3">Add product</button>
      </form>

      <section className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
        <h2 className="mb-3 text-lg font-medium">Products</h2>
        <div className="space-y-2">
          {products.map((product) => (
            <div key={product._id} className="flex items-center justify-between rounded-xl bg-slate-800/70 p-3 text-sm">
              <span>{product.title}</span>
              <button className="rounded-lg bg-rose-500 px-3 py-1.5" onClick={() => handleDelete(product._id)}>Delete</button>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
          <h2 className="mb-3 text-lg font-medium">Orders</h2>
          <p className="text-sm text-slate-300">Total orders: {orders.length}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
          <h2 className="mb-3 text-lg font-medium">Users</h2>
          <p className="text-sm text-slate-300">Total users: {users.length}</p>
        </div>
      </section>
    </div>
  );
}
