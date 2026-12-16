import { NavLink, Outlet, useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { GraduationCap, LogOut, LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface NavItem { to: string; label: string; icon: LucideIcon; end?: boolean }

export default function DashboardLayout({ role, items, children }: { role: "student" | "teacher"; items: NavItem[]; children?: ReactNode }) {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  if (!user || user.role !== role) return <Navigate to={`/login/${role}`} replace />;

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 hidden md:flex flex-col border-r border-border bg-sidebar/60 backdrop-blur-xl">
        <div className="p-6 flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg">CLASS<span className="text-gradient">x</span></span>
        </div>
        <nav className="flex-1 px-3 space-y-1">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              end={it.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                  isActive ? "bg-gradient-primary text-primary-foreground shadow-elegant" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`
              }
            >
              <it.icon className="w-4 h-4" />
              {it.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-border">
          <div className="text-sm">
            <p className="font-medium">{user.name}</p>
            <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
          </div>
          <Button variant="outline" size="sm" className="w-full mt-3" onClick={() => { logout(); nav("/"); }}>
            <LogOut className="w-3.5 h-3.5 mr-2" /> Sign out
          </Button>
        </div>
      </aside>

      {/* Mobile top nav */}
      <div className="md:hidden fixed top-0 inset-x-0 z-40 glass border-b border-border">
        <div className="flex items-center justify-between p-3">
          <span className="font-display font-bold">CLASS<span className="text-gradient">x</span></span>
          <Button variant="ghost" size="sm" onClick={() => { logout(); nav("/"); }}><LogOut className="w-4 h-4" /></Button>
        </div>
        <div className="flex overflow-x-auto px-3 pb-2 gap-2">
          {items.map((it) => (
            <NavLink key={it.to} to={it.to} end={it.end}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap ${isActive ? "bg-gradient-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`
              }>
              <it.icon className="w-3.5 h-3.5" /> {it.label}
            </NavLink>
          ))}
        </div>
      </div>

      <main className="flex-1 p-6 md:p-10 pt-32 md:pt-10 overflow-x-hidden">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}
