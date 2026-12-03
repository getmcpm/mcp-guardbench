# Published mcpm 0.54.7 benchmark

Measured on 2026-12-03 (Hong Kong) through the public `mcpm guard inspect --json` command.
The existing adapter and runner scored all 57 cases with Node 26.12.1 from corpus
commit `b02937561cfbbbc91972213bce748dbc9aac0ed3`. All 14 adapter tests passed.
Recall was 86.49%, with zero false positives and 50 of 57 exact actions.

The scripts-disabled installation matched the authenticated npm archive.
[`published-proof.json`](published-proof.json) records its digest, provenance
verification, and signed SBOM.

To reproduce, install that archive after verifying its digest and run:

```sh
MCPM_CMD="/path/to/installed/mcpm guard inspect --json" \
  node runner/run.mjs --adapter "node adapters/mcpm/adapter.mjs" --name mcpm@0.54.7
```
