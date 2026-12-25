import { useState } from "react";
import { getInsights, getMatch } from "./data";

export function BestRole({ roles, resume }) {
  const [list, setList] = useState([]);

  const find = () => {
    const results = roles.map((role) => ({ role, score: getMatch(role, resume).score }));
    setList(results.sort((a, b) => b.score - a.score));
  };

  return (
    <section className="card">
      <h3>Best role for you</h3>
      <button onClick={find} disabled={!resume.trim()}>Find my best role</button>
      <p>{resume.trim() ? "" : "Add your resume above first."}</p>
      {list.map((r) => (
        <div key={r.role} style={{ margin: "10px 0" }}>
          <div>{r.role}: <b>{r.score}%</b></div>
          <div className="track"><div className="fill" style={{ width: `${r.score}%` }} /></div>
        </div>
      ))}
    </section>
  );
}

export function Compare({ roles }) {
  const [picked, setPicked] = useState([roles[0], roles[1]]);
  const [data, setData] = useState(null);

  const run = () => setData({ names: picked, results: picked.map(getInsights) });

  const share = (result, skill) => {
    const found = result.skills.find((s) => s.name === skill);
    return found ? `${Math.round((found.jobs / result.total) * 100)}%` : "-";
  };
  const skills = data ? [...new Set(data.results.flatMap((r) => r.skills.map((s) => s.name)))] : [];

  return (
    <section className="card">
      <h3>Compare roles</h3>
      {[0, 1].map((i) => (
        <select key={i} value={picked[i]} style={{ marginRight: 8 }}
          onChange={(e) => setPicked(picked.map((p, n) => (n === i ? e.target.value : p)))}>
          {roles.map((r) => <option key={r}>{r}</option>)}
        </select>
      ))}
      <button onClick={run}>Compare</button>
      {data && (
        <>
          <table style={{ width: "100%", textAlign: "left" }}>
            <thead><tr><th>Skill</th>{data.names.map((n, i) => <th key={i}>{n}</th>)}</tr></thead>
            <tbody>
              {skills.map((s) => (
                <tr key={s}><td>{s}</td>{data.results.map((r, i) => <td key={i}>{share(r, s)}</td>)}</tr>
              ))}
            </tbody>
          </table>
          <p>Percent of that role’s job posts. “-” means not in its top 15.</p>
        </>
      )}
    </section>
  );
}
