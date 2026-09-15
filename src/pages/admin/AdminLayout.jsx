import { NavLink, Navigate, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { LayoutDashboard, Building2, MessageSquare, Settings, LogOut } from "lucide-react";

const links = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/projects", label: "Projects", icon: Building2 },
  { to: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen flex bg-cream-100">
      <aside className="w-60 bg-ink-950 text-cream-50 flex flex-col shrink-0">
        <div className="px-5 py-6 font-display text-lg border-b border-cream-50/10">Shalimar Admin</div>
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? "bg-gold-500 text-ink-950" : "text-cream-100/80 hover:bg-cream-50/10"
                }`
              }
            >
              <l.icon size={17} /> {l.label}
            </NavLink>
          ))}
        </nav>
        <button
          onClick={() => { logout(); navigate("/admin/login"); }}
          className="flex items-center gap-2.5 px-3 py-4 mx-3 mb-4 text-sm text-cream-100/70 hover:text-cream-50 border-t border-cream-50/10 pt-4"
        >
          <LogOut size={16} /> Log Out
        </button>
      </aside>
      <main className="flex-1 p-6 md:p-10 overflow-x-auto">
        <div className="mb-6 bg-gold-100 text-gold-700 text-xs font-medium px-4 py-2 rounded-lg inline-block">
          Demo mode — data is stored locally in your browser only.
        </div>
        <Outlet />
      </main>
    </div>
  );
}
