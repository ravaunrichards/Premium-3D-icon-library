import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const c=JSON.parse(fs.readFileSync(new URL('../catalogue/MASTER-CATALOGUE.json',import.meta.url),'utf8'))
test('catalogue IDs are unique',()=>assert.equal(new Set(c.icons.map(x=>x.id)).size,c.icons.length))
test('44 production icon IDs are integrated',()=>assert.equal(c.integratedCount,44))
test('all entries have metadata',()=>c.icons.forEach(x=>{assert.ok(x.title);assert.ok(x.category);assert.ok(x.status)}))
test('17 product domains are present',()=>assert.equal(c.domains.length,17))
