const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const db = new Database("jobs.db", { readonly: true });
const SKILLS = ["SQL", "Python", "Excel", "Power BI", "Tableau", "Machine Learning"];

app.get("/api/skills", (req, res) => {
  res.set("Access-Control-Allow-Origin", "*");
  const role = `%${req.query.role || ""}%`;
  const query = db.prepare(
    "SELECT COUNT(*) AS total FROM jobs WHERE title LIKE ? AND description LIKE ?"
  );
  const result = SKILLS.map((skill) => ({
    skill,
    jobs: query.get(role, `%${skill}%`).total,
  }));
  result.sort((a, b) => b.jobs - a.jobs);
  res.json(result);
});

app.listen(5000, () => console.log("Open http://localhost:5000/api/skills"));