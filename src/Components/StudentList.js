import React, { useEffect, useState } from "react";
import { api } from "../Services/api";
import StudentFormModal from "./StudentGrid";

export default function StudentList({ token }) {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const loadData = async () => {
    try {
      const res = await api.getStudents(token);
      if (!res.ok) throw new Error("Failed to fetch students");

      const data = await res.json();
      console.log("STUDENTS API RESPONSE:", data);

      setStudents(Array.isArray(data.items) ? data.items : []);
    } catch (err) {
      console.error(err);
      setStudents([]);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteStudent = async (id) => {
    try {
      await api.deleteStudent(id, token);
      loadData();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const handleAdd = () => {
    setSelectedStudent(null);
    setModalOpen(true);
  };

  const handleEdit = (student) => {
    setSelectedStudent(student);
    setModalOpen(true);
  };

  return (
    <div>
      <h3>Students</h3>

      <button onClick={handleAdd} style={{ marginBottom: "10px" }}>
        Add Student
      </button>

      {modalOpen && (
        <StudentFormModal
          token={token}
          student={selectedStudent}
          onClose={() => setModalOpen(false)}
          refresh={loadData}
        />
      )}

      <table
        border="1"
        cellPadding="10"
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Classes</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No students found
              </td>
            </tr>
          ) : (
            students.map((s) => (
              <tr key={s.id}>
                <td>
                  {s.firstName} {s.lastName}
                </td>
                <td>{s.phoneNumber}</td>
                <td>{s.emailId}</td>
                <td>
                  {Array.isArray(s.classIds)
                    ? s.classIds.join(", ")
                    : "No Classes"}
                </td>
                <td>
                  <button
                    onClick={() => handleEdit(s)}
                    style={{ marginRight: "8px" }}
                  >
                    Edit
                  </button>
                  <button onClick={() => deleteStudent(s.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
