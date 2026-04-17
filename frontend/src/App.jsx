import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import IntroPage from "./pages/IntroPage";
import HomePage from "./pages/HomePage";
import AuthPage from "./pages/AuthPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrdersPage from "./pages/OrdersPage";
import AdminPage from "./pages/AdminPage";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./context/ToastContext";
import Toast from "./components/common/Toast";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import { useAuth } from "./context/AuthContext";

function AdminRoute({ children }) {
  const { user } = useAuth();
  if (user?.role !== "admin") return <Navigate to="/shop" replace />;
  return children;
}

function AppShell({ children }) {
  const location = useLocation();
  const hideLayout = location.pathname === "/" || location.pathname === "/auth";
  if (hideLayout) return children;
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-[calc(100vh-130px)] w-full max-w-7xl px-4 py-6">{children}</main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <CartProvider>
          <Toast />
          <AppShell>
            <Routes>
              <Route path="/" element={<IntroPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/shop" element={<HomePage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminPage />
                  </AdminRoute>
                }
              />
              <Route path="*" element={<Navigate to="/shop" replace />} />
            </Routes>
          </AppShell>
        </CartProvider>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
