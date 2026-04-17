import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

export default function Navbar() {
  const { user, isLoggedIn, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/shop" className="text-xl font-semibold tracking-tight">NovaCart</Link>
        <nav className="flex items-center gap-4 text-sm">
          <NavLink to="/shop">Shop</NavLink>
          {isLoggedIn && <NavLink to="/orders">Orders</NavLink>}
          {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
          <NavLink to="/checkout">Cart ({count})</NavLink>
          {isLoggedIn ? (
            <button
              onClick={() => {
                logout();
                navigate("/shop");
              }}
              className="rounded-lg bg-white/10 px-3 py-1.5"
            >
              Logout
            </button>
          ) : (
            <NavLink to="/auth">Login</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
