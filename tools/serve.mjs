import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve, sep, extname } from 'node:path'

const types = {
  '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.wasm':'application/wasm','.svg':'image/svg+xml','.json':'application/json','.png':'image/png',
  '.webp':'image/webp','.ico':'image/x-icon','.woff2':'font/woff2','.mp3':'audio/mpeg',
  '.mp4':'video/mp4','.txt':'text/plain; charset=utf-8','.webmanifest':'application/manifest+json'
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
      const size=info.size
      const headers={'Content-Type':types[extname(file)]??'application/octet-stream',
        'Content-Length':size,'Cache-Control':'no-cache','Permissions-Policy':'xr-spatial-tracking=(self)',
        'X-Content-Type-Options':'nosniff','Accept-Ranges':'bytes'}
      let range
      const match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range??'')
      if(match && (match[1]||match[2])){
        const start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]))
        const end=match[1]&&match[2]?Math.min(size-1,Number(match[2])):size-1
        if(start>end||!Number.isSafeInteger(start)){
          res.writeHead(416,{'Content-Range':'bytes */'+size})
          res.end()
          return
        }
        range={start,end}
        headers['Content-Range']='bytes '+start+'-'+end+'/'+size
        headers['Content-Length']=end-start+1
      }
      res.writeHead(range?206:200,headers)
      if (req.method==='HEAD') res.end()
      else {
        const stream=createReadStream(file,range)
        res.on('close',()=>stream.destroy())
        stream.on('error',()=>res.destroy()).pipe(res)
      }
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
