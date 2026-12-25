export function downloadReport(role, result) {
  const lines = [
    "RESUME SKILL-GAP REPORT",
    `Date: ${new Date().toLocaleDateString()}`,
    `Role: ${role || "All roles"}`,
    `Match score: ${result.score}%`,
    "",
    "Skills you have:",
    ...(result.matched.length ? result.matched.map((s) => `- ${s}`) : ["- None found"]),
    "",
    "Skills to learn (most requested first):",
    ...(result.missing.length ? result.missing.map((s) => `- ${s}`) : ["- None from the top list"]),
    "",
    "Based on Naukri job posts from Kaggle, May 2022.",
  ];
  const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/plain" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "skill-gap-report.txt";
  link.click();
  URL.revokeObjectURL(url);
}
