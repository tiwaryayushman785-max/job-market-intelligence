const express = require("express");
const Database = require("better-sqlite3");
const { prepare, insights, match } = require("./analysis");

const db = new Database("jobs.db", { readonly: true });
const jobs = prepare(db.prepare("SELECT * FROM jobs").all());
db.close();

const app = express();
app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});
app.use(express.json());

app.get("/api/insights", (req, res) => res.json(insights(jobs, req.query.role)));
app.post("/api/match", (req, res) => res.json(match(jobs, req.body.role, req.body.resume)));

app.listen(process.env.PORT || 5000, () => console.log(`Loaded ${jobs.length} jobs on port ${process.env.PORT || 5000}`));
