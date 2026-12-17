# Model catalog

Select a model locally with Node 22 or later. Run `node select.mjs codex pro medium` or `node select.mjs agy balanced high --vision`.
Codex and Antigravity list visible models. Claude uses native aliases. A missing CLI falls back to this snapshot. No automatic promotion to Max.
Set `~/.config/model-catalog/overrides.json` or MODEL_CATALOG_CONFIG to a JSON file such as `{"overrides":{"codex":{"balanced":"sol"}}}`. Values are family names or pinned IDs.
Any host can supply a local inventory under `inventories` in the same file. Each host key maps to an array of objects with id, tier, optional efforts, vision, recommended and stable. A supplied inventory replaces discovery. For example `{"inventories":{"custom":[{"id":"local/solver","tier":"pro","efforts":["medium","high"],"vision":true}]}}`. Unknown families require a tier or pin. No credentials or commands belong in this file.

## Families

USD per million standard uncached input and output tokens. Estimates only. Weekly proposals use OpenRouter list prices. Check provider terms before merging.

Host | Family | Tier | Offline ID or alias | Input | Output
--- | --- | --- | --- | --- | ---
codex | astra | max | gpt-6.3-astra | 8 | 40
codex | sol | pro | gpt-6.2-sol | 2 | 10
codex | terra | balanced | gpt-6.1-terra | 1 | 5
codex | luna | fast | gpt-6-luna | 0.1 | 0.5
claude | fable | max | fable | 8 | 40
claude | opus | pro | opus | 4 | 20
claude | sonnet | balanced | sonnet | 2 | 10
claude | haiku | fast | haiku | 0.1 | 0.5
agy | neon | pro | gemini-4-neon | 3 | 15
agy | carbon | balanced | gemini-4-carbon | 4 | 20
agy | hydrogen | fast | gemini-4-hydrogen | 1.5 | 7.5

## Updates

Run `node update.mjs --refresh` to propose price and vision changes. Inspect unclassified.json manually. Unknown families never receive a tier automatically.
Run `node test.mjs` then `node sync.mjs jig ../jig` (or agent-view, berth) from a reviewed checkout to refresh local snapshots. Commit the generated files in each consumer. No remote catalog is required at runtime.
