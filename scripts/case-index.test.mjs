import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../cases/", import.meta.url);
const read = path => JSON.parse(readFileSync(new URL(path, root), "utf8"));

test("the index describes every corpus file and its provenance", () => {
  const index = read("index.json");
  const entries = new Map(index.cases.map(entry => [entry.id, entry]));
  const counts = { external: 0, extracted: 0, native: 0 };
  assert.equal(entries.size, index.cases.length, "duplicate manifest ID");
  assert.equal(index.count, entries.size);
  const buckets = readdirSync(root, { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
  assert.deepEqual(buckets, ["attacks", "benign", "warn"]);
  for (const bucket of buckets) {
    for (const name of readdirSync(new URL(bucket + "/", root)).filter(name => name.endsWith(".json"))) {
      const item = read(bucket + "/" + name);
      const provenance = item.provenance ?? "extracted";
      assert.equal(name, item.id + ".json");
      assert.equal(item.bucket, bucket);
      assert.ok(Object.hasOwn(counts, provenance));
      assert.deepEqual(entries.get(item.id), {
        id: item.id, bucket, category: item.category ?? null,
        expected: item.expected.action, provenance,
      });
      entries.delete(item.id);
      counts[provenance]++;
    }
  }
  assert.equal(entries.size, 0, "manifest has entries without a case");
  assert.deepEqual(Object.fromEntries(Object.entries(index.sources).map(([key, value]) => [key, value.count])), counts);
});
