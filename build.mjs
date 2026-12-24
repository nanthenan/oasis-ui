import {build} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
const result=await build({entryPoints:['src/app.jsx'],bundle:true,minify:true,write:false,define:{'process.env.NODE_ENV':'"production"'}})
writeFileSync('FocusCanvas.html',`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FocusCanvas · Oasis UI</title><style>${readFileSync('src/style.css','utf8')}</style><body><div id="root"></div><script>${result.outputFiles[0].text.replaceAll('</script','<\\/script')}</script></body></html>`)
