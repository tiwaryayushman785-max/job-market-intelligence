import { useEffect, useState } from "react";

const ROLES = ["", "Data Analyst", "Data Scientist", "Business Analyst", "Data Engineer"];

export default function App() {
  const [role, setRole] = useState("");
  const [skills, setSkills] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/api/skills?role=${encodeURIComponent(role)}`)
      .then((res) => res.json())
      .then((data) => {
        setSkills(data);
        setError("");
      })
      .catch((err) => setError(`Error: ${err.message}`));
  }, [role]);

  const max = Math.max(1, ...skills.map((s) => s.jobs));

  return (
    <main style={{ width: "100%", maxWidth: 800, margin: "40px auto" }}>
      <h1>Skills in Data Science Job Posts</h1>
      <p>Source: Naukri dataset from Kaggle, May 2022</p>
      <select value={role} onChange={(e) => setRole(e.target.value)}>
        {ROLES.map((r) => (
          <option key={r} value={r}>{r || "All roles"}</option>
        ))}
      </select>
      <p>{error}</p>
      {skills.map((s) => (
        <div key={s.skill} style={{ display: "flex", gap: 8, margin: 10 }}>
          <span style={{ width: 140 }}>{s.skill}</span>
          <div style={{ flex: 1 }}>
            <div style={{ width: `${(s.jobs / max) * 100}%`, height: 24, background: "#4f46e5" }} />
          </div>
          <span style={{ width: 50 }}>{s.jobs}</span>
        </div>
      ))}
    </main>
  );
}