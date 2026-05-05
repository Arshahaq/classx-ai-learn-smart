import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export interface Lecture {
  id: string;
  title: string;
  subjectCode: string;
  subjectName: string;
  teacher: string;
  uploadedAt: string;
  duration: string;
  section: string;
  semester: string;
  classGroup: string;
  aiNotes: string;
  keyPoints: string[];
  importantQuestions: string[];
}

export interface Note {
  id: string;
  title: string;
  subjectCode: string;
  subjectName: string;
  teacher: string;
  uploadedAt: string;
  content: string;
  highlights: string[];
}

export interface HistoryItem {
  lectureId: string;
  title: string;
  subjectName: string;
  watchedAt: string;
}

interface DataCtx {
  lectures: Lecture[];
  notes: Note[];
  history: HistoryItem[];
  addLecture: (l: Omit<Lecture, "id" | "aiNotes" | "keyPoints" | "importantQuestions" | "duration"> & { duration?: string }) => Lecture;
  addNote: (n: Omit<Note, "id" | "content" | "highlights">) => Note;
  markWatched: (lecture: Lecture) => void;
}

const Ctx = createContext<DataCtx | null>(null);

const seed = (): { lectures: Lecture[]; notes: Note[] } => {
  const now = Date.now();
  const lectures: Lecture[] = [
    mkLecture("Introduction to Neural Networks", "1BAIA203", "Introduction to AI & Applications", "Aish", new Date(now - 1000 * 60 * 60 * 3).toISOString()),
    mkLecture("Newton-Raphson Method", "1BMATS201", "Numerical Methods", "Aish", new Date(now - 1000 * 60 * 60 * 26).toISOString()),
    mkLecture("Python Decorators Deep Dive", "1BPLC205B", "Python Programming", "Aish", new Date(now - 1000 * 60 * 60 * 50).toISOString()),
  ];
  const notes: Note[] = [
    mkNote("AI Fundamentals — Cheat Sheet", "1BAIA203", "Introduction to AI & Applications", "Aish", new Date(now - 1000 * 60 * 60 * 5).toISOString()),
    mkNote("Numerical Methods Formula Pack", "1BMATS201", "Numerical Methods", "Aish", new Date(now - 1000 * 60 * 60 * 28).toISOString()),
  ];
  return { lectures, notes };
};

function mkLecture(title: string, subjectCode: string, subjectName: string, teacher: string, uploadedAt: string): Lecture {
  return {
    id: crypto.randomUUID(),
    title, subjectCode, subjectName, teacher, uploadedAt,
    duration: `${20 + Math.floor(Math.random() * 40)} min`,
    section: "A", semester: "II", classGroup: "CSE-AI",
    ...generateAI(title, subjectName),
  };
}
function mkNote(title: string, subjectCode: string, subjectName: string, teacher: string, uploadedAt: string): Note {
  return {
    id: crypto.randomUUID(), title, subjectCode, subjectName, teacher, uploadedAt,
    content: `These notes provide a comprehensive overview of ${title}. They cover foundational concepts, worked examples, and practice problems aligned with the ${subjectName} syllabus.`,
    highlights: [
      `Core principles of ${subjectName}`,
      "Step-by-step worked examples",
      "Quick-revision summary table",
      "Practice questions with hints",
    ],
  };
}

function generateAI(title: string, subjectName: string) {
  return {
    aiNotes: `AI Summary: This lecture on "${title}" introduces the foundational concepts within ${subjectName}. The instructor walks through the underlying theory, demonstrates real-world applications, and concludes with worked examples to reinforce the material.`,
    keyPoints: [
      `Definition and scope of ${title}`,
      `Why ${title} matters in ${subjectName}`,
      "Step-by-step walkthrough of the core algorithm",
      "Common pitfalls and how to avoid them",
      "Practical example with full solution",
    ],
    importantQuestions: [
      `Explain ${title} with a real-world example.`,
      `Compare ${title} with one alternative approach.`,
      `Derive the key formula discussed in this lecture.`,
      `What are the limitations of ${title}?`,
    ],
  };
}

const LKEY = "classx_lectures", NKEY = "classx_notes", HKEY = "classx_history";

export function DataProvider({ children }: { children: ReactNode }) {
  const [lectures, setLectures] = useState<Lecture[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const lr = localStorage.getItem(LKEY);
    const nr = localStorage.getItem(NKEY);
    const hr = localStorage.getItem(HKEY);
    if (lr && nr) {
      setLectures(JSON.parse(lr));
      setNotes(JSON.parse(nr));
    } else {
      const s = seed();
      setLectures(s.lectures); setNotes(s.notes);
      localStorage.setItem(LKEY, JSON.stringify(s.lectures));
      localStorage.setItem(NKEY, JSON.stringify(s.notes));
    }
    if (hr) setHistory(JSON.parse(hr));
  }, []);

  const persist = <T,>(k: string, v: T) => localStorage.setItem(k, JSON.stringify(v));

  const addLecture: DataCtx["addLecture"] = (l) => {
    const lect: Lecture = {
      id: crypto.randomUUID(),
      duration: l.duration ?? `${20 + Math.floor(Math.random() * 40)} min`,
      ...l,
      ...generateAI(l.title, l.subjectName),
    } as Lecture;
    const next = [lect, ...lectures];
    setLectures(next); persist(LKEY, next);
    return lect;
  };

  const addNote: DataCtx["addNote"] = (n) => {
    const nt: Note = {
      id: crypto.randomUUID(),
      ...n,
      content: `These notes provide a comprehensive overview of ${n.title}. They cover foundational concepts and examples aligned with ${n.subjectName}.`,
      highlights: [
        `Core ideas in ${n.title}`,
        "Worked examples and shortcuts",
        "Quick revision summary",
        "Practice questions",
      ],
    };
    const next = [nt, ...notes];
    setNotes(next); persist(NKEY, next);
    return nt;
  };

  const markWatched = (lecture: Lecture) => {
    if (history.some((h) => h.lectureId === lecture.id)) return;
    const item: HistoryItem = {
      lectureId: lecture.id, title: lecture.title,
      subjectName: lecture.subjectName, watchedAt: new Date().toISOString(),
    };
    const next = [item, ...history];
    setHistory(next); persist(HKEY, next);
  };

  return (
    <Ctx.Provider value={{ lectures, notes, history, addLecture, addNote, markWatched }}>
      {children}
    </Ctx.Provider>
  );
}

export const useData = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useData outside provider");
  return c;
};
