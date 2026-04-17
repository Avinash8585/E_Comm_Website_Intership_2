import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [filters, setFilters] = useState({
    category: "All",
    search: "",
    minPrice: "",
    maxPrice: "",
    rating: "0",
    page: 1,
  });
  const [meta, setMeta] = useState({ pages: 1 });
  const [loading, setLoading] = useState(true);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const { isLoggedIn } = useAuth();
  const { addToCart, loadCart } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(filters.search), 450);
    return () => clearTimeout(timer);
  }, [filters.search]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [productsRes, categoriesRes] = await Promise.all([
        api.get("/products", { params: { ...filters, search: debouncedSearch } }),
        api.get("/products/categories"),
      ]);
      setProducts(productsRes.data.products || []);
      setMeta({ pages: productsRes.data.pages || 1 });
      setCategories(categoriesRes.data || ["All"]);
      setLoading(false);
    };
    fetchData();
    if (isLoggedIn) loadCart();
  }, [filters.category, filters.minPrice, filters.maxPrice, filters.rating, filters.page, debouncedSearch]);

  const handleAddToCart = async (id) => {
    if (!isLoggedIn) return showToast("Please login to add products.");
    await addToCart(id);
    showToast("Added to cart.");
  };

  const pageButtons = useMemo(
    () => Array.from({ length: meta.pages }, (_, i) => i + 1),
    [meta.pages]
  );

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-white/10 bg-gradient-to-r from-indigo-600/20 to-fuchsia-600/20 p-6">
        <h1 className="text-3xl font-semibold">Premium picks for your setup</h1>
        <p className="mt-2 text-slate-300">Filter by category, budget and rating with blazing fast search.</p>
      </section>
      <section className="grid gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4 md:grid-cols-6">
        <input className="rounded-xl bg-slate-800 p-3 md:col-span-2" placeholder="Search products..." value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })} />
        <select className="rounded-xl bg-slate-800 p-3" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value, page: 1 })}>
          {categories.map((cat) => <option key={cat}>{cat}</option>)}
        </select>
        <input className="rounded-xl bg-slate-800 p-3" placeholder="Min $" type="number" value={filters.minPrice} onChange={(e) => setFilters({ ...filters, minPrice: e.target.value, page: 1 })} />
        <input className="rounded-xl bg-slate-800 p-3" placeholder="Max $" type="number" value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value, page: 1 })} />
        <select className="rounded-xl bg-slate-800 p-3" value={filters.rating} onChange={(e) => setFilters({ ...filters, rating: e.target.value, page: 1 })}>
          <option value="0">Any rating</option>
          <option value="4">4+ stars</option>
          <option value="4.5">4.5+ stars</option>
        </select>
      </section>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading
          ? Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="h-80 animate-pulse rounded-2xl bg-slate-800/70" />
            ))
          : products.map((product) => (
              <motion.article key={product._id} className="rounded-2xl border border-white/10 bg-slate-900/60 p-3" whileHover={{ y: -8 }} layout>
                <img className="h-48 w-full rounded-xl object-cover" src={product.image} alt={product.title} />
                <h3 className="mt-3 font-semibold">{product.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-slate-300">{product.description}</p>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <strong>${product.price}</strong>
                  <span>{product.rating.toFixed(1)} / 5</span>
                </div>
                <button className="mt-3 w-full rounded-xl bg-indigo-500 py-2" onClick={() => handleAddToCart(product._id)}>
                  Add to cart
                </button>
              </motion.article>
            ))}
      </section>
      <div className="flex items-center justify-center gap-2">
        {pageButtons.map((p) => (
          <button
            key={p}
            onClick={() => setFilters((prev) => ({ ...prev, page: p }))}
            className={`rounded-lg px-3 py-1.5 text-sm ${filters.page === p ? "bg-indigo-500" : "bg-white/10"}`}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
