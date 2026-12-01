# Published mcpm 0.54.6 benchmark

Measured on 2026-12-01 (JST) through the public `mcpm guard inspect --json` command.
The existing adapter and runner scored all 57 cases with Node 26.11.1 from corpus
commit `4c765a5c8f969db2d68fc7103b2be6b021ad032f`. All 14 adapter tests passed.
Recall was 86.49%, with zero false positives and 50 of 57 exact actions.

The scripts-disabled installation matched the authenticated npm archive.
[`published-proof.json`](published-proof.json) records its digest, provenance
verification, and signed SBOM.

To reproduce, install that archive after verifying its digest and run:

```sh
MCPM_CMD="/path/to/installed/mcpm guard inspect --json" \
  node runner/run.mjs --adapter "node adapters/mcpm/adapter.mjs" --name mcpm@0.54.6
```
