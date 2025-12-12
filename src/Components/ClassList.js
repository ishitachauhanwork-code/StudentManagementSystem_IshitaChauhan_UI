import React, { useEffect, useState } from "react";
import { api } from "../Services/api";
import ClassImport from "./ClassImport";

export default function ClassList({ token }) {
  const [classes, setClasses] = useState([]);

  const loadData = async () => {
    try {
      const res = await api.getClasses(token);

      if (!res.ok) {
        console.error("Failed to fetch classes");
        setClasses([]);
        return;
      }

      const data = await res.json();
      console.log("CLASSES API RESPONSE:", data);

      const classesArray = Array.isArray(data)
        ? data
        : Array.isArray(data.classes)
        ? data.classes
        : [];

      setClasses(classesArray);
    } catch (err) {
      console.error(err);
      setClasses([]);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h3>Classes</h3>

      <ClassImport token={token} refresh={loadData} />

      {classes.length === 0 ? (
        <p>No classes found</p>
      ) : (
        <ul>
          {classes.map((c) => (
            <li key={c.id}>{c.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
