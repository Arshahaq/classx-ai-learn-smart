import { useData } from "@/context/DataContext";
import { Card } from "@/components/ui/card";
import { History as HIcon } from "lucide-react";

export default function History() {
  const { history } = useData();
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold font-display">History</h1>
        <p className="text-muted-foreground">Lectures watched & notes viewed</p>
      </div>
      {history.length === 0 ? (
        <Card className="glass p-12 text-center text-muted-foreground">No activity yet</Card>
      ) : (
        <Card className="glass divide-y divide-border">
          {history.map((h, i) => (
            <div key={(h.lectureId || h.noteId || i) + h.watchedAt} className="flex items-center gap-4 p-4">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center"><HIcon className="w-4 h-4" /></div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{h.title}</p>
                <p className="text-xs text-muted-foreground">{h.subjectName} · {h.type === "note" ? "Note viewed" : "Lecture watched"}</p>
              </div>
              <p className="text-xs text-muted-foreground whitespace-nowrap">{new Date(h.watchedAt).toLocaleString()}</p>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
