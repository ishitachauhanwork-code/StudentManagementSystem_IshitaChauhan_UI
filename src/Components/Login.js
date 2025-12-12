import React, { useState } from "react";
import { api } from "../Services/api";

export default function Login({ setToken }) {
  const [form, setForm] = useState({ username: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await api.login(form);
    if (!res.ok) return alert("Invalid Login");

    const data = await res.json();
    setToken(data.token);
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Username" onChange={(e) => setForm({ ...form, username: e.target.value })}/>
        <input placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })}/>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
