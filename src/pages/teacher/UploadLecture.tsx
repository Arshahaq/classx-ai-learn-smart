import { useRef, useState } from "react";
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
import { Sparkles, Upload, Video as VideoIcon, X } from "lucide-react";
import { saveVideo } from "@/lib/videoStore";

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
  const inputRef = useRef<HTMLInputElement>(null);
  const { addLecture } = useData();
  const { user } = useAuth();
  const nav = useNavigate();
  const { toast } = useToast();

  const handleFile = (f: File | null | undefined) => {
    if (!f) return;
    if (!f.type.startsWith("video/")) {
      toast({ title: "Invalid file", description: "Please pick a video file.", variant: "destructive" });
      return;
    }
    setFile(f);
    if (previewURL) URL.revokeObjectURL(previewURL);
    const url = URL.createObjectURL(f);
    setPreviewURL(url);
    if (!title) setTitle(f.name.replace(/\.[^.]+$/, ""));
  };

  const clearFile = () => {
    if (previewURL) URL.revokeObjectURL(previewURL);
    setFile(null); setPreviewURL(null); setDuration(0);
    if (inputRef.current) inputRef.current.value = "";
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const subj = SUBJECTS.find((s) => s.code === subject);
    if (!title || !subj) { toast({ title: "Fill all fields", variant: "destructive" }); return; }
    if (!file) { toast({ title: "Select a video to upload", variant: "destructive" }); return; }

    setProcessing(true);
    try {
      const lecture = addLecture({
        title, subjectCode: subj.code, subjectName: subj.name,
        teacher: user?.name || "Teacher",
        uploadedAt: new Date(datetime).toISOString(),
        section, semester, classGroup,
        duration: duration ? formatDuration(duration) : undefined,
      });
      await saveVideo(lecture.id, file);
      // Simulate AI processing
      await new Promise((r) => setTimeout(r, 1200));
      toast({ title: "Lecture uploaded ✓", description: "Video saved locally · AI notes generated." });
      nav("/teacher");
    } catch (err: any) {
      toast({ title: "Upload failed", description: err?.message ?? "Try a smaller file.", variant: "destructive" });
      setProcessing(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold font-display">Upload Lecture</h1>
        <p className="text-muted-foreground">Upload from your device · AI auto-generates notes</p>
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
            <input
              ref={inputRef}
              type="file"
              accept="video/*"
              hidden
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            {!file ? (
              <div
                onClick={() => inputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault(); setDragOver(false);
                  handleFile(e.dataTransfer.files?.[0]);
                }}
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
                  <video
                    src={previewURL}
                    controls
                    className="w-full rounded-lg max-h-64 bg-black"
                    onLoadedMetadata={(e) => setDuration((e.target as HTMLVideoElement).duration)}
                  />
                )}
              </div>
            )}
          </div>

          <Button type="submit" disabled={processing} className="w-full bg-gradient-primary border-0">
            {processing ? <><Sparkles className="w-4 h-4 mr-2 animate-pulse" /> AI processing…</> : <><Upload className="w-4 h-4 mr-2" />Upload & Generate Notes</>}
          </Button>
        </form>
      </Card>
    </div>
  );
}
