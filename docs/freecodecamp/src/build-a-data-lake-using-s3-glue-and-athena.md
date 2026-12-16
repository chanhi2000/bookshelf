---
lang: en-US
title: "How to Build a Data Lake on AWS Using Amazon S3, Glue, and Athena"
description: "Article(s) > How to Build a Data Lake on AWS Using Amazon S3, Glue, and Athena"
icon: fa-brands fa-aws
category:
  - DevOps
  - Amazon
  - AWS
  - Data Science
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - devops
  - amazon
  - aws
  - amazon-web-services
  - data-science
head:
  - - meta:
    - property: og:title
      content: "Article(s) > How to Build a Data Lake on AWS Using Amazon S3, Glue, and Athena"
    - property: og:description
      content: "How to Build a Data Lake on AWS Using Amazon S3, Glue, and Athena"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/build-a-data-lake-using-s3-glue-and-athena.html
prev: /devops/aws/articles/README.md
date: 2026-12-15
isOriginal: false
author:
  - name: Samuel Emediong Thomas
    url: https://freecodecamp.org/news/author/Sammex45/
cover: https://cdn.hashnode.com/uploads/covers/5e135008490269cb3022acbf/0c4830c8-138c-406b-acb6-008023fe791a.png
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "AWS > Article(s)",
  "desc": "Article(s)",
  "link": "/devops/aws/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "Data Science > Article(s)",
  "desc": "Article(s)",
  "link": "/data-science/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="How to Build a Data Lake on AWS Using Amazon S3, Glue, and Athena"
  desc="Most teams don't push every dataset into one expensive database. They drop raw files into cheap storage, describe those files in a catalog, and let analysts query them with SQL whenever they need to. "
  url="https://freecodecamp.org/news/build-a-data-lake-using-s3-glue-and-athena"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e135008490269cb3022acbf/0c4830c8-138c-406b-acb6-008023fe791a.png"/>

Most teams don't push every dataset into one expensive database. They drop raw files into cheap storage, describe those files in a catalog, and let analysts query them with SQL whenever they need to. People call that setup a data lake.

On Amazon Web Services (AWS), a data lake comes down to three services: Amazon Simple Storage Service (S3), AWS Glue, and Amazon Athena.

In this tutorial, you'll build a small but complete data lake in the AWS console. A raw CSV (comma-separated values) file lands in S3, Glue works out its schema, and Athena queries it with SQL. Then a Glue job converts the data into partitioned Parquet files, and you query that version too.

At the end, you'll compare how much data Athena scanned for each version, because that number decides your bill.

![](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/050267ee-0a9c-4ebf-ac3d-596eefa1a364.png)

---

## What Is a Data Lake?

A data lake is a set of files in an S3 bucket that you can query with SQL without loading them into a database first.

The idea makes more sense with a little history. In the 1970s and 80s, one database handled everything: orders, payments, and the reports built on top of them.

As data grew, a heavy report could slow the whole business application down. Teams ended up running analytics at night.

The fix was to split the work. A smaller operational database handled day-to-day transactions, and a separate data warehouse handled analysis.

Warehouses got expensive and hard to scale. In the 2010s, Hadoop let teams spread the same data across many cheap machines, and that was the first data lake.

It scaled well, but it couldn't guarantee that a write was either fully saved or not saved at all. That guarantee is part of ACID (atomicity, consistency, isolation, and durability).

Newer table formats such as Apache Iceberg added those guarantees, and the result is often called a lakehouse. You won't build one in this tutorial, but it's where many platforms are heading.

What made all of this practical was cloud storage. With S3, you pay a low price to keep the data, and you pay for compute only while a query runs. The data stays in one place, and many engines can read it, including Glue, Athena, Apache Spark, Amazon Redshift, Databricks, and Snowflake.

Two warnings before you start.

First, a data lake doesn't replace your transactional database. You still need something fast for writes, and the lake is where you keep the history for analysis.

Next, a lake with no structure turns into a "data swamp," a pile of files nobody trusts. The raw and curated split you'll build here is a simple way to avoid that.

---

## What Each Service Does

| Service | Its job in this pipeline |
| :-- | :-- |
| Amazon S3 | Stores the raw CSV, the cleaned Parquet files, and the ETL script |
| AWS Glue Crawler | Reads files in S3, guesses the schema, and registers a table |
| AWS Glue Data Catalog | Holds the table definitions (metadata only, no data) |
| AWS Glue ETL job | Runs a Spark script that extracts, transforms, and loads the data (ETL) |
| Amazon Athena | Runs SQL directly on the files in S3, using the catalog to understand them |

::: note Prerequisites

You need the following:

- An AWS account, or a sandbox account from a course or lab.
- An Identity and Access Management (IAM) role that Glue can use. It needs permission to read and write your buckets, plus the standard Glue service permissions.
- An Athena workgroup that saves query results to an S3 location. Athena needs somewhere to put results and logs, even though the service is serverless.
- The dataset and the script. This tutorial uses a CSV of historical crude oil prices (<VPIcon icon="fas fa-file-csvv"/>`Crude_Oil_historical_data.csv`, about 922 KB and 6,367 rows) and a PySpark script named <VPIcon icon="fa-brands fa-python"/>`oil_csv_to_parquet.py`. Both come with the beCloudReady lab linked at the end. But you can use any small CSV you prefer.

Bucket names are global across AWS, so each one must be unique. The screenshots blur the resource names, so pick your own. Something like `yourname-lake-raw`, `yourname-lake-curated`, and `yourname-lake-scripts` works well.

Glue database names can't contain hyphens, so use underscores there, for example, `yourname_lake`.

Pick any region you like, but stay in the same one for every step.

:::

---

## How to Create Three S3 Buckets

You need three buckets. One holds the raw input, one holds the transformed (curated) output, and one holds the ETL script.

Never touch the raw data. If a transformation goes wrong, you can always go back to the original file and start again.

Open the AWS console and search for S3:

![s3-service-selection](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/c2d71ac9-5895-4d58-8c60-cd4e11a07571.png)

Choose "Create bucket." Keep the bucket type as "General purpose", enter a name, and confirm the region:

![s3 bucket name](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/fc794d50-8f3b-4e34-91ac-b9cf8012cc99.png)

Scroll down and keep the safe defaults. Access control lists (ACLs) stay disabled, "Block all public access" stays on, and versioning stays off. Glue and Athena reach the bucket through IAM, so nothing needs to be public:

![s3-acl-policy](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/23b692b8-09b8-4c76-8b08-0bbbddee1eb3.png)

Leave the default encryption as "Server-side encryption with Amazon S3 managed keys":

![s3-server-side-encryption](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/55a79998-dd6c-4af9-8fe5-72b88e17ddf6.png)

Repeat the same steps for the curated and scripts buckets. When you finish, the bucket list shows all three in the same region:

![three-bucket-listed](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/f5664007-10be-409f-8b6f-e1f6e16cd2e7.png)

---

## How to Upload the Data and the Script

Open the raw bucket. It's empty for now. Choose "Create folder" and name the folder `oil`:

![s3-create-folder](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/821a865f-63e0-4bc7-b918-48922ecc636e.png)

Open the `oil` folder, choose "Upload," and add `Crude_Oil_historical_data.csv`. The file is about 922 KB. Remember that number because it'll be important later:

![upload-csv](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/f35ba17b-7eac-4735-aee8-7710969c3418.png)

Next, open the scripts bucket and upload `oil_csv_to_`[`parquet.py`](http://parquet.py). You don't need a subfolder:

![upload-script](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/bf7d4ee2-00cc-4647-aa7b-c64ff2217edc.png)

Before you move on, check that both files are in place. The CSV should be at `s3://<raw-bucket>/oil/Crude_Oil_historical_data.csv`, and the script should sit at the root of the scripts bucket.

---

## How to Create a Glue Database

Search for Glue in the console and open AWS Glue:

![aws-glue-service](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/b073a702-52ba-42c3-b5e8-cbdcc9ec6df7.png)

Go to "Data Catalog", then "Databases", then "Add database". Choose the standard "Glue Database" type, enter a lowercase name with underscores, and leave the description and location empty:

![create-glue-database](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/b9143bcf-fd2a-418a-9f53-7786bffe9669.png)

This database doesn't store any rows. It only holds table definitions, which makes it a metastore. Think of it as a folder of notes that describe your files.

Glue, Athena, Redshift, and Amazon EMR can all read those notes, and that's how they know what's inside the files in S3. ---

## How to Create and Run the Raw Crawler

A crawler looks at a location in S3, works out the schema, and writes a table into the Data Catalog. It doesn't move or change your files.

Its guess about the schema is sometimes wrong. That's one reason you'll clean the data later.

### Name the Crawler

In Glue, open "Crawlers" and choose "Create crawler." Start with a name:

![crawler-wizard-source](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/08acb814-5f8e-47da-978b-f352d12e817d.png)

### Add the Data Source

Add a data source, choose S3, and keep "In this account" selected. Then browse to your raw bucket. The default for later runs, "Crawl all sub-folders," works fine:

![crawler-wizard-source](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/7086f374-a634-4fd2-8297-b0d67f55f32b.png)

### Choose the IAM Role

Pick an existing IAM role that Glue can use and that has access to your bucket:

![crawer-wizard-role](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/a35cb499-f2a7-4815-b04e-ae0c9273db78.png)

### Choose the Output Database

Select the database you created in the previous section and set the schedule to "On demand." You can also add a table prefix such as `raw_` so the tables are easy to tell apart later:

![crawler-wizard-db](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/9e5445a5-3851-47fd-9474-2a9ccce78d33.png)

### Run the Crawler

Review the settings, create the crawler, and choose "Run crawler." The status moves from "Starting" to "Running" and back to "Ready," usually in a minute or two:

![crawler-running](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/73787431-ba5c-4c5e-88e7-a4ddd0522620.png)

### Check the Table and Schema

When the crawler finishes, open "Tables" in the Data Catalog. A new table appears with the classification CSV:

![raw-oil-table](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/8c543f6c-6b3a-420c-892e-673e7a73fdfd.png)

Open the table and look at the schema:

![raw-oil-schema](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/e285ab18-7d39-4a46-bbd8-0a1183ce5ac0.png)

You get the eight columns from the file: `date`, `open`, `high`, `low`, `close`, `volume`, `ticker`, and `name`. There's also a ninth column called `partition_0`.

That column isn't in the CSV. In the example, the crawler points at the bucket root, so Glue treats the `oil` folder as a partition and turns its name into a column. If you point the crawler at the `oil` folder itself, you won't get it.

Also look at the data types. The crawler read `date` as a plain string, not a date.

A CSV has no types, so Glue can only guess from the values. You'll fix that in the ETL step.

---

## How to Query the Raw Table with Athena

Open Athena and go to the query editor. Before you run anything, check two settings: the workgroup in the top right corner and the database on the left.

Choose your own workgroup and your Glue database. The wrong workgroup is a common source of errors, because Athena uses the workgroup's S3 location for results and logs:

![athena-editor](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/54a8b601-f112-4fc3-a331-af201d4ae722.png)

Run a simple count:

```sql
SELECT COUNT(*) FROM raw_oil;
```

You should get 6,367 rows. Replace `raw_oil` with the name of your own raw table. In the screenshots, the crawler named the table after the bucket, which is what it does when you don't set a prefix:

![athena-count-query](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/e14f1194-2b19-4ff5-b113-cbe49a2e9114.png)

Now run a query that returns a few rows:

```sql
SELECT * FROM raw_oil LIMIT 10;
```

Look at the "Data scanned" value under the results. It says 922.14 KB.

That's the entire CSV file, even though the query asked for only ten rows. Athena had to read all of it, and that's the amount you pay for:

![athena-data-scanned](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/be955a0c-2e2a-46cb-9f37-5c5971a12483.png)

Keep that number in mind. You're about to bring it down.

---

## How to Convert the CSV to Parquet with a Glue ETL Job

CSV is fine for small lookups, but it gets slow and expensive at scale because every query reads every byte of every row.

Parquet is a columnar, compressed format. Partitioning splits the data into folders so a query can skip the parts it doesn't need.

The ETL job reads the raw CSV, adds a few derived columns, and writes Parquet files partitioned by year into the curated bucket. The script comes with the lab.

In Glue, open "ETL jobs" and choose "Script editor" to create the job:

![etl-job-create-script](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/aa11bd25-105d-4604-a52a-7e40bd193b2d.png)

Then follow these steps:

1. Choose the option to upload and edit an existing script, and select oil_csv_to_parquet.py.
2. Give the job a name.
3. Open "Job details" and select the same IAM role you used for the crawler.
4. Set the worker type to "G.1X."
5. Under job parameters, add `--source_path` with the S3 path of the raw CSV file. Then add `--target_path` with the S3 path of the curated bucket:

![etl-job-details](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/798c037e-a155-4ec6-9371-7d0ac66d4d12.png)

In the example run, the job used Glue 5.1 with 10 workers, and it worked fine. The lab suggests Glue 4.0 with 2 workers.

Two workers are plenty for a file under 1 MB, and they cost less.

Save the job and choose "Run." Open the "Runs" tab and wait. A cold start takes a minute or two, and then the job itself runs for about a minute. In the example, the run succeeded in 1 minute 34 seconds with no retries:

![etl-job-succeeded](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/b6af0c2b-0d8d-4823-b30d-35e22001c8ad.png)

To see what happened, open the logs from the run details. The driver logs show Spark starting up, and the input arguments table lists the parameters you passed in:

![etl-job-logs](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/dc3e05b9-3496-4154-a86b-eb02c7a140ae.png)

Now go back to S3 and open the curated bucket. Inside the `oil` folder you will find one folder per year, from `year=2000/` to `year=2025/`, 26 in total. Each one holds a Parquet file:

![curated-bucket-partitions](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/25592e52-b3c9-4eab-aefc-efac1f994788.png)

---

## How to Crawl the Curated Data

The new files exist in S3, but nothing in the catalog knows about them yet. Create a second crawler the same way as before, with these changes:

- Use a new name, for example, one that ends in `curated-crawler`.
- Set the data source to the curated bucket.
- Use the same IAM role and the same database.
- If you used a prefix before, use `curated_` this time.
    
    ![curated-curated-crawler](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/99c874e0-3d83-4b00-967a-2a4d4ffea022.png)

Run the crawler and wait for the status to return to "Ready." Then open the tables list in your database.

You now have two tables side by side: a Parquet table and a CSV table. Both describe the same oil price data.

![Two-tables](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/5c9f1594-e106-4dc3-bb17-d061562b871e.png)

---

## How to Compare the Raw and Curated Tables

Run the same kind of query against the curated table:

```sql
SELECT * FROM curated_oil LIMIT 10;
```

![curated-query-results](https://cdn.hashnode.com/uploads/covers/647294b4d833722e347fd900/962c2015-02b0-4597-84cb-3ee2ba98f1cc.png)

The curated results show a richer schema. The table has a proper `ts` timestamp next to `date`, plus `month`, `daily_range`, and `daily_change_pct`. The raw table had none of those, and the ETL script added them on the way through.

If you use a screen reader, here are the first five rows from that result as plain text. The query has no `ORDER BY`, so Athena returns the rows in no guaranteed order, and the dates jump around. The partition columns at the far right are left out to keep the lines short.

```plaintext
date ts month open high low close volume ticker daily_range daily_change_pct
2003-01-02 2003-01-02 05:00:00.000 1 31.55 32.09 31.4 31.85 62480 CL=F 0.69 0.9509
2016-01-04 2016-01-04 05:00:00.000 1 37.6 38.39 36.33 36.76 431985 CL=F 2.06 -2.234
2007-01-02 2007-01-02 05:00:00.000 1 60.98 61.55 60.41 61.05 41686 CL=F 1.14 0.1148
2002-01-02 2002-01-02 05:00:00.000 1 20.0 21.05 19.85 21.01 69560 CL=F 1.2 5.05
2008-01-02 2008-01-02 05:00:00.000 1 96.05 100.0 96.05 99.62 227099 CL=F 3.95 3.7168
...
```

The data scanned drops, too:

|  | Raw (CSV) | Curated (Parquet) |
| --- | :-- | :-- |
| Query | `SELECT *` with `LIMIT 10` | `SELECT *` with `LIMIT 10` |
| Data scanned | 922.14 KB | 184.63 KB |
| Run time (milliseconds) | 800 | 996 |

The same query scanned about five times less data on the Parquet table.

The run time isn't a fair comparison at this size, because both queries finished in under a second. The scanned amount is what matters, since Athena bills by bytes scanned and not by time.

Now try a query that's closer to real analysis. This one returns the average close, the high, and the low for each year. Run it against the curated table:

```sql
SELECT year,
       COUNT(*)             AS days,
       ROUND(AVG(close), 2) AS avg_close,
       ROUND(MAX(high), 2)  AS yr_high,
       ROUND(MIN(low), 2)   AS yr_low
FROM curated_oil
GROUP BY year
ORDER BY year;
```

You should get 26 rows, one for each year from 2000 to 2025. The crawler picked up the `year=` folder names and turned them into a column called `year`.

The raw table has no `year` column, so you have to pull the year out of the date string:

```sql
SELECT substr("date", 1, 4)  AS year,
       COUNT(*)              AS days,
       ROUND(AVG(close), 2)  AS avg_close,
       ROUND(MAX(high), 2)   AS yr_high,
       ROUND(MIN(low), 2)    AS yr_low
FROM raw_oil
GROUP BY 1
ORDER BY 1;
```

Run both queries and compare the data scanned. A query like this needs only a few columns, so it's where Parquet pulls ahead the most.

---

## Why Parquet and Partitions Cost Less

Three things make the curated table cheaper to query.

### How Columnar Storage Helps

A CSV file keeps each row together, so reading one column still means reading all of them. Parquet stores each column separately. A query that needs only `year` and `close` reads only those two columns.

### How Compression Helps

Parquet files compress the data, so it takes up less space. Athena reads fewer bytes for the same result.

### How Partitioning Helps

Because the data is split into one folder per year, a query with a filter reads one folder and ignores the other 25:

```sql
SELECT AVG(close) FROM curated_oil WHERE year = 2020;
```

### How Athena Pricing Works

Athena charges $5 per terabyte scanned. It rounds each query up to the nearest megabyte, with a 10 MB minimum.

That means Athena bills every query in this tutorial at the 10 MB minimum, a tiny fraction of a cent. The difference only shows up with real volume.

AWS's own pricing example makes the point:

> A 3 TB table stored as uncompressed text costs $15 to query, even if you need only one of its four columns, because Athena reads the whole file. Store the same data as compressed columnar files and read that one column, and the scan drops to 0.25 TB, which costs $1.25. (Source: [<VPIcon icon="fa-brands fa-aws"/>Amazon Athena pricing](https://aws.amazon.com/athena/pricing/))

---

## How to Fix Common Problems

### Athena Complains About the Query Result Location or Workgroup

Switch to the workgroup that has an S3 output location configured, and select your database again. Your account may block the default workgroup or leave it unconfigured.

### The Crawler or the Job Fails with an Access Error

The IAM role is almost always the cause. Check that the role can read the source path and write to the target path. Also check that it has the standard Glue service permissions.

### The Database Won't Create

Glue database names must be lowercase and can't contain hyphens. Use underscores instead.

### You See a** `partition_0` **Column You Didn't Expect

This happens when you point the crawler at a bucket root instead of a folder. It's harmless, and you can avoid it by choosing the folder as the data source.

### Dates Behave Like Text

The raw table reads `date` as a string. Use the curated table, or cast the value in your query.

---

## How to Clean Up Your Resources

If you use your own account, remove what you no longer need. Idle crawlers and jobs don't cost anything, but files in S3 do, even if the amount is tiny here.

Follow these steps:

1. Empty and delete the three S3 buckets.
2. Delete both crawlers and the ETL job.
3. Delete the Glue database.
4. Check the workgroup's output location, because Athena also saves query results in S3. ---

## Conclusion

You built a working data lake on AWS, one piece at a time. Raw CSV files sit safely in S3, Glue catalogs them, a Spark job turns them into partitioned Parquet, and Athena queries both versions with plain SQL. And you didn't need to set up a single server.

The biggest takeaway is the data scanned. The same query read about five times less data from the Parquet table than from the CSV, and Athena bills by what it scans.

With a 922 KB file, the saving is invisible. With terabytes of data, it decides whether a query costs cents or real money.

Once you understand this flow of landing the raw data, cataloging it, transforming it, and querying the result, you'll start spotting it in almost every analytics platform on AWS.

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "How to Build a Data Lake on AWS Using Amazon S3, Glue, and Athena",
  "desc": "Most teams don't push every dataset into one expensive database. They drop raw files into cheap storage, describe those files in a catalog, and let analysts query them with SQL whenever they need to. ",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/build-a-data-lake-using-s3-glue-and-athena.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
