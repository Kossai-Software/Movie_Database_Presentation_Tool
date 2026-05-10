import csv
from pathlib import Path

base = Path("database/cleaned_data")

companies_file = base / "cleaned_production_companies.csv"
links_file = base / "cleaned_movie_production_companies.csv"

new_companies_file = base / "cleaned_production_companies_remapped.csv"
new_links_file = base / "cleaned_movie_production_companies_remapped.csv"

# Step 1: read original companies and build unique-name mapping
old_id_to_name = {}
unique_name_to_new_id = {}
new_companies = []

with companies_file.open("r", encoding="utf-8", newline="") as f:
    reader = csv.DictReader(f)
    for row in reader:
        old_id = int(row["company_id"])
        name = (row["company_name"] or "").strip()

        if not name:
            continue

        old_id_to_name[old_id] = name

        if name not in unique_name_to_new_id:
            new_id = len(unique_name_to_new_id) + 1
            unique_name_to_new_id[name] = new_id
            new_companies.append({
                "company_id": new_id,
                "company_name": name
            })

# Step 2: rewrite movie/company links using the new IDs
new_links = []
seen_links = set()

with links_file.open("r", encoding="utf-8", newline="") as f:
    reader = csv.DictReader(f)
    for row in reader:
        movie_id = int(row["movie_id"])
        old_company_id = int(row["company_id"])

        name = old_id_to_name.get(old_company_id)
        if not name:
            continue

        new_company_id = unique_name_to_new_id[name]
        key = (movie_id, new_company_id)

        if key in seen_links:
            continue

        seen_links.add(key)
        new_links.append({
            "movie_id": movie_id,
            "company_id": new_company_id
        })

# Step 3: write remapped outputs
with new_companies_file.open("w", encoding="utf-8", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["company_id", "company_name"])
    writer.writeheader()
    writer.writerows(new_companies)

with new_links_file.open("w", encoding="utf-8", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["movie_id", "company_id"])
    writer.writeheader()
    writer.writerows(new_links)

print(f"Unique companies: {len(new_companies)}")
print(f"Movie-company links: {len(new_links)}")
print(f"Wrote: {new_companies_file}")
print(f"Wrote: {new_links_file}")