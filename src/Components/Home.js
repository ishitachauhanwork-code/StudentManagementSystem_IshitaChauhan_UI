import React from "react";
import StudentList from "./StudentList";
import ClassList from "./ClassList";

export default function MasterLayout({ token, setToken }) {
  const [page, setPage] = React.useState("students");

  return (
    <div>
      <h2>Dashboard</h2>

      <button onClick={() => setPage("students")}>Students</button>
      <button onClick={() => setPage("classes")}>Classes</button>
      <button onClick={() => setToken("")}>Logout</button>

      {page === "students" && <StudentList token={token} />}
      {page === "classes" && <ClassList token={token} />}
    </div>
  );
}
