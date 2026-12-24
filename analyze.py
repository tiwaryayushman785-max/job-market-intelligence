import re
import pandas as pd
import matplotlib.pyplot as plt

SKILLS = ["SQL", "Python", "Excel", "Power BI", "Tableau", "Pandas",
          "Statistics", "Machine Learning", "React", "Node.js", "JavaScript"]

jobs = pd.read_csv("sample_jobs_500.csv").drop_duplicates()
text = jobs["description"].fillna("")

counts = {}
for skill in SKILLS:
    pattern = rf"\b{re.escape(skill)}\b"
    counts[skill] = int(text.str.contains(pattern, case=False, regex=True).sum())

result = pd.Series(counts).sort_values(ascending=False)
print(f"Jobs analysed: {len(jobs)}")
print(result)

result.sort_values().plot.barh(title="Skills in job posts")
plt.xlabel("Number of posts")
plt.tight_layout()
plt.savefig("skills.png")
