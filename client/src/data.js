import totals from "./insights.json";

const SKILLS = ["Python","SQL","Excel","Power BI","Tableau","Machine Learning","Deep Learning","NLP","Computer Vision","Statistics","Data Analysis","Data Visualization","Data Mining","Data Modeling","Predictive Modeling","Data Warehousing","ETL","Pandas","NumPy","Scikit-learn","TensorFlow","PyTorch","Keras","Spark","PySpark","Hadoop","Hive","Kafka","Airflow","Snowflake","Databricks","AWS","Azure","GCP","Docker","Kubernetes","Git","Linux","Java","C++","Scala","SAS","MATLAB","JavaScript","React","Node.js","MongoDB","MySQL","PostgreSQL","Oracle","SQL Server","NoSQL","Django","Flask","REST API","Agile","Communication"];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const PATTERNS = SKILLS.map((s) => [s, new RegExp(`(^|[^a-z0-9+])${esc(s)}(?![a-z0-9+])`, "i")]);
const findSkills = (text) => PATTERNS.filter(([, re]) => re.test(text || "")).map(([s]) => s);

export const getInsights = (role) => totals[role || ""];

export function getMatch(role, resume) {
  const wanted = getInsights(role).skills;
  const have = new Set(findSkills(resume));
  const total = wanted.reduce((sum, s) => sum + s.jobs, 0);
  const got = wanted.filter((s) => have.has(s.name));
  return {
    score: total ? Math.round((got.reduce((sum, s) => sum + s.jobs, 0) / total) * 100) : 0,
    matched: got.map((s) => s.name),
    missing: wanted.filter((s) => !have.has(s.name)).map((s) => s.name),
  };
}

