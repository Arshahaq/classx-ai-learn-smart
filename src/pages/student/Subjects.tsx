import { SUBJECTS } from "@/lib/constants";
import { Card } from "@/components/ui/card";
import { useData } from "@/context/DataContext";
import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export default function Subjects() {
  const { lectures, notes } = useData();
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold font-display">Subjects</h1>
        <p className="text-muted-foreground">Your enrolled courses this semester</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SUBJECTS.map((s) => {
          const lc = lectures.filter((l) => l.subjectCode === s.code).length;
          const nc = notes.filter((n) => n.subjectCode === s.code).length;
          return (
            <Link key={s.code} to="/student/lectures">
              <Card className="glass p-6 hover:shadow-elegant hover:-translate-y-1 transition-all group cursor-pointer">
                <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition">
                  <BookOpen className="w-5 h-5 text-primary-foreground" />
                </div>
                <p className="text-xs text-muted-foreground font-mono">{s.code}</p>
                <h3 className="font-semibold mt-1">{s.name}</h3>
                <div className="flex gap-4 mt-4 text-xs text-muted-foreground">
                  <span>{lc} lectures</span>
                  <span>{nc} notes</span>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
