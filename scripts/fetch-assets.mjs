import { mkdir, writeFile, access, readFile } from 'node:fs/promises'
import { dirname } from 'node:path'
const THEME='https://raw.githubusercontent.com/radishzzz/astro-theme-retypeset/7dfbcc8adb17994ac7aa6b0a757311ddb82bf33f/'
const SPECIAL={
 'public/img/THEMerinthae2.png':'https://www.merinthae.com/img/THEMerinthae2.png',
 'public/img/whatsapp.jpg':'https://www.merinthae.com/img/whatsapp.jpg',
 'public/fonts/NotoSerifSC-400.woff2':'https://cdn.jsdelivr.net/fontsource/fonts/noto-serif-sc@latest/chinese-simplified-400-normal.woff2',
 'public/fonts/NotoSerifSC-700.woff2':'https://cdn.jsdelivr.net/fontsource/fonts/noto-serif-sc@latest/chinese-simplified-700-normal.woff2',
 'public/fonts/NotoSerif-latin-400.woff2':'https://cdn.jsdelivr.net/fontsource/fonts/noto-serif@latest/latin-400-normal.woff2',
 'public/fonts/NotoSerif-latin-400-italic.woff2':'https://cdn.jsdelivr.net/fontsource/fonts/noto-serif@latest/latin-400-italic.woff2',
 'public/fonts/NotoSerif-latin-700.woff2':'https://cdn.jsdelivr.net/fontsource/fonts/noto-serif@latest/latin-700-normal.woff2',
 'public/fonts/NotoSerif-latin-700-italic.woff2':'https://cdn.jsdelivr.net/fontsource/fonts/noto-serif@latest/latin-700-italic.woff2',
 'public/fonts/NotoSerif-latin-ext-400.woff2':'https://cdn.jsdelivr.net/fontsource/fonts/noto-serif@latest/latin-ext-400-normal.woff2',
 'public/fonts/NotoSerif-latin-ext-400-italic.woff2':'https://cdn.jsdelivr.net/fontsource/fonts/noto-serif@latest/latin-ext-400-italic.woff2',
 'public/fonts/NotoSerif-latin-ext-700.woff2':'https://cdn.jsdelivr.net/fontsource/fonts/noto-serif@latest/latin-ext-700-normal.woff2',
 'public/fonts/NotoSerif-latin-ext-700-italic.woff2':'https://cdn.jsdelivr.net/fontsource/fonts/noto-serif@latest/latin-ext-700-italic.woff2',
}
for (const f of FILES) {
  try { await access(f); continue } catch {}
  const url = SPECIAL[f] ?? THEME + f.split('/').map(encodeURIComponent).join('/')
  const res = await fetch(url)
  if (!res.ok) throw new Error(`fetch ${url} ${res.status}`)
  await mkdir(dirname(f), { recursive: true })
  await writeFile(f, Buffer.from(await res.arrayBuffer()))
  console.log('fetched', f)
}

// Generate standard favicons from Morwen's avatar (binary assets are not in repo)
{
  const sharp = (await import('sharp')).default
  const src = 'public/img/THEMerinthae2.png'
  for (const [out, size] of [['public/favicon-16x16.png',16],['public/favicon-32x32.png',32],['public/apple-touch-icon.png',180],['public/favicon-192x192.png',192]]) {
    await sharp(src).resize(size, size).png().toFile(out)
  }
  // favicon.ico: PNG-in-ICO container with 16/32/48 entries
  const pngs = []
  for (const size of [16,32,48]) pngs.push(await sharp(src).resize(size,size).png().toBuffer())
  const header = Buffer.alloc(6); header.writeUInt16LE(0,0); header.writeUInt16LE(1,2); header.writeUInt16LE(pngs.length,4)
  let offset = 6 + 16*pngs.length; const entries=[]
  pngs.forEach((buf,i)=>{ const e=Buffer.alloc(16); const size=[16,32,48][i]; e[0]=size; e[1]=size; e.writeUInt16LE(1,4); e.writeUInt16LE(32,6); e.writeUInt32LE(buf.length,8); e.writeUInt32LE(offset,12); offset+=buf.length; entries.push(e) })
  await writeFile('public/favicon.ico', Buffer.concat([header,...entries,...pngs]))
  console.log('generated favicons')
}

// Voltaire portrait: stored in-repo as base64 text (binary assets are not pushed),
// decoded to a local file so the guestbook never hotlinks champhoon's CDN.
{
  const b64 = await readFile('scripts/voltaire.webp.b64', 'utf8')
  await mkdir('public/img', { recursive: true })
  await writeFile('public/img/voltaire.webp', Buffer.from(b64.replace(/\s/g, ''), 'base64'))
  console.log('decoded public/img/voltaire.webp')
}
