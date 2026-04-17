import { AnimatePresence, motion } from "framer-motion";
import { useToast } from "../../context/ToastContext";

export default function Toast() {
  const { toast } = useToast();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          className="fixed right-4 top-4 z-50 rounded-xl border border-white/20 bg-slate-900/95 px-4 py-3 shadow-xl"
        >
          <p className="text-sm">{toast.message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
