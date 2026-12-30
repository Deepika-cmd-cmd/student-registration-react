import { useEffect, useState } from "react";

const INITIAL_FORM = { regNo: "", name: "", department: "CSE", email: "", phone: "" };

export default function StudentForm({ editingStudent, onSave, onCancel }) {
const [form, setForm] = useState(INITIAL_FORM);
const [errors, setErrors] = useState({});

useEffect(() => {
setForm(editingStudent || INITIAL_FORM);
setErrors({});
}, [editingStudent]);

const validate = () => {
const next = {};
if (!form.regNo.trim()) next.regNo = "Register number is required";
if (!form.name.trim()) next.name = "Student name is required";
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Valid email required";
if (!/^\d{10}$/.test(form.phone.trim())) next.phone = "10-digit phone required";
setErrors(next);
return Object.keys(next).length === 0;
};

const handleSubmit = (e) => {
e.preventDefault();
if (!validate()) return;
onSave({ ...form, id: editingStudent ? editingStudent.id : crypto.randomUUID() });
if (!editingStudent) setForm(INITIAL_FORM);
};

return (
<form className="card form-grid" onSubmit={handleSubmit} noValidate>
  <h2>{editingStudent ? "Edit Student Record" : "Register New Student"}</h2>
  <div className="field">
    <label>Register Number</label>
    <input value={form.regNo} onChange={(e) => setForm({ ...form, regNo: e.target.value })} placeholder="244115104027" />
    {errors.regNo && <span className="error">{errors.regNo}</span>}
  </div>
  <div className="field">
    <label>Full Name</label>
    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Student name" />
    {errors.name && <span className="error">{errors.name}</span>}
  </div>
  <div className="field">
    <label>Department</label>
    <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
      <option value="CSE">CSE</option>
      <option value="IT">IT</option>
      <option value="ECE">ECE</option>
      <option value="EEE">EEE</option>
      <option value="AIDS">AI & DS</option>
    </select>
  </div>
  <div className="field">
    <label>Email</label>
    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="student@college.edu" />
    {errors.email && <span className="error">{errors.email}</span>}
  </div>
  <div className="field">
    <label>Phone</label>
    <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="9876543210" />
    {errors.phone && <span className="error">{errors.phone}</span>}
  </div>
  <div className="actions">
    <button type="submit" className="btn-primary">{editingStudent ? "Update Student" : "Add Student"}</button>
    {editingStudent && <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>}
  </div>
</form>
);
}
