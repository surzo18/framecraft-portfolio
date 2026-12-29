// Package Astro output for GitHub Project Pages. The CMS stays local.
import fs from 'node:fs'
import path from 'node:path'
const prefix = '/framecraft-portfolio'
const target = 'pages-output'
if (fs.existsSync(target)) throw Error('Move the previous pages-output directory before packaging another build')
fs.mkdirSync(target)
for (const file of fs.readdirSync('dist', { recursive: true })) {
  const relative = file.replaceAll('\\','/')
  if (!fs.statSync(path.join('dist',file)).isFile() || relative.startsWith('admin/')) continue
  const dest = path.join(target,file)
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  let data = fs.readFileSync(path.join('dist',file))
  if (/\.(html|webmanifest|css|xml)$/.test(relative)) {
    data = data.toString('utf8')
      .replace(/https:\/\/example\.com(?=\/|["'<])/g,'https://surzo18.github.io'+prefix)
      .replace(/((?:href|src|action|poster|content)=["'])\/(?!\/)/g,'$1'+prefix+'/')
      .replace(/(url\(["']?)\/(?!\/)/g,'$1'+prefix+'/')
      .replace(/(srcset=")([^"]+)"/g,(_,attr,set)=>attr+set.replace(/(^|,\s*)\//g,'$1'+prefix+'/')+'"')
      .replace(/("(?:src|start_url)":\s*")\//g,'$1'+prefix+'/')
  }
  fs.writeFileSync(dest,data)
}
fs.writeFileSync(path.join(target,'.nojekyll'),'')
