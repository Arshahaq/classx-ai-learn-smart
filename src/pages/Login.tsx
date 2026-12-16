import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { GraduationCap, Users, ArrowLeft } from "lucide-react";

export default function Login() {
  const { role } = useParams<{ role: "student" | "teacher" }>();
  const isStudent = role === "student";
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const { login } = useAuth();
  const nav = useNavigate();
  const { toast } = useToast();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) return;
    if (login(role, id, pw)) {
      toast({ title: "Welcome back!", description: `Signed in as ${role}.` });
      nav(isStudent ? "/student" : "/teacher");
    } else {
      toast({ title: "Invalid credentials", description: "Please check and try again.", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-primary opacity-20 blur-[120px]" />

      <div className="relative w-full max-w-md">
        <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back home
        </Link>
        <div className="glass rounded-2xl p-8 shadow-elegant">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
              {isStudent ? <GraduationCap className="w-6 h-6 text-primary-foreground" /> : <Users className="w-6 h-6 text-primary-foreground" />}
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold">{isStudent ? "Student" : "Teacher"} Login</h1>
              <p className="text-sm text-muted-foreground">Welcome to CLASSx</p>
            </div>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <Label>{isStudent ? "College ID" : "Username"}</Label>
              <Input value={id} onChange={(e) => setId(e.target.value)} placeholder={isStudent ? "shahan123" : "aish"} className="mt-1.5" />
            </div>
            <div>
              <Label>Password</Label>
              <Input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••" className="mt-1.5" />
            </div>
            <Button type="submit" className="w-full bg-gradient-primary border-0 shadow-elegant">Sign In</Button>
          </form>

          <p className="text-xs text-muted-foreground mt-5 text-center">
            Demo: <span className="text-foreground">{isStudent ? "shahan123 / 1234" : "aish / 1234"}</span>
          </p>
          <p className="text-xs text-muted-foreground mt-3 text-center">
            {isStudent ? "Are you a teacher? " : "Are you a student? "}
            <Link to={isStudent ? "/login/teacher" : "/login/student"} className="text-primary hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
