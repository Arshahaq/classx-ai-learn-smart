import { Link } from "react-router-dom";
import { useData } from "@/context/DataContext";
import { useAuth } from "@/context/AuthContext";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Video, FileText, Clock, Sparkles, Play, ChevronRight, BookOpen } from "lucide-react";

export default function Overview() {
  const { lectures, notes, history } = useData();
  const { user } = useAuth();
  const total = 10;
  const completed = Math.min(history.length, total);
  const last = history[0];
  const latest = lectures.slice(0, 3);
  const importantQs = lectures[0]?.importantQuestions ?? [];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <p className="text-sm text-muted-foreground">Welcome back,</p>
        <h1 className="text-3xl md:text-4xl font-bold font-display">{user?.name} 👋</h1>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Progress</span>
            <Video className="w-4 h-4 text-primary" />
          </div>
          <p className="text-2xl font-bold">{completed}/{total}</p>
          <Progress value={(completed / total) * 100} className="mt-3 h-1.5" />
          <p className="text-xs text-muted-foreground mt-2">lectures completed</p>
        </Card>
        <Card className="glass p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">New uploads</span>
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <p className="text-2xl font-bold">{lectures.length}</p>
          <p className="text-xs text-muted-foreground mt-2">lectures available</p>
        </Card>
        <Card className="glass p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Notes</span>
            <FileText className="w-4 h-4 text-primary" />
          </div>
          <p className="text-2xl font-bold">{notes.length}</p>
          <p className="text-xs text-muted-foreground mt-2">documents shared</p>
        </Card>
        <Card className="glass p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Time today</span>
            <Clock className="w-4 h-4 text-primary" />
          </div>
          <p className="text-2xl font-bold">2h 14m</p>
          <p className="text-xs text-muted-foreground mt-2">12h 30m this week</p>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="glass p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">New Uploads</h3>
            <Link to="/student/lectures" className="text-xs text-primary hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {latest.length === 0 && <p className="text-sm text-muted-foreground">No lectures uploaded yet</p>}
            {latest.map((l) => (
              <Link key={l.id} to={`/student/lectures/${l.id}`} className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary/50 transition group">
                <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center shrink-0">
                  <Play className="w-4 h-4 text-primary-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{l.title}</p>
                  <p className="text-xs text-muted-foreground">{l.subjectName} · {new Date(l.uploadedAt).toLocaleString()}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground" />
              </Link>
            ))}
          </div>
        </Card>

        <Card className="glass p-6">
          <h3 className="font-semibold mb-4">Recent Activity</h3>
          {last ? (
            <div className="text-sm">
              <p className="text-muted-foreground">Watched</p>
              <p className="font-medium">{last.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{new Date(last.watchedAt).toLocaleString()}</p>
            </div>
          ) : <p className="text-sm text-muted-foreground">No activity yet.</p>}
          <h3 className="font-semibold mt-6 mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <Link to="/student/lectures"><Button variant="outline" size="sm" className="w-full justify-start"><Video className="w-4 h-4 mr-2" />Browse lectures</Button></Link>
            <Link to="/student/notes"><Button variant="outline" size="sm" className="w-full justify-start"><FileText className="w-4 h-4 mr-2" />Open notes</Button></Link>
            <Link to="/student/subjects"><Button variant="outline" size="sm" className="w-full justify-start"><BookOpen className="w-4 h-4 mr-2" />My subjects</Button></Link>
          </div>
        </Card>
      </div>

      <Card className="glass p-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-primary" />
          <h3 className="font-semibold">AI-Generated Important Questions</h3>
        </div>
        {importantQs.length === 0 ? (
          <p className="text-sm text-muted-foreground">No questions yet.</p>
        ) : (
          <ul className="space-y-2">
            {importantQs.map((q, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <span className="text-primary font-mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-muted-foreground">{q}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
