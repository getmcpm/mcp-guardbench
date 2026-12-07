# Published mcpm 0.54.8 benchmark

Measured on 2026-12-07 (Hong Kong) through the public `mcpm guard inspect --json` command.
The existing adapter and runner scored all 57 cases with Node 26.12.1 from corpus
commit `5fcdd3c52ef3ddb4f2606d5395a751637f3e40ee`. All 14 adapter tests passed.
Recall was 86.49%, with zero false positives and 50 of 57 exact actions.

The scripts-disabled installation matched the authenticated npm archive.
[`published-proof.json`](published-proof.json) records its digest, provenance
verification, and signed SBOM.

To reproduce, install that archive after verifying its digest and run:

```sh
MCPM_CMD="/path/to/installed/mcpm guard inspect --json" \
  node runner/run.mjs --adapter "node adapters/mcpm/adapter.mjs" --name mcpm@0.54.8
```
