import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { DEMO } from "@/lib/constants";

type Role = "student" | "teacher";
type User = { id: string; name: string; role: Role } | null;

interface AuthCtx {
  user: User;
  login: (role: Role, id: string, password: string) => boolean;
  logout: () => void;
}

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null);

  useEffect(() => {
    const raw = localStorage.getItem("classx_user");
    if (raw) setUser(JSON.parse(raw));
  }, []);

  const login = (role: Role, id: string, password: string) => {
    const cred = role === "student" ? DEMO.student : DEMO.teacher;
    if (id.trim() === cred.id && password === cred.password) {
      const u = { id: cred.id, name: cred.name, role };
      setUser(u);
      localStorage.setItem("classx_user", JSON.stringify(u));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("classx_user");
  };

  return <Ctx.Provider value={{ user, login, logout }}>{children}</Ctx.Provider>;
}

export const useAuth = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth outside provider");
  return c;
};
