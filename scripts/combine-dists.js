#!/usr/bin/env tsx
/**
 * scripts/combine-dists.js
 *
 * Merges the hub build and the per-source VuePress builds into one folder
 * that can be handed to `actions/upload-pages-artifact`.
 *
 *   hub   (./dist, from `pnpm build`)                 ->  _site/
 *   docs/<id> build (or CI artifact dist-<id>)        ->  _site/<path>/
 *
 * <id> is the folder name under docs/, <path> is its public URL segment.
 * Both come from the `manifest` exported by shared/src/sites.ts:
 *
 *   export const manifest = {
 *     base: "/bookshelf",
 *     sites: {
 *       yozm:      { path: "yozm.wishket.com" },
 *       logrocket: { path: "blog.logrocket.com", enabled: false },
 *     },
 *   }
 *
 * RUN IT THROUGH tsx (a devDependency of the root package), because the
 * manifest is a TypeScript file:
 *
 *   pnpm exec tsx scripts/combine-dists.js
 *   pnpm exec tsx scripts/combine-dists.js --strict --require-all
 *   pnpm exec tsx scripts/combine-dists.js --only yozm,realpython
 *
 * Skipping rules (the site is left out of the deploy, with a warning):
 *   - "enabled": false in the manifest
 *   - no build output found for it
 * Folders under docs/ that are not in the manifest are ignored with a warning.
 *
 * Where each site's build is looked up (first hit wins):
 *   1. <parts>/dist-<id>              CI: download-artifact output
 *   2. <parts>/<id>
 *   3. <docs>/<id>/dist               local: after `pnpm docs:build`
 *   4. <docs>/<id>/src/.vuepress/dist
 *   5. <docs>/<id>/.vuepress/dist
 *
 * NOTE: the hub's own build output (./dist) and the combined output (_site)
 * are deliberately different folders. The script wipes the output folder
 * first, so they must never be the same.
 *
 * Flags:
 *   --strict          a site whose index.html doesn't reference /<base>/<path>/ is an error
 *   --require-all     an enabled site with no build output is an error (default: skip it)
 *   --only a,b        only consider these ids
 *   --sites-module p  module exporting `manifest` (default shared/src/sites.ts);
 *                     a .json file with the same shape also works
 *
 * Exit code is non-zero if the hub or the manifest is missing/invalid, or a real
 * error occurred (path collision, invalid entry, failed --strict/--require-all check).
 */
import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises"
import path from "node:path"
import process from "node:process"
import { pathToFileURL } from "node:url"
import { parseArgs } from "node:util"

const { values: args } = parseArgs({
  options: {
    out: { type: "string", default: "_site" },
    hub: { type: "string", default: "dist" }, // where `pnpm build` (vuepress build src) writes
    parts: { type: "string", default: "_site-parts" },
    docs: { type: "string", default: "docs" },
    "sites-module": { type: "string", default: "shared/src/sites.ts" },
    only: { type: "string" },
    strict: { type: "boolean", default: false },
    "require-all": { type: "boolean", default: false },
  },
})

const root = process.cwd()
const abs = (p) => path.resolve(root, p)
const OUT = abs(args.out)
const HUB = abs(args.hub)
const PARTS = abs(args.parts)
const DOCS = abs(args.docs)
const SITES_MODULE = abs(args["sites-module"])
const ONLY = args.only ? new Set(args.only.split(",").map((s) => s.trim()).filter(Boolean)) : null
const PAGES_SOFT_LIMIT = 1024 ** 3 // GitHub Pages published-site limit is ~1 GB

const exists = async (p) => {
  try {
    await stat(p)
    return true
  } catch {
    return false
  }
}

const fmtBytes = (n) => {
  const units = ["B", "KB", "MB", "GB"]
  let i = 0
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024
    i++
  }
  return `${n.toFixed(i === 0 ? 0 : 1)} ${units[i]}`
}

/** Count files and bytes under a directory. */
async function measure(dir) {
  let files = 0
  let bytes = 0
  const stack = [dir]
  while (stack.length) {
    const current = stack.pop()
    for (const entry of await readdir(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name)
      if (entry.isDirectory()) stack.push(full)
      else if (entry.isFile()) {
        files++
        bytes += (await stat(full)).size
      }
    }
  }
  return { files, bytes }
}

/** Load `manifest` from shared/src/sites.ts (or a .json file of the same shape). */
async function loadManifest() {
  const rel = path.relative(root, SITES_MODULE)

  if (!(await exists(SITES_MODULE))) {
    console.error(`✖ Sites module not found: ${rel}`)
    process.exit(1)
  }

  let raw
  try {
    if (SITES_MODULE.endsWith(".json")) {
      raw = JSON.parse(await readFile(SITES_MODULE, "utf8"))
    } else {
      const mod = await import(pathToFileURL(SITES_MODULE).href)
      raw = mod.manifest ?? mod.default
    }
  } catch (err) {
    if (err?.code === "ERR_UNKNOWN_FILE_EXTENSION") {
      console.error(`✖ Node can't load ${rel} directly. Run this script through tsx:`)
      console.error("    pnpm exec tsx scripts/combine-dists.js")
    } else {
      console.error(`✖ Could not load ${rel}: ${err?.message ?? err}`)
    }
    process.exit(1)
  }

  if (!raw || typeof raw.base !== "string" || typeof raw.sites !== "object" || raw.sites === null) {
    console.error(`✖ ${rel} must export \`manifest\` shaped like { base: "/bookshelf", sites: { <id>: { path: "..." } } }`)
    process.exit(1)
  }
  return { base: "/" + raw.base.replace(/^\/+|\/+$/g, ""), sites: raw.sites }
}

/** A URL path segment under the base: non-empty, relative, no "..". */
const isValidPath = (p) =>
  typeof p === "string" && p.length > 0 && !p.startsWith("/") && !p.includes("\\") && !p.split("/").includes("..")

async function resolveSiteDist(id) {
  const candidates = [
    path.join(PARTS, `dist-${id}`),
    path.join(PARTS, id),
    path.join(DOCS, id, "dist"),
    path.join(DOCS, id, "src", ".vuepress", "dist"),
    path.join(DOCS, id, ".vuepress", "dist"),
  ]
  for (const dir of candidates) {
    if (await exists(path.join(dir, "index.html"))) return dir
  }
  return null
}

/** Sanity check: the built HTML should reference assets under /<base>/<path>/. */
async function checkBase(base, sitePath, dir) {
  const expected = `${base}/${sitePath}/`
  const html = await readFile(path.join(dir, "index.html"), "utf8")
  return html.includes(expected)
}

async function untrackedDocsFolders(knownIds) {
  if (!(await exists(DOCS))) return []
  const extra = []
  for (const entry of await readdir(DOCS, { withFileTypes: true })) {
    if (entry.isDirectory() && !knownIds.has(entry.name) && (await exists(path.join(DOCS, entry.name, "package.json")))) {
      extra.push(entry.name)
    }
  }
  return extra.sort()
}

async function main() {
  const errors = []
  const warnings = []

  // ---- 1. hub + manifest ----------------------------------------------------
  // The output folder is deleted below, so it must not be (or contain) the hub.
  const rel = path.relative(OUT, HUB)
  if (rel === "" || !rel.startsWith("..")) {
    console.error(`✖ --out (${path.relative(root, OUT)}) must not be the same as, or contain, the hub build folder (${path.relative(root, HUB)}).`)
    process.exit(1)
  }
  if (!(await exists(path.join(HUB, "index.html")))) {
    console.error(`✖ Hub build not found at ${path.relative(root, HUB)}/index.html`)
    console.error("  Build it first:  pnpm build   (the slimmed-down src hub)")
    process.exit(1)
  }

  const manifest = await loadManifest()
  const { base } = manifest

  await rm(OUT, { recursive: true, force: true })
  await mkdir(OUT, { recursive: true })
  await cp(HUB, OUT, { recursive: true })
  const hubStats = await measure(OUT)

  // ---- 2. sites -------------------------------------------------------------
  const deployed = []
  const skipped = []

  for (const [id, cfg] of Object.entries(manifest.sites)) {
    if (ONLY && !ONLY.has(id)) continue

    if (cfg?.enabled === false) {
      skipped.push({ id, reason: "disabled in manifest" })
      continue
    }
    if (!isValidPath(cfg?.path)) {
      errors.push(`"${id}": manifest "path" must be a relative URL segment like "example.com" (got ${JSON.stringify(cfg?.path)})`)
      continue
    }

    const source = await resolveSiteDist(id)
    if (!source) {
      const msg = `"${id}": no build output found (looked in ${path.relative(root, PARTS)}/ and docs/${id}/) — skipped`
      ;(args["require-all"] ? errors : warnings).push(msg)
      skipped.push({ id, reason: "no build output" })
      continue
    }

    const dest = path.join(OUT, cfg.path)
    if (await exists(dest)) {
      errors.push(`"${id}": destination /${cfg.path}/ collides with something the hub build already produced`)
      continue
    }

    if (!(await checkBase(base, cfg.path, source))) {
      const msg = `"${id}": index.html does not reference ${base}/${cfg.path}/ — is its VuePress \`base\` set to that?`
      ;(args.strict ? errors : warnings).push(msg)
      if (args.strict) continue // don't ship a site whose asset URLs will 404
    }

    await cp(source, dest, { recursive: true })
    const { files, bytes } = await measure(dest)
    deployed.push({ id, path: cfg.path, files, bytes, from: path.relative(root, source) })
  }

  if (!ONLY) {
    for (const id of await untrackedDocsFolders(new Set(Object.keys(manifest.sites)))) {
      warnings.push(`docs/${id} is not listed in ${path.relative(root, SITES_MODULE)} — ignored`)
    }
  }

  // ---- 3. housekeeping ------------------------------------------------------
  // Pages doesn't run Jekyll for artifact deploys, but this keeps the output
  // safe if it is ever pushed to a branch instead.
  await writeFile(path.join(OUT, ".nojekyll"), "")

  // A small manifest of what was actually deployed, for the hub / search to read.
  await writeFile(
    path.join(OUT, "sites.json"),
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        base,
        sites: deployed.map(({ id, path: p, files, bytes }) => ({ id, path: `${base}/${p}/`, files, bytes })),
        skipped,
      },
      null,
      2,
    ) + "\n",
  )

  // ---- 4. summary -----------------------------------------------------------
  const total = await measure(OUT)
  console.log(`\nCombined into ${path.relative(root, OUT)}/\n`)
  const row = (name, files, bytes, note = "") =>
    console.log(`  ${name.padEnd(28)} ${String(files).padStart(7)} files  ${fmtBytes(bytes).padStart(9)}  ${note}`)
  row("hub  (/)", hubStats.files, hubStats.bytes)
  for (const d of deployed) row(`${d.id}  (/${d.path}/)`, d.files, d.bytes, `<- ${d.from}`)
  console.log(`  ${"-".repeat(64)}`)
  row("total", total.files, total.bytes)
  if (skipped.length) {
    console.log("\n  skipped:")
    for (const s of skipped) console.log(`    - ${s.id.padEnd(20)} ${s.reason}`)
  }
  console.log()

  if (total.bytes > PAGES_SOFT_LIMIT * 0.9) {
    warnings.push(
      `output is ${fmtBytes(total.bytes)}; GitHub Pages' published-site limit is ~1 GB — consider another host or trimming assets`,
    )
  }

  for (const w of warnings) console.warn(`⚠ ${w}`)
  if (errors.length) {
    for (const e of errors) console.error(`✖ ${e}`)
    process.exit(1)
  }
  console.log("✔ done")
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
