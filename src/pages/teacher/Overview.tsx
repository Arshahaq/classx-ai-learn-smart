import { Link } from "react-router-dom";
import { useData } from "@/context/DataContext";
import { useAuth } from "@/context/AuthContext";
import { SUBJECTS } from "@/lib/constants";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Video, FileText, Users, Upload, BookOpen, TrendingUp } from "lucide-react";

export default function Overview() {
  const { lectures, notes } = useData();
  const { user } = useAuth();
  const myL = lectures.filter((l) => l.teacher === user?.name);
  const myN = notes.filter((n) => n.teacher === user?.name);

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <p className="text-sm text-muted-foreground">Welcome back,</p>
        <h1 className="text-3xl md:text-4xl font-bold font-display">Prof. {user?.name} 👋</h1>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Lectures Uploaded", value: myL.length, icon: Video },
          { label: "Notes Shared", value: myN.length, icon: FileText },
          { label: "Students Engaged", value: 25, icon: Users },
          { label: "Avg. Engagement", value: "87%", icon: TrendingUp },
        ].map((s, i) => (
          <Card key={i} className="glass p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">{s.label}</span>
              <s.icon className="w-4 h-4 text-primary" />
            </div>
            <p className="text-2xl font-bold">{s.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="glass p-6 lg:col-span-2">
          <h3 className="font-semibold mb-4">Recent Uploads</h3>
          {[...myL, ...myN].sort((a: any, b: any) => +new Date(b.uploadedAt) - +new Date(a.uploadedAt)).slice(0, 6).map((u: any) => (
            <div key={u.id} className="flex items-center gap-3 py-3 border-b border-border last:border-0">
              <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center">
                {"duration" in u ? <Video className="w-4 h-4 text-primary-foreground" /> : <FileText className="w-4 h-4 text-primary-foreground" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{u.title}</p>
                <p className="text-xs text-muted-foreground">{u.subjectName}</p>
              </div>
              <p className="text-xs text-muted-foreground">{new Date(u.uploadedAt).toLocaleDateString()}</p>
            </div>
          ))}
          {myL.length + myN.length === 0 && <p className="text-sm text-muted-foreground">Nothing uploaded yet.</p>}
        </Card>
        <Card className="glass p-6">
          <h3 className="font-semibold mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <Link to="/teacher/upload-lecture"><Button className="w-full justify-start bg-gradient-primary border-0"><Upload className="w-4 h-4 mr-2" />Upload Lecture</Button></Link>
            <Link to="/teacher/upload-notes"><Button variant="outline" className="w-full justify-start"><FileText className="w-4 h-4 mr-2" />Upload Notes</Button></Link>
            <Link to="/teacher/classes"><Button variant="outline" className="w-full justify-start"><BookOpen className="w-4 h-4 mr-2" />Manage Classes</Button></Link>
          </div>
        </Card>
      </div>

      <Card className="glass p-6">
        <h3 className="font-semibold mb-4">Class-wise Stats</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUBJECTS.map((s) => {
            const lc = lectures.filter((l) => l.subjectCode === s.code).length;
            const nc = notes.filter((n) => n.subjectCode === s.code).length;
            return (
              <div key={s.code} className="p-4 rounded-xl bg-secondary/40 border border-border">
                <p className="text-xs font-mono text-primary">{s.code}</p>
                <p className="text-sm font-medium mt-1">{s.name}</p>
                <div className="flex gap-4 mt-3 text-xs text-muted-foreground">
                  <span>{lc} lectures</span>
                  <span>{nc} notes</span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
