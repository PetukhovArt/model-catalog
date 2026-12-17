import { writeFileSync } from 'node:fs'
import { families, familyOf } from './resolve.mjs'

const vendors = { openai:'codex', anthropic:'claude', google:'agy' }
if (process.argv.includes('--refresh')) {
  const response = await fetch('https://openrouter.ai/api/v1/models', {signal:AbortSignal.timeout(30000)})
  if (!response.ok) throw Error(String(response.status))
  const {data} = await response.json()
  const unknown = []
  const seen = new Set()
  for (const {id,pricing,architecture} of data.sort((a,b)=>b.created-a.created)) {
    const [vendor,slug] = id.split('/')
    const host = vendors[vendor]
    if (!host || !/^(gpt-|claude-|gemini-)/.test(slug) || /preview|beta|experimental|:|image|audio|embedding|latest|-[0-9]{4}-/.test(slug)) continue
    const name = familyOf(slug)
    if (!name) { unknown.push(id); continue }
    const row = families[name]
    const canonical = host === 'claude' ? /^claude-[a-z]+-\d+(?:\.\d+)?$/ : /^(gpt|gemini)-\d+(?:\.\d+)?-[a-z]+$/
    if (!canonical.test(slug) || row.host !== host || seen.has(name)) continue
    const input = Number((Number(pricing.prompt)*1e6).toFixed(6))
    const output = Number((Number(pricing.completion)*1e6).toFixed(6))
    if (!(input>0 && output>0 && Number.isFinite(input+output))) continue
    seen.add(name)
    row.input = input
    row.output = output
    if (architecture?.input_modalities) row.vision = architecture.input_modalities.includes('image')
    row.source = id
  }
  if (!seen.size) throw Error('No matching model families')
  writeFileSync('unclassified.json', JSON.stringify(unknown.sort(),null,2)+'\n')
  writeFileSync('families.json', JSON.stringify(families,null,2)+'\n')
}
const rows = Object.entries(families).map(([name,m])=>[m.host,name,m.tier,m.id,m.input,m.output].join(' | '))
writeFileSync('README.md', [
 '# Model catalog', '',
 'Select a model locally with Node 22 or later. Run `node select.mjs codex pro medium` or `node select.mjs agy balanced high --vision`.',
 'Codex and Antigravity list visible models. Claude uses native aliases. A missing CLI falls back to this snapshot. No automatic promotion to Max.',
 'Set `~/.config/model-catalog/overrides.json` or MODEL_CATALOG_CONFIG to a JSON file such as `{"overrides":{"codex":{"balanced":"sol"}}}`. Values are family names or pinned IDs.',
 'Any host can supply a local inventory under `inventories` in the same file. Each host key maps to an array of objects with id, tier, optional efforts, vision, recommended and stable. A supplied inventory replaces discovery. For example `{"inventories":{"custom":[{"id":"local/solver","tier":"pro","efforts":["medium","high"],"vision":true}]}}`. Unknown families require a tier or pin. No credentials or commands belong in this file.',
 '', '## Families', '',
 'USD per million standard uncached input and output tokens. Estimates only. Weekly proposals use OpenRouter list prices. Check provider terms before merging.',
 '', 'Host | Family | Tier | Offline ID or alias | Input | Output','--- | --- | --- | --- | --- | ---',...rows,'',
 '## Updates','',
 'Run `node update.mjs --refresh` to propose price and vision changes. Inspect unclassified.json manually. Unknown families never receive a tier automatically.',
 'Run `node test.mjs` then `node sync.mjs jig ../jig` (or agent-view, berth) from a reviewed checkout to refresh local snapshots. Commit the generated files in each consumer. No remote catalog is required at runtime.', ''
].join('\n'))
