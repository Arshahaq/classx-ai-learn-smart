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
import { Sparkles, Upload, Video as VideoIcon, X, FileText } from "lucide-react";
import { saveVideo } from "@/lib/videoStore";
import { extractText } from "@/lib/fileParse";
import { generateStudyMaterial } from "@/lib/aiClient";

function formatBytes(b: number) {
  if (b < 1024) return `${b} B`;
  if (b < 1024 ** 2) return `${(b / 1024).toFixed(1)} KB`;
  if (b < 1024 ** 3) return `${(b / 1024 ** 2).toFixed(1)} MB`;
  return `${(b / 1024 ** 3).toFixed(2)} GB`;
}
function formatDuration(s: number) {
  if (!isFinite(s)) return "—";
  const m = Math.floor(s / 60); const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")} min`;
}

export default function UploadLecture() {
  const [params] = useSearchParams();
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState(params.get("subject") || "");
  const [classGroup, setClassGroup] = useState("CSE-AI");
  const [section, setSection] = useState("A");
  const [semester, setSemester] = useState("II");
  const [datetime, setDatetime] = useState(new Date().toISOString().slice(0, 16));
  const [processing, setProcessing] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [previewURL, setPreviewURL] = useState<string | null>(null);
  const [duration, setDuration] = useState<number>(0);
  const [dragOver, setDragOver] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [transcriptFileName, setTranscriptFileName] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);
  const transcriptRef = useRef<HTMLInputElement>(null);
  const { addLecture } = useData();
  const { user } = useAuth();
  const nav = useNavigate();
  const { toast } = useToast();

  const handleFile = (f: File | null | undefined) => {
    if (!f) return;
    if (!f.type.startsWith("video/")) {
      toast({ title: "Invalid file", description: "Please pick a video file (mp4, webm, mov).", variant: "destructive" });
      return;
    }
    setFile(f);
    if (previewURL) URL.revokeObjectURL(previewURL);
    setPreviewURL(URL.createObjectURL(f));
    if (!title) setTitle(f.name.replace(/\.[^.]+$/, ""));
  };

  const clearFile = () => {
    if (previewURL) URL.revokeObjectURL(previewURL);
    setFile(null); setPreviewURL(null); setDuration(0);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleTranscriptFile = async (f: File | null | undefined) => {
    if (!f) return;
    try {
      const text = await extractText(f);
      setTranscript(text);
      setTranscriptFileName(f.name);
      toast({ title: "Transcript loaded", description: `${text.length.toLocaleString()} characters` });
    } catch (e: any) {
      toast({ title: "Could not read transcript", description: e.message, variant: "destructive" });
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const subj = SUBJECTS.find((s) => s.code === subject);
    if (!title || !subj) { toast({ title: "Fill all fields", variant: "destructive" }); return; }
    if (!file) { toast({ title: "Select a video to upload", variant: "destructive" }); return; }
    if (transcript.trim().length < 30) {
      toast({ title: "Transcript required", description: "Paste or upload a .txt/.pdf transcript so AI can generate real notes.", variant: "destructive" });
      return;
    }

    setProcessing(true);
    try {
      toast({ title: "Generating notes from your transcript…" });
      const ai = await generateStudyMaterial({
        content: transcript, title, subject: subj.name, kind: "lecture",
      });
      const lecture = addLecture({
        title, subjectCode: subj.code, subjectName: subj.name,
        teacher: user?.name || "Teacher",
        uploadedAt: new Date(datetime).toISOString(),
        section, semester, classGroup,
        duration: duration ? formatDuration(duration) : "—",
        aiNotes: ai.summary,
        keyPoints: ai.keyPoints,
        importantQuestions: ai.importantQuestions,
        sourceText: transcript,
      });
      await saveVideo(lecture.id, file);
      toast({ title: "Lecture uploaded ✓", description: "Video saved · AI notes generated from transcript." });
      nav("/teacher");
    } catch (err: any) {
      toast({ title: "Upload failed", description: err?.message ?? "Try again.", variant: "destructive" });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold font-display">Upload Lecture</h1>
        <p className="text-muted-foreground">Upload from your device · AI generates real notes from your transcript</p>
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

          <div>
            <Label>Video file</Label>
            <input ref={inputRef} type="file" accept="video/mp4,video/webm,video/quicktime,video/*" hidden
              onChange={(e) => handleFile(e.target.files?.[0])} />
            {!file ? (
              <div
                onClick={() => inputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files?.[0]); }}
                className={`mt-1.5 border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition ${dragOver ? "border-primary bg-secondary/40" : "border-border hover:border-primary/60 hover:bg-secondary/20"}`}
              >
                <Upload className="w-8 h-8 mx-auto text-muted-foreground" />
                <p className="text-sm mt-2"><span className="text-primary font-medium">Click to browse</span> or drag a video here</p>
                <p className="text-xs text-muted-foreground mt-1">MP4, WebM, MOV — stored on your device</p>
              </div>
            ) : (
              <div className="mt-1.5 rounded-xl border border-border p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center shrink-0">
                    <VideoIcon className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{formatBytes(file.size)} · {duration ? formatDuration(duration) : "loading…"}</p>
                  </div>
                  <Button type="button" variant="ghost" size="icon" onClick={clearFile}><X className="w-4 h-4" /></Button>
                </div>
                {previewURL && (
                  <video src={previewURL} controls className="w-full rounded-lg max-h-64 bg-black"
                    onLoadedMetadata={(e) => setDuration((e.target as HTMLVideoElement).duration)} />
                )}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Lecture transcript <span className="text-destructive">*</span></Label>
              <Button type="button" variant="outline" size="sm" onClick={() => transcriptRef.current?.click()}>
                <FileText className="w-3.5 h-3.5 mr-1.5" /> Upload .txt / .pdf
              </Button>
              <input ref={transcriptRef} type="file" accept=".txt,.pdf,text/plain,application/pdf" hidden
                onChange={(e) => handleTranscriptFile(e.target.files?.[0])} />
            </div>
            <Textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Paste the lecture transcript here, or upload a .txt / .pdf. AI will summarize ONLY this content."
              className="min-h-[140px] font-mono text-xs"
            />
            <p className="text-xs text-muted-foreground">
              {transcriptFileName && <>📎 {transcriptFileName} · </>}
              {transcript.length.toLocaleString()} characters
            </p>
          </div>

          <Button type="submit" disabled={processing} className="w-full bg-gradient-primary border-0">
            {processing ? <><Sparkles className="w-4 h-4 mr-2 animate-pulse" /> AI processing transcript…</> : <><Upload className="w-4 h-4 mr-2" />Upload & Generate Notes</>}
          </Button>
        </form>
      </Card>
    </div>
  );
}
