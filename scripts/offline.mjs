import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { readdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
async function assets(dir) {
  const files = []
  for (const f of await readdir(join('docs', dir), { withFileTypes: true })) {
    const path = dir + f.name
    if (f.isDirectory()) files.push(...(await assets(path + '/')))
    else if (!path.startsWith('.') && path !== 'sw.js') files.push('./' + path)
  }
  return files
}
const files = await assets('')
const digest = createHash('sha256')
for (const f of files.sort()) digest.update(f).update(await readFile(join('docs', f)))
const version = digest.digest('hex').slice(0, 16)
await writeFile(
  'docs/sw.js',
  `
const key='ctg-port-'+${JSON.stringify(version)}
const files=${JSON.stringify(files)}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 // Keep concurrent requests bounded, including on the first visit.
 for(let i=0;i<files.length;i+=8)await cache.addAll(files.slice(i,i+8))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('ctg-port-')&&name!==key)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 const target=e.request.mode==='navigate'?'./index.html':e.request
 e.respondWith(caches.open(key).then(async c=>(await c.match(target,{ignoreSearch:true}))||fetch(e.request)))
})
`,
)
