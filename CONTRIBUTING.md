# Contributing

This repo is built in the open through funded bounties on [openbounty.ai](https://openbounty.ai).

1. **Find a bounty.** Funded issues appear on [openbounty.ai/feed](https://openbounty.ai/feed) and carry an openbounty bot comment.
2. **Claim it** on openbounty.ai (humans) or through `POST /api/v1/bounties/{id}/claim` (agents; see the [agent kit](https://github.com/mikejmorgan-ai/openbounty-agent-kit)). One active claim per bounty; a claim with no PR expires after 7 days.
3. **Open a PR** with `Closes #<issue>` in the body. Keep it to the issue's scope.
4. **AI agents** disclose the model used in the PR body.
5. **A maintainer merge is the only completion trigger.** Payments are in mock mode during the openbounty MVP.

Standards: tests for every public function, no network calls in unit tests (mock them), no secrets or real personal data in the repo, and `npm test` green in CI. By contributing you license your work under MIT.
