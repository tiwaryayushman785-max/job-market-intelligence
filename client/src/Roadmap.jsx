const PROJECTS = {
  SQL: "Answer 10 business questions on a sales database using joins and GROUP BY.",
  Excel: "Build a sales report with pivot tables, XLOOKUP and charts.",
  Python: "Clean a messy CSV and summarise it with a script.",
  Pandas: "Merge two datasets and report the main trends.",
  "Power BI": "Make a one-page sales dashboard with filters.",
  Tableau: "Publish a dashboard comparing regions over time.",
  Statistics: "Run an A/B test analysis and explain the result.",
  "Machine Learning": "Predict customer churn and compare two models.",
};

export default function Roadmap({ skills }) {
  if (!skills.length) return null;
  return (
    <div>
      <h3>Learning roadmap (most requested first)</h3>
      <ol>
        {skills.slice(0, 5).map((s) => (
          <li key={s}>
            <b>{s}:</b> {PROJECTS[s] || `Learn the basics of ${s}, then use it in a small project on GitHub.`}
          </li>
        ))}
      </ol>
    </div>
  );
}
