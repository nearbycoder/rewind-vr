import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve, sep, extname } from 'node:path'

const types = {
  '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.wasm':'application/wasm','.svg':'image/svg+xml','.json':'application/json','.png':'image/png',
  '.webp':'image/webp','.ico':'image/x-icon','.woff2':'font/woff2','.mp3':'audio/mpeg',
  '.webmanifest':'application/manifest+json','.zip':'application/zip'
}
export function server(dir='dist') {
  const root = resolve(dir)
  return createServer((req,res)=>{
    try {
      const path = decodeURIComponent(new URL(req.url,'http://localhost').pathname)
      const file = resolve(root,'.'+(path.endsWith('/') ? path+'index.html' : path))
      if (!file.startsWith(root+sep)) throw Error()
      const info=statSync(file)
      if (!info.isFile()) throw Error()
      res.writeHead(200,{'Content-Type':types[extname(file)]??'application/octet-stream',
        'Content-Length':info.size,'Cache-Control':'no-cache','Permissions-Policy':'xr-spatial-tracking=(self)',
        'X-Content-Type-Options':'nosniff'})
      if (req.method==='HEAD') res.end()
      else createReadStream(file).on('error',()=>res.destroy()).pipe(res)
    } catch {
      res.writeHead(404,{'Content-Type':'text/plain'})
      res.end('Out on rental.')
    }
  })
}
if (process.argv[1]===fileURLToPath(import.meta.url)) {
  const port=Number(process.env.PORT??4173)
  server().listen(port,'127.0.0.1',()=>console.log('Be Kind, Rewind · http://127.0.0.1:'+port))
}
