import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function IntroPage() {
  const navigate = useNavigate();

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#4f46e5_0%,transparent_35%),radial-gradient(circle_at_80%_10%,#ec4899_0%,transparent_30%)]" />
      <motion.div
        className="relative w-full max-w-3xl rounded-3xl border border-white/15 bg-slate-900/70 px-8 py-16 text-center backdrop-blur"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          className="mb-5 text-6xl font-semibold tracking-tight"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          NovaCart
        </motion.h1>
        <p className="mx-auto mb-8 max-w-xl text-slate-300">
          Premium e-commerce experience with cinematic motion, smart filtering, secure auth and seamless checkout.
        </p>
        <motion.button
          className="rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-6 py-3 font-medium"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/shop")}
        >
          Enter Store
        </motion.button>
      </motion.div>
    </div>
  );
}
