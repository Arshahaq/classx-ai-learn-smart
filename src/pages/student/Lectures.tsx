import { Link } from "react-router-dom";
import { useData } from "@/context/DataContext";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Clock } from "lucide-react";

export default function Lectures() {
  const { lectures, history } = useData();
  const sorted = [...lectures].sort((a, b) => +new Date(b.uploadedAt) - +new Date(a.uploadedAt));
  const isWatched = (id: string) => history.some((h) => h.lectureId === id);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold font-display">Lectures</h1>
        <p className="text-muted-foreground">All lectures, sorted by latest</p>
      </div>
      {sorted.length === 0 ? (
        <Card className="glass p-12 text-center text-muted-foreground">No lectures uploaded yet</Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sorted.map((l) => (
            <Link key={l.id} to={`/student/lectures/${l.id}`}>
              <Card className="glass p-5 hover:shadow-elegant hover:-translate-y-1 transition group h-full">
                <div className="aspect-video rounded-xl bg-gradient-primary opacity-90 flex items-center justify-center mb-4 group-hover:scale-[1.02] transition">
                  <Play className="w-10 h-10 text-primary-foreground" />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold leading-tight">{l.title}</h3>
                  {isWatched(l.id) ? <Badge variant="secondary" className="shrink-0">Watched</Badge> : <Badge className="bg-gradient-primary border-0 shrink-0">New</Badge>}
                </div>
                <p className="text-xs text-muted-foreground mt-1.5">{l.subjectName}</p>
                <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
                  <span>{l.teacher}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{l.duration}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">{new Date(l.uploadedAt).toLocaleString()}</p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
