import { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { useData } from "@/context/DataContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function NoteDetail() {
  const { id } = useParams();
  const { notes, markNoteViewed } = useData();
  const { toast } = useToast();
  const note = notes.find((n) => n.id === id);
  useEffect(() => { if (note) markNoteViewed(note); }, [note?.id]);
  if (!note) return <Navigate to="/student/notes" replace />;

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <Link to="/student/notes" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to notes
      </Link>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-primary font-mono">{note.subjectCode} · {note.subjectName}</p>
          <h1 className="text-3xl font-bold font-display mt-1">{note.title}</h1>
          <p className="text-sm text-muted-foreground mt-2">By {note.teacher} · {new Date(note.uploadedAt).toLocaleDateString()}</p>
        </div>
        <Button onClick={() => toast({ title: "Download started (demo)" })} className="bg-gradient-primary border-0">
          <Download className="w-4 h-4 mr-2" /> PDF
        </Button>
      </div>

      <Card className="glass p-6">
        <h3 className="font-semibold mb-3">Content</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{note.content}</p>
      </Card>
      <Card className="glass p-6">
        <h3 className="font-semibold mb-3">Key Highlights</h3>
        <ul className="space-y-2 text-sm">
          {note.highlights.map((h, i) => (
            <li key={i} className="flex gap-2"><span className="text-primary">•</span><span className="text-muted-foreground">{h}</span></li>
          ))}
        </ul>
      </Card>
      {note.importantQuestions && note.importantQuestions.length > 0 && (
        <Card className="glass p-6">
          <h3 className="font-semibold mb-3">Important Questions</h3>
          <ol className="space-y-2 text-sm">
            {note.importantQuestions.map((q, i) => (
              <li key={i} className="flex gap-2"><span className="text-primary font-mono">{i + 1}.</span><span className="text-muted-foreground">{q}</span></li>
            ))}
          </ol>
        </Card>
      )}
    </div>
  );
}
