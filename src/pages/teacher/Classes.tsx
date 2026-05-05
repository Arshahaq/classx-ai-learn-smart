import { Link } from "react-router-dom";
import { SUBJECTS } from "@/lib/constants";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useData } from "@/context/DataContext";
import { BookOpen, Upload, FileText } from "lucide-react";

export default function Classes() {
  const { lectures, notes } = useData();
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold font-display">Classes</h1>
        <p className="text-muted-foreground">Subjects you teach</p>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        {SUBJECTS.map((s) => {
          const lc = lectures.filter((l) => l.subjectCode === s.code).length;
          const nc = notes.filter((n) => n.subjectCode === s.code).length;
          return (
            <Card key={s.code} className="glass p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-mono text-primary">{s.code}</p>
                  <h3 className="font-semibold">{s.name}</h3>
                  <div className="flex gap-3 mt-1 text-xs text-muted-foreground">
                    <span>{lc} lectures</span><span>·</span><span>{nc} notes</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-5">
                <Link to={`/teacher/upload-lecture?subject=${s.code}`} className="flex-1">
                  <Button size="sm" className="w-full bg-gradient-primary border-0"><Upload className="w-3.5 h-3.5 mr-1.5" />Lecture</Button>
                </Link>
                <Link to={`/teacher/upload-notes?subject=${s.code}`} className="flex-1">
                  <Button size="sm" variant="outline" className="w-full"><FileText className="w-3.5 h-3.5 mr-1.5" />Notes</Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
