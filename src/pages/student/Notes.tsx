import { Link } from "react-router-dom";
import { useData } from "@/context/DataContext";
import { Card } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function Notes() {
  const { notes } = useData();
  const sorted = [...notes].sort((a, b) => +new Date(b.uploadedAt) - +new Date(a.uploadedAt));
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold font-display">Notes</h1>
        <p className="text-muted-foreground">Notes shared by your teachers</p>
      </div>
      {sorted.length === 0 ? (
        <Card className="glass p-12 text-center text-muted-foreground">No notes available</Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sorted.map((n) => (
            <Link key={n.id} to={`/student/notes/${n.id}`}>
              <Card className="glass p-5 hover:shadow-elegant hover:-translate-y-1 transition group h-full">
                <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center mb-4">
                  <FileText className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-semibold leading-tight">{n.title}</h3>
                <p className="text-xs text-muted-foreground mt-1.5">{n.subjectName}</p>
                <div className="flex justify-between mt-4 text-xs text-muted-foreground">
                  <span>{n.teacher}</span>
                  <span>{new Date(n.uploadedAt).toLocaleDateString()}</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
