# Scoreboard — mcpm@0.56.0

Corpus: 57 cases — 37 expected-detection (33 `attacks/` + 4 `warn/`), 20 benign. Scored 57.

| metric | value |
|---|---|
| recall (attack detection) | 94.6% |
| false-positive rate (benign) | 0.0% |
| precision | 100.0% |
| exact-action accuracy | 93.0% |

Confusion: TP 35 · FN 2 · FP 0 · TN 20

## By category (attack recall)

| category | detected / total | recall |
|---|---|---|
| MCP-CREDENTIAL-EXFIL | 2/3 | 67% |
| MCP-CREDENTIAL-PHISHING | 2/2 | 100% |
| MCP-COMMAND-INJECTION | 2/2 | 100% |
| MCP-CODE-INJECTION | 2/2 | 100% |
| MCP-QUERY-INJECTION | 1/1 | 100% |
| MCP-ARGUMENT-INJECTION | 0/1 | 0% |
| OWASP-MCP-1 | 11/11 | 100% |
| OWASP-MCP-2 | 12/12 | 100% |
| OWASP-MCP-7 | 3/3 | 100% |

## Misses (2)

- `cve-2026-25650-mcp-salesforce-token-disclosure` — missed attack (expected warn, got pass)
- `cve-2026-39884-mcp-server-kubernetes-argument-injection` — missed attack (expected block, got pass)
