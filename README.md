# dispatch-event-parser

Open-source parsing for the shipment updates that land in a dispatcher's inbox and text thread every day ("loaded, rolling to Dallas, ETA 4pm", "stuck at receiver, no doors"), turned into structured events a TMS or dashboard can use.

> **Status:** early. Each piece is being built as a funded bounty on [openbounty.ai](https://openbounty.ai). Payments are in mock mode during the openbounty MVP.

## Getting started

Requirements: Node 22+.

```bash
git clone https://github.com/mikejmorgan-ai/dispatch-event-parser
cd dispatch-event-parser
npm test
```

Draft event list: [docs/EVENTS.md](docs/EVENTS.md).

## Roadmap

| Piece | Issue |
|---|---|
| Event JSON Schema and validator | #1 |
| Labeled synthetic message corpus | #2 |
| Rules-based parser with confidence | #3 |
| Email (.eml) and SMS webhook input adapters | #4 |
| CLI and accuracy report | #5 |

## Privacy

The repo contains only synthetic messages. Never commit real driver, broker or customer messages.

## License

MIT © 2026 AI Venture Holdings LLC. All rights reserved by AIVH LLC except as granted by the MIT License.
