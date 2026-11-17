---
lang: en-US
title: "How to Build a Job Search Engine with PostgreSQL and pgvector"
description: "Article(s) > How to Build a Job Search Engine with PostgreSQL and pgvector"
icon: iconfont icon-postgresql
category:
  - TypeScript
  - DevOps
  - Docker
  - Data Science
  - PostgreSQL
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - ts
  - typescript
  - devops
  - docker
  - data-science
  - sql
  - postgres
  - postgresql
head:
  - - meta:
    - property: og:title
      content: "Article(s) > How to Build a Job Search Engine with PostgreSQL and pgvector"
    - property: og:description
      content: "How to Build a Job Search Engine with PostgreSQL and pgvector"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/build-job-search-engine-postgresql-pgvector.html
prev: /data-science/postgresql/articles/README.md
date: 2026-12-09
isOriginal: false
author:
  - name: Chidera Humphrey
    url: https://freecodecamp.org/news/author/chiderahumphrey/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/8feae372-3192-4bf9-89f6-b80d8d5c7b4b.png
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "TypeScript > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/ts/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "Docker > Article(s)",
  "desc": "Article(s)",
  "link": "/devops/docker/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "PostgreSQL > Article(s)",
  "desc": "Article(s)",
  "link": "/data-science/postgresql/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="How to Build a Job Search Engine with PostgreSQL and pgvector"
  desc="Job boards allow you to search through their listings for a role that you like and want to apply for. They often do this with a plain old keyword search or the relatively new vector (semantic) search."
  url="https://freecodecamp.org/news/build-job-search-engine-postgresql-pgvector"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/8feae372-3192-4bf9-89f6-b80d8d5c7b4b.png"/>

Job boards allow you to search through their listings for a role that you like and want to apply for. They often do this with a plain old keyword search or the relatively new vector (semantic) search.

In this build-along tutorial, you'll learn how to build a job search engine with both the keyword and vector search methods using Postgres and pgvector.

::: note Prerequisites

To follow along, you'll need Node.js and Docker Desktop installed in your local machine

Also, you'll need API keys for these 4 services:

- [<VPIcon icon="fas fa-globe"/>Firecrawl](https://firecrawl.dev/) (scrapes web pages into Markdown)
- [<VPIcon icon="fas fa-globe"/>SerpApi](https://serpapi.com/) (discovers job URLs)
- [<VPIcon icon="fas fa-globe"/>OpenRouter](https://openrouter.ai/models) (extracts structured job fields)
- [<VPIcon icon="fas fa-globe"/>Jina AI](https://jina.ai/embeddings/) (generates the embeddings).

All four have free tiers.

If you have OpenAI or Anthropic API keys, you can use their text and embedding models instead.

:::

---

## 1. How the Job Search Engine Works

Here's how the job search engine works on a high-level:

![Diagram of how the job search engine works: scraped job listings are saved as text in Postgres, which builds a search_vector for keyword search, while the Jina embedding model turns each job into an embedding for semantic search.](https://cdn.hashnode.com/uploads/covers/64e84c1035c750fdd0bf45bd/6d2d87db-b1bc-4775-b6ab-92e9c2370e79.png)

You ingest job listings from the open web using SerpApi and Firecrawl. An LLM extracts the skills, title, company and description of each listing, and they're stored in a Postgres database.

After storing the title, skills, company and description, you use an embedding model (Jina in this case) to convert them into a list of vector embeddings, which you'll store in a `embeddings` column. The vector embeddings are used for the vector (semantic) search.

For keyword search, Postgres builds a `tsvector` column from the jobs' titles, descriptions, and skills. This `tsvector` column is a sorted list of normalized and searchable words. When you type in a keyword, Postgres looks for your query in the `tsvector` column.

For semantic search, it's different. Your search query is turned into an embedding using the same embedding model you used to embed the job listings. Then, pgvector finds the jobs whose embeddings are closest to yours. The closer the match, the better the job fits your search.

---

## 2. Set Up Postgres with pgvector in Docker

pgvector is a Postgres extension that adds a `vector` column type and distance operators such as `<=>`, so Postgres can run similarity searches the way a dedicated vector database like Pinecone does.

Clone the repo, install the dependencies, and store your API keys in a <VPIcon icon="iconfont icon-dotenv"/>`.env` file:

```sh
git clone https://github.com/DeraCodings/semantic_v_keyword_job_search.git
cd semantic_v_keyword_job_search
npm install
```

```sh title=".env"
FIRECRAWL_API_KEY=your-api-key
SERPAPI_API_KEY=your-api-key
OPENROUTER_API_KEY=your-api-key
OPENROUTER_MODEL=your-model-name
JINA_API_KEY=your-api-key
JINA_EMBEDDING_MODEL=jina-embeddings-v3
```

I used Percona’s Distribution of the PostgreSQL container image because it ships pgvector in its Docker image, so you only need to enable the extension.

If you already have a Postgres database that supports pgvector, you can skip Docker and point `DATABASE_URL` at that database instead.

Set `POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_DB` in <VPIcon icon="fas fa-folder-open"/>`docker/`<VPIcon icon="iconfont icon-dotenv"/>`docker-compose.env`, then start the database from the repo root:

```sh
docker compose --env-file docker/docker-compose.env -f docker/docker-compose.yml up -d
```

The container is mapped to host port `5431` so it doesn't clash with a local Postgres on the default `5432`. So add this to your <VPIcon icon="iconfont icon-dotenv"/>`.env` file:

```sh title=".env"
DATABASE_URL=postgresql://{user}:{password}@localhost:5431/{database}
```

Connect to the database with `psql`. Replace `container-name`, `database-user`, and `database-name` with your own values:

```sh
docker exec -it container-name psql -U database-user -d database-name
```

Enable the pgvector extension:

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

End every `psql` statement with a semicolon `;`. Without it, `psql` waits for more input and appears to hang.

---

## 3. Store Text and Vectors in PostgreSQL

The job listings are stored in the `jobs` table.

Each row in the `jobs` table contains the job title, company, description, skills, and two derived columns: `search_vector` (a `tsvector` for keyword search) and `embedding vector(1024)` (for semantic search).

First, run this immutable wrapper SQL command:

```sql
CREATE OR REPLACE FUNCTION immutable_array_to_string(arr text[], sep text) RETURNS text LANGUAGE sql IMMUTABLE AS $$ SELECT array_to_string(arr, sep); $$;
```

Postgres rejects mutable functions in a generated column.

The above SQL command wraps `array_to_string` and declares it `IMMUTABLE` so Postgres will accept the function. You should only use this for deterministic functions and not for non-deterministic ones such as `now()` or `random()`.

Now create the `jobs` table using the following command:

```sql
CREATE TABLE jobs (id BIGSERIAL PRIMARY KEY, title TEXT NOT NULL, company TEXT NOT NULL, description TEXT NOT NULL, location TEXT, url TEXT NOT NULL UNIQUE, skills TEXT[], created_at TIMESTAMPTZ DEFAULT NOW(), embedding vector(1024), search_vector tsvector GENERATED ALWAYS AS (to_tsvector('english', coalesce(title, '') || ' ' || coalesce(description, '') || ' ' || coalesce(immutable_array_to_string(skills, ' '), ''))) STORED);
```

Let's go over some important terms in the above SQL command:

- `search_vector`: this is a generated column. It's computed at write time from `title`, `description`, and `skills`, and Postgres updates it automatically when any of those fields change.
- `'english'`: selects the language configuration (stemmers and stopword lists). `to_tsvector` turns the text into lowercase, drops common words like “the” and “and”, and reduces the rest to their stems: “environment” becomes “environ”, “developer” becomes “develop”.
- `coalesce(..., '')`: turns missing values into empty strings. This means a job with no `description` or `skills` still produces a valid `search_vector`.
- `embedding vector(1024)`: stores the job’s meaning as an array of 1024 floats. It’s a plain column because the embeddings come from an external API, and recomputing them on every query would burn API credits and add latency. The embeddings are generated from the job title, company, description, and skills.
- `1024`: the dimension of the Jina model. If you use OpenAI’s `text-embedding-3-small`, which has 1536 dimensions, set `vector(1536)`.

Finally, create the GIN index for keyword search:

```sql
CREATE INDEX jobs_search_vector_idx ON jobs USING GIN (search_vector);
```

GIN is *Generalized Inverted Index*. It maps one token to many rows, so a query like “data engineer” can match every row whose data contains “data” and “engineer” without scanning the entire table.

---

## 4. Ingest Jobs and Create the HNSW Index

Start the API:

```sh
npm run dev
```

The ingest endpoint accepts a preset name and a results limit.

Presets are Google dorks scoped to specific job boards and keywords. They look like this:

```ts
DATABASE_ENGINEER: [
    '(site:boards.greenhouse.io OR site:jobs.lever.co OR site:jobs.ashbyhq.com OR site:jobs.workable.com OR site:jobs.smartrecruiters.com) ("Database Engineer" OR "Storage Engineer" OR "Distributed Systems") -site:reddit.com -site:linkedin.com -site:tealhq.com',
    ]
```

You can find the presets in the <VPIcon icon="fas fa-folder-open"/>`src/config/`<VPIcon icon="iconfont icon-typescript"/>`search-presets.ts` file.

The results limit is the number of pages to scrape.

```sh
curl -X POST http://localhost:3000/api/jobs/ingest \
-H "Content-Type: application/json" \
-d '{"preset": "data_engineer", "limit": 10}'
```

Run it once for each of these 5 presets: `data_engineer`, `frontend_developer`, `fullstack_developer`, `backend_developer`, and `infrastructure_engineer`.

Each run scrapes jobs, extracts structured fields, generates the embeddings, and inserts them into the `jobs` table.

If a run fails, check these first:

- **Missing or invalid API keys:** any unset or wrong key fails its stage and logs a warning.
- `DATABASE_URL` **pointing at the wrong port:** Compose maps the container to host port `5431`, so a connection string using `5432` will hit the wrong database or fail.
- **Zero rows inserted despite** `success: true`**:** every discovered URL was already in the table. The `UNIQUE` constraint on `url` makes re-runs idempotent. Try a different preset or use a large limit.

Confirm the jobs were stored by running `SELECT id, title, company FROM jobs;` in `psql`.

Now that your table has data, create the HNSW index.

HNSW (Hierarchical Navigable Small World) is a graph-based approximate-nearest-neighbour index. It pre-builds a graph linking similar vectors. A vector query walks the graph to find the nearest matches rather than comparing against every single row.

```sql
CREATE INDEX jobs_embedding_idx ON jobs USING hnsw (embedding vector_cosine_ops);
```

Here are two key details of the `CREATE INDEX` command:

- `USING hnsw` selects the algorithm.
- `vector_cosine_ops` tells the index to organize vectors for cosine distance. This must match the operator your queries use. This project’s queries use the cosine operator, `<=>`.

You should create the HNSW index after adding data to your database. The algorithm structures its graph based on the vectors present at build time, which means the quality will degrade if you build the index on an empty table and bulk-insert.

If you reingest more substantial and different data, drop the index and recreate it.

---

## 5. Implement the Two Search Methods

The keyword search method matches against the `search_vector` column while the semantic search method matches against the `embedding` column.

Both are in <VPIcon icon="fas fa-folder-open"/>`src/services/`<VPIcon icon="iconfont icon-typescript"/>`search.ts` and are exposed through the API routes in <VPIcon icon="fas fa-folder-open"/>`src/`<VPIcon icon="iconfont icon-typescript"/>`index.ts`.

### Keyword Search with `tsvector`

Full-text search matches a query against a pre-computed `search_vector` using two operators and a function:

- `websearch_to_tsquery` parses a user’s input the way Google does: quoted phrases stay together, `OR` works, and unmatched syntax doesn’t throw an error.
- `@@` is the match operator. `search_vector @@ query` is true when the row contains the query’s token.
- `ts_rank_cd` scores each result for relevance, so you can sort the results instead of returning them in the order they’re stored in the table.

```sql
SELECT id, title, company, location, url, skills,
       ts_rank_cd(search_vector, websearch_to_tsquery('english', $1)) AS rank
FROM jobs
WHERE search_vector @@ websearch_to_tsquery('english', $1)
ORDER BY rank DESC
LIMIT $2;
```

The `WHERE` clause is what makes the keyword search return 0 results when there’s no match.

`ORDER BY rank` puts the best matches at the top.

The query uses `websearch_to_tsquery` instead of `to_tsquery` because `to_tsquery` throws a syntax error on malformed input, while `websearch_to_tsquery` accepts arbitrary text. This matters because the query string comes from `?q=` on a public endpoint, and you never know what you'll get.

The `english` argument must match the config used to build `search_vector`. If you used “simple” (meaning no stemming) and queried with "english,” the tokens won’t match.

A couple of behaviors you should know about:

- Underscores split words, and the query becomes a phrase search. `websearch_to_tsquery` turns “ui_developer” into `'ui' <-> 'develop'`, so a row matches only if "ui" is immediately followed by "develop" in its search_vector.
- Rank has no fixed scale. `ts_rank_cd` scores depend on how many query tokens match and where they sit in the document. You want to treat ranking as a relative signal, not an absolute score.

Test the keyword endpoint with this cURL request:

```sh
curl "http://localhost:3000/api/search/keyword?q=data%20engineer"
```

Try the query string “ui_developer” too. Notice 0 results are returned because no job’s `search_vector` has "ui" immediately followed by "develop".

### Semantic Search with pgvector

Semantic search returns the jobs whose embeddings are closest to the query’s embedding.

It uses the cosine distance operator, `<=>`. Lower values mean the vectors are close together, so `ORDER BY distance ASC` puts the best matches at the top of the list.

The query’s embedding (`$1`) comes from the same Jina model used at ingestion.

```sql
SELECT id, title, company, location, url, skills,
       (embedding <=> $1::vector) AS distance
FROM jobs
WHERE embedding IS NOT NULL
  AND (embedding <=> $1::vector) < $3 -- absolute ceiling, 0.42
ORDER BY distance ASC
LIMIT $2;
```

The `WHERE` clause acts as the filter and `ORDER BY...ASC` ranks the results.

You need both because only `ORDER BY` will return *N* nearest rows regardless of how relevant they are. And only `WHERE` would return an unordered set.

Test the vector endpoint with the “ui_developer” query:

```sh
curl "http://localhost:3000/api/search/vector?q=ui_developer"
```

You’ll get jobs matching frontend and fullstack listings.

---

## 6. Keyword vs Semantic Search Results in Postgres: the `ui_developer` Benchmark

![Side-by-side results for the query ui_developer: keyword search returns 0 jobs, while semantic search returns 5, including four frontend or fullstack roles and one backend role marked as a false positive.](https://cdn.hashnode.com/uploads/covers/64e84c1035c750fdd0bf45bd/c3f2ce40-d3c6-4b20-b71a-a29396fc3c0c.png)

For the "ui_developer" search query, keyword search returns 0 jobs, and semantic search returns 5, four of which are frontend or full-stack roles.

The `/api/benchmark` endpoint runs keyword and vector searches simultaneously and returns the results in one response.

This project's database has 24 jobs, ingested across 5 presets. It spans backend, frontend, fullstack, data, and infrastructure roles.

```sh
curl "http://localhost:3000/api/benchmark?q=ui_developer&limit=5"
#
# {
#   "benchmark": "Keyword Search (tsvector) vs Semantic Search (pgvector)",
#   "query": "ui_developer",
#   "keywordSearch": {
#     "engine": "tsvector",
#     "count": 0,
#     "results": []
#   },
#   "vectorSearch": {
#     "engine": "pgvector (Jina Embedding API)",
#     "count": 5,
#     "results": [
#       { "id": "3",  "title": "Senior Frontend Engineer",             "company": "Numos AI, inc.", "distance": 0.2859 },
#       { "id": "9",  "title": "Backend Engineer",                     "company": "Viktor",         "distance": 0.2980 },
#       { "id": "13", "title": "Web3 / Full-stack Software Engineer",   "company": "stakefish",      "distance": 0.2986 },
#       { "id": "5",  "title": "Frontend Engineer 3",                  "company": "Weekday AI",     "distance": 0.3041 },
#       { "id": "12", "title": "Full Stack Engineer",                  "company": "Unwrap.ai",      "distance": 0.3085 }
#     ]
#   }
# }
```

This response was trimmed to ranking-relevant fields for readability. Full responses include descriptions, skills, locations, and URLs.

Keyword search returned 0 results because `websearch_to_tsquery('english', 'ui_developer')` produces `'ui' <-> 'develop'`, a phrase query. No job in the table has "ui" immediately followed by "develop" in its `search_vector`, even though several frontend roles are clearly relevant.

Query the `/api/benchmark` endpoint with "ui developer" as well and compare.

A space produces 'ui' & 'develop', which requires both tokens anywhere in the row.

Keyword search returned 2 jobs for the spaced query, against 0 for "ui_developer"

| Method | Query | Results | Representative matches | Observation |
| --- | --- | --- | --- | --- |
| Full-text search | `ui_developer` | 0 | None | No matching results in this corpus |
| Semantic search | `ui_developer` | 5 | Frontend and full-stack roles, one backend role | Finds related wording, but includes a false positive |

Semantic search returned 5 jobs, with 4 of them frontend or fullstack roles.

The exception is the “Backend Engineer” role. The job description is about distributed systems, Python services, Linux sandboxes, and multi-tenant data. Though none of that says anything about UI development, the model placed it near the query because the posting is dense with general software-engineering terms and the embeddings treat them as adjacent to “UI developer.”

Or perhaps, since the project uses a free embedding model, the results aren't as accurate as it would for the paid models.

If you're using OpenAI, Anthropic, or any of the more powerful models, the jobs will match better.

### Keyword vs Semantic Results for the Query: `data engineer`

Let's use “data engineer” as another query.

Both methods return the same data engineer jobs: all 4 vector results also appear in the 5 keyword results.

```json
{
  "benchmark": "Keyword Search (tsvector) vs Semantic Search (pgvector)",
  "query": "data engineer",
  "keywordSearch": {
    "engine": "tsvector",
    "count": 5,
    "results": [
      { "id": "23", "title": "Data Engineer, Foundations", "company": "Superhuman", "rank": 0.8207 },
      { "id": "22", "title": "Data Engineer",             "company": "Benchling",   "rank": 0.6471 },
      { "id": "20", "title": "Data Engineer",             "company": "Talkiatry",   "rank": 0.6017 },
      { "id": "24", "title": "Data Engineer",             "company": "Serval",      "rank": 0.5449 },
      { "id": "21", "title": "Senior Data Engineer",      "company": "tem",         "rank": 0.5154 }
    ]
  },
  "vectorSearch": {
    "engine": "pgvector (Jina Embedding API)",
    "count": 4,
    "results": [
      { "id": "24", "title": "Data Engineer",              "company": "Serval",     "distance": 0.2103 },
      { "id": "22", "title": "Data Engineer",              "company": "Benchling",  "distance": 0.2245 },
      { "id": "23", "title": "Data Engineer, Foundations", "company": "Superhuman", "distance": 0.2356 },
      { "id": "21", "title": "Senior Data Engineer",       "company": "tem",        "distance": 0.2598 }
    ]
  }
}
```

This response was also trimmed to ranking-relevant fields for readability. Full responses include descriptions, skills, locations, and URLs.

Apart from how they retrieve data, keyword and semantic searches differ in how they rank results.

Keyword search ranks results by highest “rank” value ("Superhuman" - `0.84`) and semantic search ranks results by lowest “distance” value ("Serval" - `0.21`).

The semantic search returned 4 rows because Talkiatry, which was supposed to be the 5th, was filtered out by a relative filter. More on that in the next section.

Semantic search fills the gap where meanings matter more than exact word matches while keyword search wins when exact word matches are crucial.

---

## 7. How to Set a pgvector Distance Threshold

Vector search has no built-in relevance policy, unlike keyword search.

`ORDER BY distance ASC LIMIT 5` will return the 5 closest rows, even if none of them are relevant. There’s no “no match” concept.

Since `WHERE distance < $threshold` is a policy decision for filtering irrelevant rows, and not a database feature, you have to calibrate it rather than assume it.

### Build a Calibration Set

You need evidence to ground a threshold. You need a set of test queries with known expected outcomes, some of which should match the jobs in the table and some that shouldn’t.

Mixing the queries is important because you want enough data to know where a reasonable threshold should be.

To calibrate, run each query, record the nearest distance, and look for a gap.

I ran 7 queries through a temporary debug endpoint (`/api/debug/distances` in the repo) that embeds each query and returns the nearest distance from the entire table.

| Query | Expected | Nearest distance | Nearest job |
| --- | --- | --- | --- |
| `database` | Relevant | 0.256 | Database Engineer |
| `ui_developer` | Relevant | 0.286 | Senior Frontend Engineer |
| `backend engineer` | Relevant | 0.239 | Fullstack Engineer |
| `postgres` | Relevant | 0.394 | Data Engineer |
| `writer` | Irrelevant | 0.447 | Full Stack Engineer |
| `chef` | Irrelevant | 0.459 | Technical Role |
| `nurse` | Irrelevant | 0.490 | Senior Node.js Backend Engineer |

### How to Pick the Distance Threshold from Your Calibration Results

![Number line of nearest distances for 7 test queries: relevant queries fall between 0.239 and 0.394, irrelevant ones between 0.447 and 0.490, and the 0.42 threshold sits inside the 0.053 gap.](https://cdn.hashnode.com/uploads/covers/64e84c1035c750fdd0bf45bd/c7179b3e-13d9-4f12-aff4-80e377edf833.png)

Relevant queries range from 0.239 to 0.394 whiIe irrelevant queries range from 0.447 to 0.490. There’s a 0.053-unit gap between the highest relevant match (`postgres` at 0.394) and the lowest irrelevant match (`writer` at 0.447). Every relevant query’s nearest match is closer than every irrelevant query’s nearest match.

On a range of 0-2, a 0.053-unit gap may not look like much. But with Jina on this data, distances sit between 0.2 and 0.6 and small numerical differences correspond to large semantic ones. A gap of 0.05 is meaningful.

#### Picking a Threshold

Any value in the range (0.394, 0.447) would correctly classify all 7 calibration queries.

The midpoint, **0.42**, is the `maxDistance` default in the code.

Because relevant matches vary in strength (3 of 4 relevant queries land under 0.30, while `postgres` stretches to 0.394), a single absolute ceiling isn’t enough, so the next subsection adds a relative filter.

Before you adopt 0.42 as a universal constant, you should know this about the threshold:

- **The threshold is model-specific.** Jina’s `jina-embeddings-v3` places natural-language text in the 0.2-0.6 range for this project's job data. A different model (OpenAI’s `text-embedding-3-small`, Cohere’s `embed-v3`, or `MiniLM`) would put the same queries at different absolute distances. If you copy `0.42` to a project using a different model, it’ll produce wrong behavior. You have to rerun the calibration.
- **The threshold is data-specific.** A 24-job table of engineering roles is a small, homogenous dataset. A table with 10,000 jobs across dozens of industries would have a different distance calibration, and it’d likely be tighter because more jobs will be competing for the same semantic neighbourhood. Recalibrate when the corpus changes substantially.

### The Current Filters

![Number line for one query showing two filters: the closest match at 0.25 is kept, while the next match at 0.38 passes the 0.42 absolute ceiling but is cut by the relative cutoff of about 0.31.](https://cdn.hashnode.com/uploads/covers/64e84c1035c750fdd0bf45bd/0d0d80f6-0feb-4ed5-a4cd-e3f1bcbdb433.png)

The threshold of `0.42` applies the same ceiling to every query, regardless of how well the query matched the corpus.

The relative filter looks at the distances returned for a specific query and tightens the cutoff:

```tsx
// Relative tightening: keep only rows close to the best match
if (rows.length === 0) return [];

const bestDistance = rows[0].distance;
const ceilingDistance = Math.min(bestDistance * 1.25, maxDistance); // Allow some leeway but not exceed maxDistance
return rows.filter((row) => row.distance <= ceilingDistance);
```

`bestDistance * 1.25` allows rows up to 25% farther than the best match, and `Math.min(..., maxDistance)` prevents the relative cutoff from exceeding the absolute ceiling.

The combination trims the result set from “everything under 0.42” to “everything under 0.42 and within 25% of the best match.”

For example, if the closest match is `0.25` and the next is `0.38`, both pass the `0.42` ceiling, but the `1.25` multiplier cuts everything beyond `0.31`. This means the query only returns the strongest match instead of padding the list.

Why not just use the relative filter instead? Because a relative cutoff can’t tell a good best match from a bad one.

If a query’s best match is `0.500`, `bestDistance * 1.25 = 0.625`, so the query will return every row under `0.625`, which will include irrelevant jobs. The absolute filter sets a deterministic range and the relative filter tightens that range so the most relevant matches are returned.

Keep in mind the `1.25` multiplier isn't set in stone. Tighter values (`1.10`) prioritize precision, while looser values (`1.5+`) prioritize recall.

The right value depends on the calibration.

---

## 8. The Ingestion Pipeline and Failure Handling

![Diagram of the four-stage ingestion pipeline (SerpApi, Firecrawl, an LLM, and Jina) with an example run where 10 URLs found become 8 scraped pages, 6 extracted jobs, and 6 inserted jobs.](https://cdn.hashnode.com/uploads/covers/64e84c1035c750fdd0bf45bd/8076c9a6-dec6-40a2-834d-714f3f5b79bd.png)

The ingest endpoint (`POST /api/jobs/ingest`) runs 4 stages:

- SerpApi discovers job URLs with Google dorks scoped to ATS platforms.
- Firecrawl scrapes them into Markdown, with retries and a plain HTTP fetch as the fallback.
- An LLM (from OpenRouter) extracts `title`, `company`, `location`, and `skills`.
- Jina embeds the record before it’s inserted with `ON CONFLICT (url) DO NOTHING`.

Each stage calls an external API and can fail. The pipeline isolates failures per item (`Promise.allSettled` for scraping, `try/catch` for extraction) so no one bad URL kills the entire batch.

Per-item failure isolation is why a request that finds 10 URLs can scrape 8, extract 6, and insert only those 6 records.

::: info

The full code is in the [GitHub repo (<VPIcon icon="iconfont icon-github"/>`DeraCodings/semantic_v_keyword_job_search`)](https://github.com/DeraCodings/semantic_v_keyword_job_search).

:::

---

## 9. Limitations and Next Steps

Keyword search misses synonyms (“ui developer” vs “frontend engineer”) and vector search can return false positives. Hybrid systems run both and merge the results.

Here are 2 upgrades that'd make this engine more production-ready:

- **Hybrid ranking:** combine keyword and vector scores using Reciprocal Rank Fusion so every query is scored by both methods and the returned results are merged.
- **Reranking:** Run the top-K vector results through a cross-encoder model that scores each query-document pair directly. Cross-encoders are slower but much more precise than cosine similarity, and they fix exactly the class of false positive from Section 6. ---

## 10. Conclusion

You've learned how to build a job search engine using Postgres and pgvector. You implemented two search methods: keyword search and vector search. You also calibrated a match filter for the vector search since Postgres doesn't have that as a feature.

::: info

The [GitHub repo (<VPIcon icon="iconfont icon-github"/>`DeraCodings/semantic_v_keyword_job_search`)](https://github.com/DeraCodings/semantic_v_keyword_job_search) has everything you need to run the setup from end to end, including the Docker Compose file, the schema, the ingestion pipeline, and both search endpoints.

:::

Rebuild the calibration on your own data and see which queries disagree between the two search methods.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "How to Build a Job Search Engine with PostgreSQL and pgvector",
  "desc": "Job boards allow you to search through their listings for a role that you like and want to apply for. They often do this with a plain old keyword search or the relatively new vector (semantic) search.",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/build-job-search-engine-postgresql-pgvector.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
