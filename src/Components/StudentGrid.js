import React, { useEffect, useState } from "react";
import { api } from "../Services/api";

export default function StudentFormModal({ token, onClose, student, refresh }) {
  const [firstName, setFirstName] = useState(student?.firstName || "");
  const [lastName, setLastName] = useState(student?.lastName || "");
  const [phoneNumber, setPhoneNumber] = useState(student?.phoneNumber || "");
  const [emailId, setEmailId] = useState(student?.emailId || "");
  const [availableClasses, setAvailableClasses] = useState([]);
  const [selectedClassIds, setSelectedClassIds] = useState(
    student?.classIds || []
  );
  const [errors, setErrors] = useState(null);

  useEffect(() => {
    const loadClasses = async () => {
      try {
        const res = await api.getClasses(token, 1, 1000);
        if (!res.ok) throw new Error("Failed to fetch classes");
        const data = await res.json();
        setAvailableClasses(data.items || []);
      } catch (err) {
        console.error(err);
        setErrors({ message: "Failed to load classes" });
      }
    };
    loadClasses();
  }, [token]);

  const toggleClass = (id) => {
    setSelectedClassIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(phoneNumber)) {
      setErrors({ message: "Phone number must be 10 digits" });
      return;
    }
    if (!/\S+@\S+\.\S+/.test(emailId)) {
      setErrors({ message: "Invalid email format" });
      return;
    }

    const dto = {
      firstName,
      lastName,
      phoneNumber,
      emailId,
      classIds: selectedClassIds,
    };

    try {
      let res;
      if (student) {
        res = await api.updateStudent(student.id, dto, token);
      } else {
        res = await api.addStudent(dto, token);
      }

      if (!res.ok) {
        const errorData = await res.json();
        setErrors(errorData);
      } else {
        refresh();
        onClose();
      }
    } catch (err) {
      console.error(err);
      setErrors({ message: "Failed to save student" });
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        left: "10%",
        top: "10%",
        background: "#fff",
        padding: 20,
        zIndex: 999,
        border: "1px solid #ccc",
        borderRadius: "5px",
        width: "400px",
      }}
    >
      <h3>{student ? "Edit" : "Add"} Student</h3>
      {errors && (
        <div style={{ color: "red", marginBottom: 10 }}>{errors.message}</div>
      )}

      <form onSubmit={submit}>
        <div>
          <input
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>
        <div>
          <input
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>
        <div>
          <input
            placeholder="Phone (10 digits)"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            required
          />
        </div>
        <div>
          <input
            placeholder="Email"
            value={emailId}
            onChange={(e) => setEmailId(e.target.value)}
            required
          />
        </div>

        <div style={{ marginTop: 10 }}>
          <h4>Assign Classes</h4>
          {availableClasses.map((c) => (
            <label key={c.id} style={{ display: "block" }}>
              <input
                type="checkbox"
                checked={selectedClassIds.includes(c.id)}
                onChange={() => toggleClass(c.id)}
              />{" "}
              {c.name}
            </label>
          ))}
        </div>

        <div style={{ marginTop: 20 }}>
          <button type="submit">{student ? "Update" : "Save"}</button>
          <button type="button" onClick={onClose} style={{ marginLeft: 10 }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
