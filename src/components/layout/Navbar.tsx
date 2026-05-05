import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChevronDown, GraduationCap } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="container mt-4">
        <div className="glass rounded-2xl px-5 py-3 flex items-center justify-between shadow-card">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-elegant">
              <GraduationCap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl">CLASS<span className="text-gradient">x</span></span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#home" className="hover:text-foreground transition">Home</a>
            <a href="#about" className="hover:text-foreground transition">About</a>
            <a href="#features" className="hover:text-foreground transition">Features</a>
            <a href="#how" className="hover:text-foreground transition">How it works</a>
            {user && (
              <Link to={user.role === "student" ? "/student" : "/teacher"} className="hover:text-foreground transition">
                Dashboard
              </Link>
            )}
          </nav>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground hidden sm:inline">Hi, {user.name}</span>
              <Button variant="outline" size="sm" onClick={() => { logout(); nav("/"); }}>Sign out</Button>
            </div>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" className="bg-gradient-primary border-0 shadow-elegant">
                  Sign In <ChevronDown className="w-4 h-4 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="glass">
                <DropdownMenuItem onClick={() => nav("/login/student")}>Student Login</DropdownMenuItem>
                <DropdownMenuItem onClick={() => nav("/login/teacher")}>Teacher Login</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </header>
  );
}
