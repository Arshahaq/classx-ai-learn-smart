import { useEffect, useRef, useState } from "react";
import { useData } from "@/context/DataContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Send, Bot, User as UserIcon } from "lucide-react";
import { CHAT_URL } from "@/lib/aiClient";
import { useToast } from "@/hooks/use-toast";

interface Msg { role: "user" | "assistant"; content: string }

export default function ClassxAI() {
  const { lectures, notes } = useData();
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "👋 Hi! I'm **CLASSx AI**, your study buddy. Ask me anything about your lectures or notes — concepts, summaries, doubts, exam prep." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const buildContext = () => {
    const parts: string[] = [];
    lectures.slice(0, 8).forEach((l) => {
      parts.push(`[LECTURE] ${l.title} (${l.subjectName})\nSummary: ${l.aiNotes}\nKey points: ${l.keyPoints.join("; ")}\n${l.sourceText ? "Transcript excerpt: " + l.sourceText.slice(0, 1500) : ""}`);
    });
    notes.slice(0, 8).forEach((n) => {
      parts.push(`[NOTES] ${n.title} (${n.subjectName})\nSummary: ${n.content}\nKey points: ${n.highlights.join("; ")}\n${n.sourceText ? "Source excerpt: " + n.sourceText.slice(0, 1500) : ""}`);
    });
    return parts.join("\n\n---\n\n");
  };

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const userMsg: Msg = { role: "user", content: text };
    const next = [...messages, userMsg];
    setMessages(next);
    setLoading(true);

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: next.map((m) => ({ role: m.role, content: m.content })),
          context: buildContext(),
        }),
      });
      if (resp.status === 429) { toast({ title: "Rate limit, try again shortly", variant: "destructive" }); setLoading(false); return; }
      if (resp.status === 402) { toast({ title: "AI credits exhausted", description: "Add funds in Workspace > Usage", variant: "destructive" }); setLoading(false); return; }
      if (!resp.ok || !resp.body) throw new Error("Stream failed");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buf = ""; let done = false; let acc = "";
      setMessages((p) => [...p, { role: "assistant", content: "" }]);

      while (!done) {
        const { done: d, value } = await reader.read();
        if (d) break;
        buf += decoder.decode(value, { stream: true });
        let nl: number;
        while ((nl = buf.indexOf("\n")) !== -1) {
          let line = buf.slice(0, nl); buf = buf.slice(nl + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const j = line.slice(6).trim();
          if (j === "[DONE]") { done = true; break; }
          try {
            const p = JSON.parse(j);
            const c = p.choices?.[0]?.delta?.content;
            if (c) { acc += c; setMessages((prev) => prev.map((m, i) => i === prev.length - 1 ? { ...m, content: acc } : m)); }
          } catch { buf = line + "\n" + buf; break; }
        }
      }
    } catch (e: any) {
      toast({ title: "Chat error", description: e.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] md:h-[calc(100vh-5rem)] animate-fade-in">
      <div className="mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-display">CLASSx AI</h1>
            <p className="text-xs text-muted-foreground">Grounded in your {lectures.length} lecture(s) & {notes.length} note(s)</p>
          </div>
        </div>
      </div>

      <Card className="glass flex-1 flex flex-col overflow-hidden p-0">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
              {m.role === "assistant" && (
                <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-primary-foreground" />
                </div>
              )}
              <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-wrap leading-relaxed ${
                m.role === "user" ? "bg-gradient-primary text-primary-foreground" : "bg-secondary"
              }`}>
                {m.content || (loading ? "…" : "")}
              </div>
              {m.role === "user" && (
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <UserIcon className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="border-t border-border p-3 flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder="Ask about your lectures or notes…"
            disabled={loading}
          />
          <Button onClick={send} disabled={loading || !input.trim()} className="bg-gradient-primary border-0">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
