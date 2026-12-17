import assert from 'node:assert/strict'
import { catalog, families } from './resolve.mjs'
for (const {tier,host,input,output} of Object.values(families)) {
  assert.ok(['fast','balanced','pro','max'].includes(tier) && input>0 && output>0)
  assert.ok(catalog(host,null,{})(tier,'medium'))
}
const inventory = ['gpt-6.2-sol','gpt-6.11-sol','gpt-7-sol-preview','gpt-8-other'].map(id=>({id,efforts:['high']}))
const choose = catalog('codex',inventory,{})
assert.equal(choose('pro','high'),'gpt-6.11-sol')
assert.equal(choose('pro','medium'),undefined)
assert.equal(catalog('codex',inventory,{balanced:'gpt-6.2-sol'})('balanced','high'),'gpt-6.2-sol')
assert.equal(catalog('agy',[{id:'gemini-4-neon-high'}],{})('pro','medium'),undefined)
