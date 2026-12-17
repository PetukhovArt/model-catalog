import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
const targets = { jig: 'src/tiers/catalog', 'agent-view': 'skills/verify/catalog', berth: 'apps/web/src/shared/lib/model-catalog' }
const [target, root] = process.argv.slice(2)
if (!Object.hasOwn(targets, target) || !root) throw Error('Usage: node sync.mjs <jig|agent-view|berth> <checkout>')
const dest = join(root, targets[target])
mkdirSync(dest, {recursive:true})
const files = ['families.json']
if (target !== 'berth') files.push('resolve.mjs', target === 'jig' ? 'resolve.d.mts' : 'select.mjs')
for (const file of files) copyFileSync(new URL(file,import.meta.url), join(dest,file))
