import {mkdirSync,copyFileSync,readdirSync} from 'node:fs'
mkdirSync('dist',{recursive:true})
for (const f of readdirSync('.')) {
 if (/^[a-zA-Z0-9_-]+\.(html|js|css|glb|mp3|mp4|webm|webp|woff2|txt)$/.test(f)) copyFileSync(f,'dist/'+f)
}
