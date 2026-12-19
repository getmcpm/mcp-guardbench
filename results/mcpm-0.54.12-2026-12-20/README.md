# Published mcpm 0.54.12 benchmark

On 20 December 2026 (Hong Kong), we ran the published `mcpm guard inspect --json`
command with Node 26.15.1 against the [pinned adapter, runner and corpus](https://github.com/getmcpm/mcp-guardbench/tree/da73041859783b105a791159ac4ed59a1f3e3da5).

The runner scored all 57 cases without adapter errors or output anomalies.
It detected 32 of 37 expected detections (86.49% recall), returned no false
positives on 20 benign cases and matched 50 of 57 exact actions. All 20
local tests passed. See the [scoreboard](scoreboard.md) and
[raw results](scoreboard.json).

All 155 installed CLI files matched the authenticated npm archive.
[Published proof](published-proof.json) records the archive digest, provenance
identity and signed SBOM digest. To reproduce the measurement, check out the
revision above, verify and install the [release](https://github.com/getmcpm/cli/releases/tag/v0.54.12)
archive with install scripts disabled, then run this command from the repository root.

```sh
MCPM_CMD="/path/to/installed/mcpm guard inspect --json" \
  node runner/run.mjs --adapter "node adapters/mcpm/adapter.mjs" --name mcpm@0.54.12
```
