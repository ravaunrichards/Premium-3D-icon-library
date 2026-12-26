import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const source=fs.readFileSync(new URL('../src/TikoraIcon3D.tsx',import.meta.url),'utf8')
const css=fs.readFileSync(new URL('../src/tikora-icon-3d.css',import.meta.url),'utf8')
const namesBlock=source.match(/export const TIKORA_ICON_LIBRARY = \[([\s\S]*?)\] as const/)
assert.ok(namesBlock,'Original TIKORA icon registry must remain present')
const names=[...namesBlock[1].matchAll(/name: '([^']+)'/g)].map(x=>x[1])
const pathsBlock=source.match(/const paths: Record<string, ReactNode> = \{([\s\S]*?)\n\}/)
assert.ok(pathsBlock,'Original TIKORA SVG path map must remain present')
const paths=[...pathsBlock[1].matchAll(/^\s*([\w'-]+):\s*</gm)].map(x=>x[1].replaceAll("'",''))
test('exact TIKORA production icon registry is preserved',()=>assert.equal(names.length,44))
test('every registered production icon has an SVG path',()=>{for(const name of names)assert.ok(paths.includes(name),'Missing SVG path: '+name)})
test('original dimensional gradient and shadow treatment is preserved',()=>{assert.ok(source.includes('linearGradient'));assert.ok(source.includes('feGaussianBlur'));assert.ok(source.includes('viewBox="0 0 40 40"'))})
test('original TIKORA icon interactions and reduced-motion behavior are preserved',()=>{assert.ok(css.includes('.tikora-3d-icon'));assert.ok(css.includes(':focus-visible'));assert.ok(css.includes('prefers-reduced-motion'))})
