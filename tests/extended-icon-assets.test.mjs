import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
const root=process.cwd()
const catalogue=JSON.parse(fs.readFileSync(path.join(root,'catalogue/MASTER-CATALOGUE.json'),'utf8'))
const gitBlobSha=(content)=>createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${Buffer.byteLength(content)}\0`),Buffer.from(content)])).digest('hex')
test('original TIKORA production 3D renderer remains byte-for-byte unchanged',()=>{const source=fs.readFileSync(path.join(root,'src/TikoraIcon3D.tsx'),'utf8');assert.equal(gitBlobSha(source),'776e485efa8a611ec587c10b00510b86868e1f71')})
test('original TIKORA 3D icon stylesheet remains byte-for-byte unchanged',()=>{const css=fs.readFileSync(path.join(root,'src/tikora-icon-3d.css'),'utf8');assert.equal(gitBlobSha(css),'11205b96354fea3e04190b648b2b2522f232c4e4')})
test('each artwork-created catalogue entry has its own SVG asset',()=>{const entries=catalogue.icons.filter(x=>x.status==='artwork-created');assert.equal(entries.length,50);for(const entry of entries){const file=path.join(root,entry.source);assert.ok(fs.existsSync(file),`Missing artwork: ${entry.id}`);const svg=fs.readFileSync(file,'utf8');assert.match(svg,/^<svg /);assert.match(svg,/<linearGradient id="front"/);assert.match(svg,/<linearGradient id="gold"/);assert.match(svg,/<filter id="shadow"/);assert.match(svg,/<filter id="depth"/);assert.match(svg,/<feMorphology/);assert.match(svg,/<title/);assert.match(svg,/<desc/)}})
test('catalogue totals distinguish integrated, artwork-created and planned assets',()=>{assert.equal(catalogue.totalRegistered,350);assert.equal(catalogue.integratedCount,44);assert.equal(catalogue.artworkCreatedCount,50);assert.equal(catalogue.plannedCount,256)})
