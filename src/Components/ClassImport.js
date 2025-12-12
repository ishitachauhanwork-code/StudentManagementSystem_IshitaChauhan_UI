import React, { useState } from "react";
import { api } from "../Services/api";

export default function ClassImport({ token, refresh }) {
  const [file, setFile] = useState(null);

  const upload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await api.importClasses(formData, token);
    if (!res.ok) alert("Import failed");
    else refresh();
  };

  return (
    <div>
      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button onClick={upload}>Import</button>
    </div>
  );
}
