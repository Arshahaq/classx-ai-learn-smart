import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { LayoutDashboard, BookOpen, Video, FileText } from "lucide-react";
import TeacherOverview from "./teacher/Overview";
import TeacherClasses from "./teacher/Classes";
import TeacherUploadLecture from "./teacher/UploadLecture";
import TeacherUploadNotes from "./teacher/UploadNotes";

const items = [
  { to: "/teacher", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/teacher/classes", label: "Classes", icon: BookOpen },
  { to: "/teacher/upload-lecture", label: "Upload Lecture", icon: Video },
  { to: "/teacher/upload-notes", label: "Upload Notes", icon: FileText },
];

export default function Teacher() {
  return (
    <DashboardLayout role="teacher" items={items}>
      <Routes>
        <Route index element={<TeacherOverview />} />
        <Route path="classes" element={<TeacherClasses />} />
        <Route path="upload-lecture" element={<TeacherUploadLecture />} />
        <Route path="upload-notes" element={<TeacherUploadNotes />} />
        <Route path="*" element={<Navigate to="/teacher" replace />} />
      </Routes>
    </DashboardLayout>
  );
}
