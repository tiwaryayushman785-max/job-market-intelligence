import sqlite3
import pandas as pd

jobs = pd.read_csv("real_jobs.csv").drop_duplicates()
db = sqlite3.connect("jobs.db")
jobs.to_sql("jobs", db, if_exists="replace", index=False)

query = """
SELECT title, COUNT(*) AS total,
       SUM(description LIKE '%SQL%') AS need_sql
FROM jobs
GROUP BY title
ORDER BY total DESC
"""
print(pd.read_sql(query, db))
db.close()