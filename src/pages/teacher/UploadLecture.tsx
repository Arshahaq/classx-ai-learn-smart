import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useData } from "@/context/DataContext";
import { useAuth } from "@/context/AuthContext";
import { SUBJECTS } from "@/lib/constants";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Upload } from "lucide-react";

export default function UploadLecture() {
  const [params] = useSearchParams();
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState(params.get("subject") || "");
  const [classGroup, setClassGroup] = useState("CSE-AI");
  const [section, setSection] = useState("A");
  const [semester, setSemester] = useState("II");
  const [datetime, setDatetime] = useState(new Date().toISOString().slice(0, 16));
  const [processing, setProcessing] = useState(false);
  const { addLecture } = useData();
  const { user } = useAuth();
  const nav = useNavigate();
  const { toast } = useToast();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subj = SUBJECTS.find((s) => s.code === subject);
    if (!title || !subj) { toast({ title: "Fill all fields", variant: "destructive" }); return; }
    setProcessing(true);
    setTimeout(() => {
      addLecture({
        title, subjectCode: subj.code, subjectName: subj.name,
        teacher: user?.name || "Teacher",
        uploadedAt: new Date(datetime).toISOString(),
        section, semester, classGroup,
      });
      toast({ title: "Lecture uploaded ✓", description: "AI notes generated successfully." });
      nav("/teacher");
    }, 1600);
  };

  return (
    <div className="max-w-2xl space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold font-display">Upload Lecture</h1>
        <p className="text-muted-foreground">AI will auto-generate notes, key points & questions</p>
      </div>
      <Card className="glass p-6">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <Label>Title</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Backpropagation explained" className="mt-1.5" />
          </div>
          <div>
            <Label>Subject</Label>
            <Select value={subject} onValueChange={setSubject}>
              <SelectTrigger className="mt-1.5"><SelectValue placeholder="Choose subject" /></SelectTrigger>
              <SelectContent>{SUBJECTS.map((s) => <SelectItem key={s.code} value={s.code}>{s.code} — {s.name}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div><Label>Class</Label><Input value={classGroup} onChange={(e) => setClassGroup(e.target.value)} className="mt-1.5" /></div>
            <div><Label>Section</Label><Input value={section} onChange={(e) => setSection(e.target.value)} className="mt-1.5" /></div>
            <div><Label>Semester</Label><Input value={semester} onChange={(e) => setSemester(e.target.value)} className="mt-1.5" /></div>
          </div>
          <div>
            <Label>Date & Time</Label>
            <Input type="datetime-local" value={datetime} onChange={(e) => setDatetime(e.target.value)} className="mt-1.5" />
          </div>
          <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
            <Upload className="w-8 h-8 mx-auto text-muted-foreground" />
            <p className="text-sm text-muted-foreground mt-2">Drop video here (demo — file optional)</p>
          </div>
          <Button type="submit" disabled={processing} className="w-full bg-gradient-primary border-0">
            {processing ? <><Sparkles className="w-4 h-4 mr-2 animate-pulse" /> AI processing…</> : <><Upload className="w-4 h-4 mr-2" />Upload & Generate Notes</>}
          </Button>
        </form>
      </Card>
    </div>
  );
}
