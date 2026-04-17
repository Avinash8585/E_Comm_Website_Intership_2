import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(form, mode);
      showToast(mode === "login" ? "Welcome back!" : "Account created.");
      navigate("/shop");
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <div className="grid min-h-screen place-items-center px-4">
      <motion.form
        className="w-full max-w-md space-y-3 rounded-2xl border border-white/10 bg-slate-900/70 p-6"
        onSubmit={onSubmit}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h2 className="text-2xl font-semibold">{mode === "login" ? "Welcome back" : "Create account"}</h2>
        {mode === "register" && (
          <input className="w-full rounded-xl bg-slate-800 p-3" placeholder="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        )}
        <input className="w-full rounded-xl bg-slate-800 p-3" type="email" placeholder="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="w-full rounded-xl bg-slate-800 p-3" type="password" placeholder="Password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="text-red-300">{error}</p>}
        <button className="w-full rounded-xl bg-indigo-500 py-2.5" type="submit">{mode === "login" ? "Login" : "Sign up"}</button>
        <button type="button" className="w-full rounded-xl bg-white/10 py-2.5" onClick={() => setMode(mode === "login" ? "register" : "login")}>
          {mode === "login" ? "Need an account? Register" : "Already have an account? Login"}
        </button>
        <Link className="inline-block text-sm text-slate-300" to="/shop">Back to shop</Link>
      </motion.form>
    </div>
  );
}
