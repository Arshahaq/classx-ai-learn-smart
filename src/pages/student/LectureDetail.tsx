import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { useData } from "@/context/DataContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Check, Play, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getVideoURL } from "@/lib/videoStore";

export default function LectureDetail() {
  const { id } = useParams();
  const { lectures, markWatched, history } = useData();
  const { toast } = useToast();
  const lecture = lectures.find((l) => l.id === id);
  const [videoURL, setVideoURL] = useState<string | null>(null);

  useEffect(() => {
    let url: string | null = null;
    if (lecture) {
      getVideoURL(lecture.id).then((u) => { url = u; setVideoURL(u); });
    }
    return () => { if (url) URL.revokeObjectURL(url); };
  }, [lecture?.id]);

  if (!lecture) return <Navigate to="/student/lectures" replace />;
  const watched = history.some((h) => h.lectureId === lecture.id);

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl">
      <Link to="/student/lectures" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to lectures
      </Link>

      <div>
        <p className="text-xs text-primary font-mono">{lecture.subjectCode} · {lecture.subjectName}</p>
        <h1 className="text-3xl font-bold font-display mt-1">{lecture.title}</h1>
        <p className="text-sm text-muted-foreground mt-2">By {lecture.teacher} · {new Date(lecture.uploadedAt).toLocaleString()} · {lecture.duration}</p>
      </div>

      <Card className="glass aspect-video flex items-center justify-center relative overflow-hidden p-0">
        {videoURL ? (
          <video src={videoURL} controls className="w-full h-full bg-black" />
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-primary opacity-30" />
            <div className="relative z-10 text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center mx-auto shadow-elegant">
                <Play className="w-8 h-8 text-primary-foreground ml-1" />
              </div>
              <p className="mt-4 text-sm text-muted-foreground">No video file attached</p>
            </div>
          </>
        )}
      </Card>

      <div className="flex justify-end">
        <Button onClick={() => { markWatched(lecture); toast({ title: watched ? "Already marked" : "Marked as watched ✓" }); }} className="bg-gradient-primary border-0">
          <Check className="w-4 h-4 mr-2" /> {watched ? "Watched" : "Mark as Watched"}
        </Button>
      </div>

      <Card className="glass p-6">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-primary" />
          <h3 className="font-semibold">AI-Generated Notes</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{lecture.aiNotes}</p>
      </Card>

      <div className="grid md:grid-cols-2 gap-5">
        <Card className="glass p-6">
          <h3 className="font-semibold mb-3">Key Points</h3>
          <ul className="space-y-2 text-sm">
            {lecture.keyPoints.map((k, i) => (
              <li key={i} className="flex gap-2"><span className="text-primary">•</span><span className="text-muted-foreground">{k}</span></li>
            ))}
          </ul>
        </Card>
        <Card className="glass p-6">
          <h3 className="font-semibold mb-3">Important Questions</h3>
          <ol className="space-y-2 text-sm">
            {lecture.importantQuestions.map((q, i) => (
              <li key={i} className="flex gap-2"><span className="text-primary font-mono">{i + 1}.</span><span className="text-muted-foreground">{q}</span></li>
            ))}
          </ol>
        </Card>
      </div>
    </div>
  );
}
