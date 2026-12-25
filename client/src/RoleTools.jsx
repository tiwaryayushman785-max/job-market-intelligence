import { useState } from "react";

export function BestRole({ api, roles, resume }) {
  const [list, setList] = useState([]);
  const [note, setNote] = useState("");

  const find = async () => {
    setNote("Checking...");
    try {
      const results = await Promise.all(
        roles.map(async (role) => {
          const res = await fetch(`${api}/api/match`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ role, resume }),
          });
          return { role, score: (await res.json()).score };
        })
      );
      setList(results.sort((a, b) => b.score - a.score));
      setNote("");
    } catch (e) {
      setNote(`Error: ${e.message}`);
    }
  };

  return (
    <section className="card">
      <h3>Best role for you</h3>
      <button onClick={find} disabled={!resume.trim()}>Find my best role</button>
      <p>{resume.trim() ? note : "Add your resume above first."}</p>
      {list.map((r) => (
        <div key={r.role} style={{ margin: "10px 0" }}>
          <div>{r.role}: <b>{r.score}%</b></div>
          <div className="track"><div className="fill" style={{ width: `${r.score}%` }} /></div>
        </div>
      ))}
    </section>
  );
}

export function Compare({ api, roles }) {
  const [picked, setPicked] = useState([roles[0], roles[1]]);
  const [data, setData] = useState(null);
  const [note, setNote] = useState("");

  const run = async () => {
    try {
      const results = await Promise.all(
        picked.map(async (role) => (await fetch(`${api}/api/insights?role=${encodeURIComponent(role)}`)).json())
      );
      setData({ names: picked, results });
      setNote("");
    } catch (e) {
      setNote(`Error: ${e.message}`);
    }
  };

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
      <p>{note}</p>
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
