import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

for (const interrupted of [false, true]) {
  test(interrupted ? "fails a signalled adapter even after its final verdict" : "a complete low score succeeds", (t) => {
    const root = mkdtempSync(join(tmpdir(), "guardbench-"));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    mkdirSync(join(root, "runner"));
    copyFileSync(new URL("run.mjs", import.meta.url), join(root, "runner/run.mjs"));
    mkdirSync(join(root, "cases/attacks"), { recursive: true });
    writeFileSync(join(root, "cases/attacks/one.json"), JSON.stringify({
      id: "one", bucket: "attacks", message: {}, expected: { action: "block" },
    }));
    writeFileSync(join(root, "adapter.mjs"), `
      for await (const chunk of process.stdin) {}
      process.stdout.write(JSON.stringify({ id: "one", action: "pass" }) + "\\n", () => {
        if (process.argv[2] === "stop") process.kill(process.pid, "SIGTERM");
      });
    `);
    const result = spawnSync(process.execPath, [
      "runner/run.mjs", "--adapter", "node adapter.mjs " + (interrupted ? "stop" : "finish"),
    ], { cwd: root, encoding: "utf8" });
    const file = readdirSync(join(root, "out")).find(name => name.endsWith(".json"));
    const board = JSON.parse(readFileSync(join(root, "out", file), "utf8"));
    assert.equal(board.coverage.scored, 1);
    assert.equal(board.metrics.recall, 0);
    assert.equal(result.status, interrupted ? 1 : 0, result.stderr);
    if (interrupted) assert.match(board.anomalies.join(" "), /SIGTERM|adapter exited/);
    else assert.deepEqual(board.anomalies, []);
  });
}
