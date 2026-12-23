# Dispatch events (draft)

The parser's output. #1 turns this into a JSON Schema.

| Event | Meaning | Key fields |
|---|---|---|
| `picked_up` | Freight loaded and departed shipper | load_ref, time, location |
| `delivered` | Freight delivered | load_ref, time, location, pod |
| `eta_update` | New estimated arrival | load_ref, eta, stop |
| `delayed` | Running late | load_ref, reason, new_eta |
| `detention_start` / `detention_end` | Waiting past free time | load_ref, time, stop |
| `exception` | Breakdown, refusal, damage, OS&D, other | load_ref, kind, detail |

Every event carries `source` (`email` or `sms`), `raw_ref` (message id) and `confidence` (0–1). Times are ISO 8601 with offset; city/state are normalized.
