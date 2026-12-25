import { useEffect, useState } from "react";
import PdfUpload from "./PdfUpload";
import Roadmap from "./Roadmap";
import { BestRole, Compare } from "./RoleTools";
import { downloadReport } from "./report";
import "./dashboard.css";

const API = import.meta.env.VITE_API || "http://localhost:5000";
const ROLES = ["", "Data Analyst", "Data Scientist", "Business Analyst", "Data Engineer"];
function Bars({ title, data = [] }) {
  const max = Math.max(1, ...data.map((d) => d.jobs));
  return (
    <section className="card">
      <h3>{title}</h3>
      {data.length === 0 && <p>No data</p>}
      {data.map((d) => (
        <div key={d.name} style={{ margin: "10px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>{d.name}</span><b>{d.jobs}</b>
          </div>
          <div className="track"><div className="fill" style={{ width: `${(d.jobs / max) * 100}%` }} /></div>
        </div>
      ))}
    </section>
  );
}

const Chips = ({ list, type }) => list.map((s) => <span key={s} className={`chip ${type}`}>{s}</span>);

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
    <>
      <header className="hero">
        <div className="wrap">
          <h1>Job Market Intelligence</h1>
          <p>Find in-demand skills and your skill gaps. Data: Naukri posts from Kaggle, May 2022.</p>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            {ROLES.map((r) => <option key={r} value={r}>{r || "All roles"}</option>)}
          </select>
        </div>
      </header>

      <main className="wrap body">
        {error && <div className="card">Error: {error}</div>}
        <div className="grid stats">
          <div className="card">Job posts<div className="num">{data?.total ?? "-"}</div></div>
          <div className="card">Top skill<div className="num">{data?.skills?.[0]?.name ?? "-"}</div></div>
          <div className="card">Top city<div className="num">{data?.cities?.[0]?.name ?? "-"}</div></div>
        </div>

        <section className="card">
          <h3>Resume skill-gap check</h3>
          <PdfUpload onText={(t) => { setResume(t); setResult(null); }} />
          <textarea rows={6} placeholder="Upload a PDF or paste your resume text" value={resume} onChange={(e) => setResume(e.target.value)} />
          <button onClick={check} disabled={!resume.trim()}>Check my resume</button>
          {result && (
            <div>
              <div className="num">{result.score}% match</div>
              <div className="track"><div className="fill" style={{ width: `${result.score}%` }} /></div>
              <p><b>You have</b></p><Chips list={result.matched} type="have" />
              <p><b>To learn</b></p><Chips list={result.missing} type="miss" />
              <Roadmap skills={result.missing} />
              <button onClick={() => downloadReport(role, result)}>Download report</button>
            </div>
          )}
        </section>

        <BestRole key={resume} api={API} roles={ROLES.slice(1)} resume={resume} />
        <Compare api={API} roles={ROLES.slice(1)} />

        <div className="grid">
          <Bars title="Top skills" data={data?.skills} />
          <Bars title="Skills asked together" data={data?.pairs} />
          <Bars title="Jobs by city" data={data?.cities} />
          <Bars title="Jobs by experience" data={data?.levels} />
        </div>
      </main>
    </>
  );
}
