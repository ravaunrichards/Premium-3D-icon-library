import fs from 'node:fs'
import path from 'node:path'
const root=process.cwd()
const c=JSON.parse(fs.readFileSync(path.join(root,'catalogue/MASTER-CATALOGUE.json'),'utf8'))
const ids=new Set(), errors=[]
for(const icon of c.icons){if(ids.has(icon.id))errors.push('Duplicate ID: '+icon.id);ids.add(icon.id);if(!icon.title||!icon.category||!icon.status)errors.push('Incomplete metadata: '+icon.id);if(icon.status==='integrated'&&(!icon.source||!fs.existsSync(path.join(root,icon.source))))errors.push('Missing integrated source: '+icon.id)}
for(const d of c.domains)if(!fs.existsSync(path.join(root,d.path,'README.md')))errors.push('Missing category folder: '+d.id)
if(errors.length){console.error(errors.join('\\n'));process.exit(1)}
console.log('Catalogue valid: '+c.totalRegistered+' registered, '+c.integratedCount+' integrated, '+c.plannedCount+' planned.')
