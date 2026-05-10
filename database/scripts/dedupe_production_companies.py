import csv
from pathlib import Path

base = Path("database/cleaned_data")
input_file = base / "cleaned_production_companies.csv"
output_file = base / "cleaned_production_companies_deduped.csv"

seen = set()
rows = []

with input_file.open("r", encoding="utf-8", newline="") as f:
    reader = csv.DictReader(f)
    for row in reader:
        name = (row["company_name"] or "").strip()
        if not name:
            continue
        if name in seen:
            continue
        seen.add(name)
        rows.append({
            "company_id": row["company_id"],
            "company_name": name
        })

with output_file.open("w", encoding="utf-8", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["company_id", "company_name"])
    writer.writeheader()
    writer.writerows(rows)

print(f"Wrote {len(rows)} unique production companies to {output_file}")