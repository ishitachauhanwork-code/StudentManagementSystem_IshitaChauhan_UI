import React, { useState } from "react";
import Login from "./Components/Login";
import Home from "./Components/Home";

function App() {
  const [token, setToken] = useState("");

  if (!token) return <Login setToken={setToken} />;

  return <Home token={token} setToken={setToken} />;
}

export default App;
