import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API || "http://localhost:5000";
const ROLES = ["", "Data Analyst", "Data Scientist", "Business Analyst", "Data Engineer"];
const card = { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 16 };

function Bars({ title, data = [] }) {
  const max = Math.max(1, ...data.map((d) => d.jobs));
  return (
    <section style={card}>
      <h3>{title}</h3>
      {data.length === 0 && <p>No data</p>}
      {data.map((d) => (
        <div key={d.name} style={{ margin: "8px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>{d.name}</span><span>{d.jobs}</span>
          </div>
          <div style={{ width: `${(d.jobs / max) * 100}%`, height: 8, background: "#4f46e5", borderRadius: 4 }} />
        </div>
      ))}
    </section>
  );
}

export default function App() {
  const [role, setRole] = useState("");
  const [data, setData] = useState(null);
  const [resume, setResume] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setResult(null);
    fetch(`${API}/api/insights?role=${encodeURIComponent(role)}`)
      .then((r) => r.json())
      .then((d) => { setData(d); setError(""); })
      .catch((e) => setError(e.message));
  }, [role]);

  const check = () =>
    fetch(`${API}/api/match`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, resume }),
    })
      .then((r) => r.json())
      .then(setResult)
      .catch((e) => setError(e.message));

  return (
    <main style={{ width: "100%", maxWidth: 960, margin: "0 auto", padding: 24, textAlign: "left", background: "#f8fafc", color: "#111827", boxSizing: "border-box" }}>
      <h1 style={{ color: "#111827" }}>Job Market Intelligence</h1>
      <p>Naukri job posts from Kaggle, collected May 2022</p>
      <select value={role} onChange={(e) => setRole(e.target.value)}>
        {ROLES.map((r) => <option key={r} value={r}>{r || "All roles"}</option>)}
      </select>
      {data && <p><b>{data.total}</b> job posts</p>}
      {error && <p>Error: {error}</p>}

      <section style={{ ...card, marginBottom: 16 }}>
        <h3>Resume skill-gap check</h3>
        <textarea rows={6} style={{ width: "100%", boxSizing: "border-box" }} placeholder="Paste your resume text" value={resume} onChange={(e) => setResume(e.target.value)} />
        <button onClick={check} disabled={!resume.trim()}>Check my resume</button>
        {result && (
          <div>
            <h2 style={{ color: "#4f46e5" }}>{result.score}% match</h2>
            <p><b>You have:</b> {result.matched.join(", ") || "none found"}</p>
            <p><b>To learn:</b> {result.missing.join(", ") || "nothing from the top list"}</p>
          </div>
        )}
      </section>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        <Bars title="Top skills" data={data?.skills} />
        <Bars title="Skills asked together" data={data?.pairs} />
        <Bars title="Jobs by city" data={data?.cities} />
        <Bars title="Jobs by experience" data={data?.levels} />
      </div>
    </main>
  );
}
