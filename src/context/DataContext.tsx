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
  sourceText?: string; // raw transcript used by AI
}

export interface Note {
  id: string;
  title: string;
  subjectCode: string;
  subjectName: string;
  teacher: string;
  uploadedAt: string;
  content: string;        // AI summary
  highlights: string[];   // AI key points
  importantQuestions?: string[];
  sourceText?: string;    // raw extracted text
}

export interface HistoryItem {
  lectureId?: string;
  noteId?: string;
  type: "lecture" | "note";
  title: string;
  subjectName: string;
  watchedAt: string;
}

interface AddLectureInput {
  title: string; subjectCode: string; subjectName: string; teacher: string;
  uploadedAt: string; duration: string; section: string; semester: string; classGroup: string;
  aiNotes: string; keyPoints: string[]; importantQuestions: string[]; sourceText?: string;
}
interface AddNoteInput {
  title: string; subjectCode: string; subjectName: string; teacher: string;
  uploadedAt: string; content: string; highlights: string[]; importantQuestions?: string[]; sourceText?: string;
}

interface DataCtx {
  lectures: Lecture[];
  notes: Note[];
  history: HistoryItem[];
  addLecture: (l: AddLectureInput) => Lecture;
  addNote: (n: AddNoteInput) => Note;
  markWatched: (lecture: Lecture) => void;
  markNoteViewed: (note: Note) => void;
}

const Ctx = createContext<DataCtx | null>(null);
const LKEY = "classx_lectures_v2", NKEY = "classx_notes_v2", HKEY = "classx_history_v2";

export function DataProvider({ children }: { children: ReactNode }) {
  const [lectures, setLectures] = useState<Lecture[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const lr = localStorage.getItem(LKEY);
    const nr = localStorage.getItem(NKEY);
    const hr = localStorage.getItem(HKEY);
    if (lr) setLectures(JSON.parse(lr));
    if (nr) setNotes(JSON.parse(nr));
    if (hr) setHistory(JSON.parse(hr));
  }, []);

  const persist = <T,>(k: string, v: T) => localStorage.setItem(k, JSON.stringify(v));

  const addLecture: DataCtx["addLecture"] = (l) => {
    const lect: Lecture = { id: crypto.randomUUID(), ...l };
    const next = [lect, ...lectures];
    setLectures(next); persist(LKEY, next);
    return lect;
  };

  const addNote: DataCtx["addNote"] = (n) => {
    const nt: Note = { id: crypto.randomUUID(), ...n };
    const next = [nt, ...notes];
    setNotes(next); persist(NKEY, next);
    return nt;
  };

  const markWatched = (lecture: Lecture) => {
    if (history.some((h) => h.lectureId === lecture.id)) return;
    const item: HistoryItem = {
      lectureId: lecture.id, type: "lecture", title: lecture.title,
      subjectName: lecture.subjectName, watchedAt: new Date().toISOString(),
    };
    const next = [item, ...history];
    setHistory(next); persist(HKEY, next);
  };

  const markNoteViewed = (note: Note) => {
    if (history.some((h) => h.noteId === note.id)) return;
    const item: HistoryItem = {
      noteId: note.id, type: "note", title: note.title,
      subjectName: note.subjectName, watchedAt: new Date().toISOString(),
    };
    const next = [item, ...history];
    setHistory(next); persist(HKEY, next);
  };

  return (
    <Ctx.Provider value={{ lectures, notes, history, addLecture, addNote, markWatched, markNoteViewed }}>
      {children}
    </Ctx.Provider>
  );
}

export const useData = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useData outside provider");
  return c;
};
