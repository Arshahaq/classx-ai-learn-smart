import { useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useData } from "@/context/DataContext";
import { useAuth } from "@/context/AuthContext";
import { SUBJECTS } from "@/lib/constants";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { FileText, Upload, Sparkles, X } from "lucide-react";
import { extractText } from "@/lib/fileParse";
import { generateStudyMaterial } from "@/lib/aiClient";

export default function UploadNotes() {
  const [params] = useSearchParams();
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState(params.get("subject") || "");
  const [classGroup, setClassGroup] = useState("CSE-AI");
  const [section, setSection] = useState("A");
  const [semester, setSemester] = useState("II");
  const [datetime, setDatetime] = useState(new Date().toISOString().slice(0, 16));
  const [text, setText] = useState("");
  const [fileName, setFileName] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [processing, setProcessing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { addNote } = useData();
  const { user } = useAuth();
  const nav = useNavigate();
  const { toast } = useToast();

  const handleFile = async (f: File | null | undefined) => {
    if (!f) return;
    try {
      const t = await extractText(f);
      setText(t); setFileName(f.name);
      if (!title) setTitle(f.name.replace(/\.[^.]+$/, ""));
      toast({ title: "File parsed", description: `${t.length.toLocaleString()} characters extracted` });
    } catch (e: any) {
      toast({ title: "Could not read file", description: e.message, variant: "destructive" });
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const subj = SUBJECTS.find((s) => s.code === subject);
    if (!title || !subj) { toast({ title: "Fill all fields", variant: "destructive" }); return; }
    if (text.trim().length < 30) { toast({ title: "Add notes content", description: "Upload a PDF/TXT or paste text.", variant: "destructive" }); return; }
    setProcessing(true);
    try {
      const ai = await generateStudyMaterial({ content: text, title, subject: subj.name, kind: "notes" });
      addNote({
        title, subjectCode: subj.code, subjectName: subj.name,
        teacher: user?.name || "Teacher",
        uploadedAt: new Date(datetime).toISOString(),
        content: ai.summary,
        highlights: ai.keyPoints,
        importantQuestions: ai.importantQuestions,
        sourceText: text,
      });
      toast({ title: "Notes uploaded ✓", description: "AI summary generated from your file." });
      nav("/teacher");
    } catch (err: any) {
      toast({ title: "Failed", description: err?.message, variant: "destructive" });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold font-display">Upload Notes</h1>
        <p className="text-muted-foreground">PDF or TXT · AI summarizes the actual content</p>
      </div>
      <Card className="glass p-6">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <Label>Title</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Chapter 3 — Summary" className="mt-1.5" />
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

          <div>
            <Label>Notes file (PDF or TXT)</Label>
            <input ref={inputRef} type="file" accept=".pdf,.txt,application/pdf,text/plain" hidden
              onChange={(e) => handleFile(e.target.files?.[0])} />
            <div
              onClick={() => inputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files?.[0]); }}
              className={`mt-1.5 border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition ${dragOver ? "border-primary bg-secondary/40" : "border-border hover:border-primary/60 hover:bg-secondary/20"}`}
            >
              <FileText className="w-8 h-8 mx-auto text-muted-foreground" />
              <p className="text-sm mt-2"><span className="text-primary font-medium">Click to browse</span> or drag a PDF/TXT here</p>
              {fileName && (
                <p className="text-xs text-primary mt-2 inline-flex items-center gap-1">
                  📎 {fileName}
                  <button type="button" onClick={(e) => { e.stopPropagation(); setText(""); setFileName(""); }}>
                    <X className="w-3 h-3" />
                  </button>
                </p>
              )}
            </div>
          </div>

          <div>
            <Label>Extracted text (editable)</Label>
            <Textarea value={text} onChange={(e) => setText(e.target.value)} className="min-h-[120px] font-mono text-xs mt-1.5"
              placeholder="Or paste notes content directly here…" />
            <p className="text-xs text-muted-foreground mt-1">{text.length.toLocaleString()} characters</p>
          </div>

          <Button type="submit" disabled={processing} className="w-full bg-gradient-primary border-0">
            {processing ? <><Sparkles className="w-4 h-4 mr-2 animate-pulse" /> AI summarizing…</> : <><Upload className="w-4 h-4 mr-2" /> Upload & Summarize</>}
          </Button>
        </form>
      </Card>
    </div>
  );
}
