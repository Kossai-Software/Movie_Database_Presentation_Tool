from pathlib import Path

cleaned_dir = Path("database/cleaned_data")

for csv_file in cleaned_dir.glob("*.csv"):
    raw = csv_file.read_text(encoding="cp1252", errors="replace")
    csv_file.write_text(raw, encoding="utf-8", newline="")
    print(f"Re-encoded: {csv_file.name}")

print("Done.")