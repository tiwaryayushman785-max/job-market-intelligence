const fs = require("fs");
const Database = require("better-sqlite3");
const { prepare, insights } = require("./analysis");

const db = new Database("jobs.db", { readonly: true });
const jobs = prepare(db.prepare("SELECT * FROM jobs").all());
const ROLES = ["", "Data Analyst", "Data Scientist", "Business Analyst", "Data Engineer"];
const totals = Object.fromEntries(ROLES.map((r) => [r, insights(jobs, r)]));
fs.writeFileSync("client/src/insights.json", JSON.stringify(totals));
console.log(`Saved totals from ${jobs.length} jobs`);
