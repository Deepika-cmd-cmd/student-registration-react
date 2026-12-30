import { useEffect, useMemo, useState } from "react";
import StudentForm from "./components/StudentForm";
import SearchBar from "./components/SearchBar";
import StudentTable from "./components/StudentTable";

const STORAGE_KEY = "module02_students_v1";

export default function App() {
const [students, setStudents] = useState(() => {
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
} catch {
  return [];
}
});
const [searchQuery, setSearchQuery] = useState("");
const [editingStudent, setEditingStudent] = useState(null);

useEffect(() => {
localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}, [students]);

const handleSaveStudent = (studentData) => {
if (editingStudent) {
  setStudents((prev) =>
    prev.map((item) => (item.id === studentData.id ? studentData : item))
  );
  setEditingStudent(null);
} else {
  setStudents((prev) => [studentData, ...prev]);
}
};

const handleDeleteStudent = (id) => {
setStudents((prev) => prev.filter((item) => item.id !== id));
if (editingStudent?.id === id) setEditingStudent(null);
};

const filteredStudents = useMemo(() => {
const q = searchQuery.trim().toLowerCase();
if (!q) return students;
return students.filter(
  (s) =>
    s.name.toLowerCase().includes(q) ||
    s.regNo.toLowerCase().includes(q) ||
    s.department.toLowerCase().includes(q)
);
}, [students, searchQuery]);

return (
<main className="container">
  <header className="header">
    <h1>Student Registration & Management</h1>
    <p>Module 02 — React CRUD, Validation & Real-Time Search</p>
  </header>

  <StudentForm
    editingStudent={editingStudent}
    onSave={handleSaveStudent}
    onCancel={() => setEditingStudent(null)}
  />

  <SearchBar
    searchQuery={searchQuery}
    onSearchChange={setSearchQuery}
    totalCount={filteredStudents.length}
  />

  <StudentTable
    students={filteredStudents}
    onEdit={setEditingStudent}
    onDelete={handleDeleteStudent}
  />
</main>
);
}
