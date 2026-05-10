import ast
import csv
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "raw_data"
CLEAN = ROOT / "cleaned_data"
CLEAN.mkdir(parents=True, exist_ok=True)

MOVIES_CSV = RAW / "movies_metadata.csv"
CREDITS_CSV = RAW / "credits.csv"
KEYWORDS_CSV = RAW / "keywords.csv"


def safe_int(value, default=0):
    try:
        if value is None or value == "":
            return default
        return int(float(str(value).strip()))
    except (ValueError, TypeError):
        return default


def safe_float(value, default=0.0):
    try:
        if value is None or value == "":
            return default
        return float(str(value).strip())
    except (ValueError, TypeError):
        return default


def safe_date(value):
    value = (value or "").strip()
    if re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        return value
    return ""


def parse_jsonish(value):
    if not value:
        return []
    try:
        parsed = ast.literal_eval(value)
        return parsed if isinstance(parsed, list) else []
    except (ValueError, SyntaxError):
        return []


def read_movies():
    movies = {}
    with MOVIES_CSV.open("r", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            movie_id = safe_int(row.get("id"), default=None)
            if movie_id is None:
                continue
            if not row.get("title"):
                continue

            release_date = safe_date(row.get("release_date"))
            release_year = safe_int(release_date[:4], default=None) if release_date else None

            movies[movie_id] = {
                "movie_id": movie_id,
                "title": (row.get("title") or "").strip(),
                "overview": (row.get("overview") or "").strip(),
                "tagline": (row.get("tagline") or "").strip(),
                "release_date": release_date,
                "release_year": release_year if release_year else "",
                "runtime": safe_int(row.get("runtime")),
                "budget": safe_int(row.get("budget")),
                "revenue": safe_int(row.get("revenue")),
                "vote_average": safe_float(row.get("vote_average")),
                "vote_count": safe_int(row.get("vote_count")),
                "popularity": safe_float(row.get("popularity")),
                "poster_path": (row.get("poster_path") or "").strip(),
                "backdrop_path": "",
                "status": (row.get("status") or "").strip(),
                "original_language": (row.get("original_language") or "").strip(),
                "imdb_id": (row.get("imdb_id") or "").strip(),
                "genres": parse_jsonish(row.get("genres")),
                "production_companies": parse_jsonish(row.get("production_companies")),
            }
    return movies


def read_credits():
    credits = {}
    with CREDITS_CSV.open("r", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            movie_id = safe_int(row.get("id"), default=None)
            if movie_id is None:
                continue
            credits[movie_id] = {
                "cast": parse_jsonish(row.get("cast")),
                "crew": parse_jsonish(row.get("crew")),
            }
    return credits


def unique_writer(path, fieldnames, rows):
    with path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        for row in rows:
            writer.writerow(row)


def main():
    if not MOVIES_CSV.exists() or not CREDITS_CSV.exists():
        raise FileNotFoundError(
            "Place movies_metadata.csv and credits.csv inside database/raw_data before running this script."
        )

    movies = read_movies()
    credits = read_credits()

    genres_seen = set()
    people_seen = {}
    movie_genres = []
    movie_cast = []
    movie_crew = []
    production_companies_seen = set()
    movie_production_companies = []

    for movie_id, movie in movies.items():
        for genre in movie["genres"]:
            genre_id = safe_int(genre.get("id"), default=None)
            genre_name = (genre.get("name") or "").strip()
            if genre_id is None or not genre_name:
                continue
            genres_seen.add((genre_id, genre_name))
            movie_genres.append({"movie_id": movie_id, "genre_id": genre_id})

        for company in movie["production_companies"]:
            company_id = safe_int(company.get("id"), default=None)
            company_name = (company.get("name") or "").strip()
            if company_id is None or not company_name:
                continue
            production_companies_seen.add((company_id, company_name))
            movie_production_companies.append({"movie_id": movie_id, "company_id": company_id})

        credit = credits.get(movie_id, {"cast": [], "crew": []})
        for cast_person in credit["cast"]:
            person_id = safe_int(cast_person.get("id"), default=None)
            name = (cast_person.get("name") or "").strip()
            profile_path = (cast_person.get("profile_path") or "").strip()
            if person_id is None or not name:
                continue
            people_seen[person_id] = {"person_id": person_id, "person_name": name, "profile_path": profile_path}
            movie_cast.append({
                "movie_id": movie_id,
                "person_id": person_id,
                "character_name": (cast_person.get("character") or "").strip(),
                "cast_order": safe_int(cast_person.get("order"), default=9999),
            })

        for crew_person in credit["crew"]:
            person_id = safe_int(crew_person.get("id"), default=None)
            name = (crew_person.get("name") or "").strip()
            profile_path = (crew_person.get("profile_path") or "").strip()
            job = (crew_person.get("job") or "").strip()
            department = (crew_person.get("department") or "").strip()
            if person_id is None or not name:
                continue
            people_seen[person_id] = {"person_id": person_id, "person_name": name, "profile_path": profile_path}
            movie_crew.append({
                "movie_id": movie_id,
                "person_id": person_id,
                "job": job,
                "department": department,
            })

    cleaned_movies = []
    for movie in movies.values():
        cleaned_movies.append({
            "movie_id": movie["movie_id"],
            "title": movie["title"],
            "overview": movie["overview"],
            "tagline": movie["tagline"],
            "release_date": movie["release_date"],
            "release_year": movie["release_year"],
            "runtime": movie["runtime"],
            "budget": movie["budget"],
            "revenue": movie["revenue"],
            "vote_average": movie["vote_average"],
            "vote_count": movie["vote_count"],
            "popularity": movie["popularity"],
            "poster_path": movie["poster_path"],
            "backdrop_path": movie["backdrop_path"],
            "status": movie["status"],
            "original_language": movie["original_language"],
            "imdb_id": movie["imdb_id"],
        })

    directors = [
        {"movie_id": row["movie_id"], "person_id": row["person_id"]}
        for row in movie_crew if row["job"].lower() == "director"
    ]

    unique_writer(
        CLEAN / "cleaned_movies.csv",
        ["movie_id", "title", "overview", "tagline", "release_date", "release_year", "runtime", "budget", "revenue", "vote_average", "vote_count", "popularity", "poster_path", "backdrop_path", "status", "original_language", "imdb_id"],
        cleaned_movies,
    )
    unique_writer(CLEAN / "cleaned_genres.csv", ["genre_id", "genre_name"], [{"genre_id": gid, "genre_name": gname} for gid, gname in sorted(genres_seen, key=lambda x: x[0])])
    unique_writer(CLEAN / "cleaned_people.csv", ["person_id", "person_name", "profile_path"], sorted(people_seen.values(), key=lambda x: x["person_id"]))
    unique_writer(CLEAN / "cleaned_movie_genres.csv", ["movie_id", "genre_id"], movie_genres)
    unique_writer(CLEAN / "cleaned_movie_cast.csv", ["movie_id", "person_id", "character_name", "cast_order"], movie_cast)
    unique_writer(CLEAN / "cleaned_movie_crew.csv", ["movie_id", "person_id", "job", "department"], movie_crew)
    unique_writer(CLEAN / "cleaned_directors.csv", ["movie_id", "person_id"], directors)
    unique_writer(CLEAN / "cleaned_production_companies.csv", ["company_id", "company_name"], [{"company_id": cid, "company_name": cname} for cid, cname in sorted(production_companies_seen, key=lambda x: x[0])])
    unique_writer(CLEAN / "cleaned_movie_production_companies.csv", ["movie_id", "company_id"], movie_production_companies)

    summary = {
        "movies": len(cleaned_movies),
        "genres": len(genres_seen),
        "people": len(people_seen),
        "movie_genres": len(movie_genres),
        "movie_cast": len(movie_cast),
        "movie_crew": len(movie_crew),
        "directors": len(directors),
        "production_companies": len(production_companies_seen),
        "movie_production_companies": len(movie_production_companies),
        "keywords_file_present": KEYWORDS_CSV.exists(),
    }
    (CLEAN / "cleaning_summary.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
