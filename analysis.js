const SKILLS = ["Python","SQL","Excel","Power BI","Tableau","Machine Learning","Deep Learning","NLP","Computer Vision","Statistics","Data Analysis","Data Visualization","Data Mining","Data Modeling","Predictive Modeling","Data Warehousing","ETL","Pandas","NumPy","Scikit-learn","TensorFlow","PyTorch","Keras","Spark","PySpark","Hadoop","Hive","Kafka","Airflow","Snowflake","Databricks","AWS","Azure","GCP","Docker","Kubernetes","Git","Linux","Java","C++","Scala","SAS","MATLAB","JavaScript","React","Node.js","MongoDB","MySQL","PostgreSQL","Oracle","SQL Server","NoSQL","Django","Flask","REST API","Agile","Communication"];
const CITIES = ["Bangalore","Bengaluru","Hyderabad","Pune","Mumbai","Chennai","Gurgaon","Gurugram","Noida","Delhi","Kolkata","Ahmedabad"];
const ALIAS = { Bengaluru: "Bangalore", Gurugram: "Gurgaon" };

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const PATTERNS = SKILLS.map((s) => [s, new RegExp(`(^|[^a-z0-9+])${esc(s)}(?![a-z0-9+])`, "i")]);
const findSkills = (text) => PATTERNS.filter(([, re]) => re.test(text || "")).map(([s]) => s);

function prepare(rows) {
  const keys = Object.keys(rows[0] || {});
  const loc = keys.find((k) => /location/i.test(k));
  const exp = keys.find((k) => /experience/i.test(k));
  return rows.map((r) => {
    const years = String(r[exp] ?? "").match(/\d+/);
    const y = years ? Number(years[0]) : null;
    return {
      title: String(r.title || "").toLowerCase(),
      skills: findSkills(r.description),
      cities: [...new Set(CITIES.filter((c) => String(r[loc] ?? "").toLowerCase().includes(c.toLowerCase())).map((c) => ALIAS[c] || c))],
      level: y === null ? null : y <= 2 ? "0-2 years" : y <= 5 ? "3-5 years" : "6+ years",
    };
  });
}

function top(list, n) {
  const count = {};
  list.forEach((x) => (count[x] = (count[x] || 0) + 1));
  return Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, n).map(([name, jobs]) => ({ name, jobs }));
}

const byRole = (jobs, role) => jobs.filter((j) => j.title.includes(String(role || "").toLowerCase()));

function insights(jobs, role) {
  const list = byRole(jobs, role);
  const pairs = [];
  list.forEach((j) => j.skills.forEach((a, i) => j.skills.slice(i + 1).forEach((b) => pairs.push(`${a} + ${b}`))));
  return {
    total: list.length,
    skills: top(list.flatMap((j) => j.skills), 15),
    cities: top(list.flatMap((j) => j.cities), 8),
    levels: top(list.map((j) => j.level).filter(Boolean), 3),
    pairs: top(pairs, 8),
  };
}

function match(jobs, role, resume) {
  const wanted = insights(jobs, role).skills;
  const have = new Set(findSkills(resume));
  const total = wanted.reduce((sum, s) => sum + s.jobs, 0);
  const got = wanted.filter((s) => have.has(s.name));
  return {
    score: total ? Math.round((got.reduce((sum, s) => sum + s.jobs, 0) / total) * 100) : 0,
    matched: got.map((s) => s.name),
    missing: wanted.filter((s) => !have.has(s.name)).map((s) => s.name),
  };
}

module.exports = { findSkills, prepare, insights, match };
