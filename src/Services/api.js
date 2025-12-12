const API_BASE_URL = "https://localhost:7168";

const API_BASE = "https://localhost:44382/api";

export const api = {
  login: (data) =>
    fetch(`${API_BASE}/Auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),

  getStudents: (token) =>
    fetch(`${API_BASE}/students`, {
      headers: { Authorization: `Bearer ${token}` },
    }),

  addStudent: (data, token) =>
    fetch(`${API_BASE}/students`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }),

  updateStudent: (id, data, token) =>
    fetch(`${API_BASE}/students/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }),

  deleteStudent: (id, token) =>
    fetch(`${API_BASE}/students/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }),

 
  getClasses: (token) =>
    fetch(`${API_BASE}/classes`, {
      headers: { Authorization: `Bearer ${token}` },
    }),

  importClasses: (formData, token) =>
    fetch(`${API_BASE}/classes/import`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    }),
};
