export default function StudentTable({ students, onEdit, onDelete }) {
if (!students.length) {
return <div className="card empty-state">No matching student records found.</div>;
}
return (
<div className="card table-wrap">
  <table>
    <thead>
      <tr><th>Reg No</th><th>Name</th><th>Dept</th><th>Email</th><th>Phone</th><th>Actions</th></tr>
    </thead>
    <tbody>
      {students.map((s) => (
        <tr key={s.id}>
          <td>{s.regNo}</td><td>{s.name}</td><td>{s.department}</td><td>{s.email}</td><td>{s.phone}</td>
          <td className="row-actions">
            <button className="btn-edit" onClick={() => onEdit(s)}>Edit</button>
            <button className="btn-delete" onClick={() => onDelete(s.id)}>Delete</button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
);
}
