# CineVault Full-Stack Scaffold

This scaffold converts a single-file movie browser into a maintainable structure with:

- `database/` for schema, raw/cleaned data, and SQL scripts
- `backend/` for Express + PostgreSQL API
- `frontend/` for React/Vite UI

## Suggested setup order

### 1) Database
Create a PostgreSQL database called `cinevault`, then run:

1. `database/schema/database_schema.sql`
2. `database/schema/indexes.sql`
3. `database/schema/views.sql`
4. `database/schema/stored_procedures.sql`

### 2) Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 3) Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Notes

- This is a functional scaffold, but it still needs your real Kaggle CSV import pipeline.
- Budget and revenue filter components are placed in the structure already; you can wire them into the backend query next.
- Actor and director detail pages are scaffolded and ready for API connection.


## Database import pipeline

1. Put `movies_metadata.csv`, `credits.csv`, and optionally `keywords.csv` into `database/raw_data/`.
2. Create the main schema using `database/schema/database_schema.sql`.
3. If you want raw staging tables too, run `database/schema/staging_schema.sql`.
4. Generate cleaned CSVs:
   ```bash
   python database/scripts/clean_kaggle_movies.py
   ```
5. Import the cleaned CSVs into PostgreSQL:
   ```bash
   psql -U postgres -d cinevault -f database/scripts/import_cleaned_data.sql
   ```

This pipeline avoids trying to normalize Kaggle's JSON-like CSV columns directly in SQL and is much more reliable for coursework projects.
