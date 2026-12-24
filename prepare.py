import pandas as pd

df = pd.read_csv("naukri_data_science_jobs_india.csv")
df = df.rename(columns={"Job_Role": "title",
                        "Skills/Description": "description"})
df.to_csv("real_jobs.csv", index=False)
print(df.columns.tolist())