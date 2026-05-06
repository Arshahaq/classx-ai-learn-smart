import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { LayoutDashboard, BookOpen, Video, FileText, History, Sparkles } from "lucide-react";
import StudentOverview from "./student/Overview";
import StudentSubjects from "./student/Subjects";
import StudentLectures from "./student/Lectures";
import StudentLectureDetail from "./student/LectureDetail";
import StudentNotes from "./student/Notes";
import StudentNoteDetail from "./student/NoteDetail";
import StudentHistory from "./student/History";
import ClassxAI from "./student/ClassxAI";

const items = [
  { to: "/student", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/student/subjects", label: "Subjects", icon: BookOpen },
  { to: "/student/lectures", label: "Lectures", icon: Video },
  { to: "/student/notes", label: "Notes", icon: FileText },
  { to: "/student/ai", label: "CLASSx AI", icon: Sparkles },
  { to: "/student/history", label: "History", icon: History },
];

export default function Student() {
  return (
    <DashboardLayout role="student" items={items}>
      <Routes>
        <Route index element={<StudentOverview />} />
        <Route path="subjects" element={<StudentSubjects />} />
        <Route path="lectures" element={<StudentLectures />} />
        <Route path="lectures/:id" element={<StudentLectureDetail />} />
        <Route path="notes" element={<StudentNotes />} />
        <Route path="notes/:id" element={<StudentNoteDetail />} />
        <Route path="ai" element={<ClassxAI />} />
        <Route path="history" element={<StudentHistory />} />
        <Route path="*" element={<Navigate to="/student" replace />} />
      </Routes>
    </DashboardLayout>
  );
}
