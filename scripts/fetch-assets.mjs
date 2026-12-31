import { mkdir, writeFile, access, readFile } from 'node:fs/promises'
import { dirname } from 'node:path'
const THEME='https://raw.githubusercontent.com/radishzzz/astro-theme-retypeset/7dfbcc8adb17994ac7aa6b0a757311ddb82bf33f/'
const SPECIAL={
 'public/js/twikoo-2.0.23.all.min.js':'https://cdn.jsdelivr.net/npm/twikoo@2.0.23/dist/twikoo.all.min.js',
 'public/js/APlayer-1.10.1.min.js':'https://cdn.jsdelivr.net/npm/aplayer@1.10.1/dist/APlayer.min.js',
 'public/css/APlayer-1.10.1.min.css':'https://cdn.jsdelivr.net/npm/aplayer@1.10.1/dist/APlayer.min.css',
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
const FILES=['public/sounds/type_05.wav', 'public/sounds/type_04.wav', 'public/sounds/type_03.wav', 'public/sounds/type_02.wav', 'public/sounds/type_01.wav', 'public/sounds/tap_05.wav', 'public/sounds/tap_04.wav', 'public/sounds/tap_03.wav', 'public/sounds/tap_02.wav', 'public/sounds/tap_01.wav', 'public/img/THEMerinthae2.png', 'public/img/whatsapp.jpg', 'public/fonts/EarlySummer-VF-Split/00785494587e3487ac63a0e7e4fa30f0.woff2', 'public/fonts/EarlySummer-VF-Split/08e5d941a4c76fad7b68e7a937ebb21f.woff2', 'public/fonts/EarlySummer-VF-Split/1268e5072156188d601f1eeb4473655d.woff2', 'public/fonts/EarlySummer-VF-Split/12a385475353c815d7a5add53ee51e37.woff2', 'public/fonts/EarlySummer-VF-Split/12b11ca08223c65a21fc731d59dcfc11.woff2', 'public/fonts/EarlySummer-VF-Split/16d6676d3cb645c520ee6df8a1f89afd.woff2', 'public/fonts/EarlySummer-VF-Split/2912a75ffef95e7a5ae9e2b2311ad61d.woff2', 'public/fonts/EarlySummer-VF-Split/298d96ea561e419a4104bc9fc18499ce.woff2', 'public/fonts/EarlySummer-VF-Split/2a2c71acc17ec39f6780835899e53096.woff2', 'public/fonts/EarlySummer-VF-Split/2a7e2d0e59d3f638074c50fab39fdef1.woff2', 'public/fonts/EarlySummer-VF-Split/36931fc4370e1670ed76af5d3feccba2.woff2', 'public/fonts/EarlySummer-VF-Split/3a68fdc792e4a9e0399a04e32d0cc2e3.woff2', 'public/fonts/EarlySummer-VF-Split/4054d6a4d6b37719b51e0f71da6e7cd9.woff2', 'public/fonts/EarlySummer-VF-Split/429cb25f825c3cbde6bfac5b36ae9675.woff2', 'public/fonts/EarlySummer-VF-Split/42a9efc11298368ecdc1b85ab46f0b4f.woff2', 'public/fonts/EarlySummer-VF-Split/432018d2bdc9df92a7662056eb2b1261.woff2', 'public/fonts/EarlySummer-VF-Split/44a6fb782f2a01560faa0f95248b60ef.woff2', 'public/fonts/EarlySummer-VF-Split/45367b060e8ba0aa2507e6b91b86620b.woff2', 'public/fonts/EarlySummer-VF-Split/571db7564bda7c1a93542881b8976f4b.woff2', 'public/fonts/EarlySummer-VF-Split/58d55eeef4cf455e86a1142b1f3110d3.woff2', 'public/fonts/EarlySummer-VF-Split/59ea41e77309160a0f63cdc76a010202.woff2', 'public/fonts/EarlySummer-VF-Split/5d19d9174e568db4755981aa2e4ab380.woff2', 'public/fonts/EarlySummer-VF-Split/5e811eb3b4175ee93d7ec000bf4631c2.woff2', 'public/fonts/EarlySummer-VF-Split/6268e0cd5d66d6fe05b331f259e7b9e4.woff2', 'public/fonts/EarlySummer-VF-Split/6549844aa3d833ca06a68a8e839db465.woff2', 'public/fonts/EarlySummer-VF-Split/714b459658a7321ceeb1e1386ce165c2.woff2', 'public/fonts/EarlySummer-VF-Split/7511d97a469915013683eae06cb21cd9.woff2', 'public/fonts/EarlySummer-VF-Split/7784b4ebe543d13f62f6f6e05beb0b2e.woff2', 'public/fonts/EarlySummer-VF-Split/77c9bea70b3c6ab24e1497d5468c825b.woff2', 'public/fonts/EarlySummer-VF-Split/789ebea9e81df623e930b86de98fbfab.woff2', 'public/fonts/EarlySummer-VF-Split/885bb7ab0717e8a47fc17f953adcdbf1.woff2', 'public/fonts/EarlySummer-VF-Split/896c58aff69a9a857764cee0663bc56d.woff2', 'public/fonts/EarlySummer-VF-Split/8fb6fc01c59d1e3ad1910b58dec7f5e7.woff2', 'public/fonts/EarlySummer-VF-Split/95be5462b91b9a0458797cdc89d94cb5.woff2', 'public/fonts/EarlySummer-VF-Split/9a5b2724f983ca0fc0d5ff8d10c41396.woff2', 'public/fonts/EarlySummer-VF-Split/9ffe17f9c0e4cc4356cb3f08ffdb9c6d.woff2', 'public/fonts/EarlySummer-VF-Split/EarlySummer-VF-Subset.woff2', 'public/fonts/EarlySummer-VF-Split/a097ef49be62cd2565aca45600e1e3ac.woff2', 'public/fonts/EarlySummer-VF-Split/a17a1ae6063088e5b3a48c06b816929a.woff2', 'public/fonts/EarlySummer-VF-Split/a83fdcfc5ecf2f6996704b0c02758689.woff2', 'public/fonts/EarlySummer-VF-Split/a8cf15ff9b71e59407d8406866ff6f99.woff2', 'public/fonts/EarlySummer-VF-Split/af530ed51dd519e4456f8a5e259e908b.woff2', 'public/fonts/EarlySummer-VF-Split/b195a8924915deec4aa9c3ec777cc93f.woff2', 'public/fonts/EarlySummer-VF-Split/b4b6bb5df9239dd67b52ca858fd2a506.woff2', 'public/fonts/EarlySummer-VF-Split/b7592e1e027923f19e0e55dfdac69668.woff2', 'public/fonts/EarlySummer-VF-Split/b965859f69d8ccceaf0e2d6292afbcfb.woff2', 'public/fonts/EarlySummer-VF-Split/bbe9333f1ff242bd96ecb23ff9e723b1.woff2', 'public/fonts/EarlySummer-VF-Split/be758580e295339ea98f0240b9869f24.woff2', 'public/fonts/EarlySummer-VF-Split/c07099e1d025617f6d40966986e1941b.woff2', 'public/fonts/EarlySummer-VF-Split/c1b593dda62fdeb7dde3af02016da282.woff2', 'public/fonts/EarlySummer-VF-Split/c89f0335910a68a0958f2846108370e8.woff2', 'public/fonts/EarlySummer-VF-Split/ca49aa409fdedd3f2f894cd20a16640a.woff2', 'public/fonts/EarlySummer-VF-Split/ccd4a28d2f63797e0183c87792e20b75.woff2', 'public/fonts/EarlySummer-VF-Split/d2718da923fce8e7ea229d65e306e92c.woff2', 'public/fonts/EarlySummer-VF-Split/d893e9b307d96041e9cfcbd03761b9f4.woff2', 'public/fonts/EarlySummer-VF-Split/dafaedaee41b75e21479d4ff324b6a34.woff2', 'public/fonts/EarlySummer-VF-Split/db392af65f1867e5fd580eed2195df99.woff2', 'public/fonts/EarlySummer-VF-Split/dc7c73a9e5577143ccd11e05ab55cb39.woff2', 'public/fonts/EarlySummer-VF-Split/de396881189f747eba67685298363242.woff2', 'public/fonts/EarlySummer-VF-Split/df625b213228bba22a7733d4eff8f148.woff2', 'public/fonts/EarlySummer-VF-Split/e6e60b384f220b893ef31a926ece829a.woff2', 'public/fonts/EarlySummer-VF-Split/e6e8ce2c5972ab665630bb705383d0fb.woff2', 'public/fonts/EarlySummer-VF-Split/e963c7ed7104c2d6d68fcb5f952fe2f5.woff2', 'public/fonts/EarlySummer-VF-Split/e966b23b4cd7783f43e31032d41784f4.woff2', 'public/fonts/EarlySummer-VF-Split/edaac57c3856ec13128f4c6c3e00975c.woff2', 'public/fonts/EarlySummer-VF-Split/ee54e0d86edf068c6c9cbddb76a856fe.woff2', 'public/fonts/EarlySummer-VF-Split/f612c78a5544ff2dd3e8296ac3e58344.woff2', 'public/fonts/EarlySummer-VF-Split/f9e539bd9b7bf999c3da82f5403ec3b6.woff2', 'public/fonts/EarlySummer-VF-Split/fa5863b923ac15993c52a619f699ee63.woff2', 'public/fonts/EarlySummer-VF-Split/fc759e56ec6f6e6d3d4cb163d62fb557.woff2', 'public/fonts/NotoSansSC-Bold.otf', 'public/fonts/NotoSansSC-Regular.otf', 'public/fonts/STIX-Italic-VF.woff2', 'public/fonts/STIX-VF.woff2', 'public/fonts/Snell-Black-SF.woff2', 'public/fonts/Snell-Bold-SF.woff2', 'public/icons/og-logo.png', 'public/fonts/NotoSerifSC-400.woff2', 'public/fonts/NotoSerifSC-700.woff2', 'public/fonts/NotoSerif-latin-400.woff2', 'public/fonts/NotoSerif-latin-400-italic.woff2', 'public/fonts/NotoSerif-latin-700.woff2', 'public/fonts/NotoSerif-latin-700-italic.woff2', 'public/fonts/NotoSerif-latin-ext-400.woff2', 'public/fonts/NotoSerif-latin-ext-400-italic.woff2', 'public/fonts/NotoSerif-latin-ext-700.woff2', 'public/fonts/NotoSerif-latin-ext-700-italic.woff2', 'public/js/twikoo-2.0.23.all.min.js', 'public/js/APlayer-1.10.1.min.js', 'public/css/APlayer-1.10.1.min.css']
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

// OG cover: Morwen's Hexo hero image (img/indexbanner.png, 27,387,968 bytes),
// compressed to 1200x630 JPEG and stored in-repo as base64 text.
{
  const b64 = await readFile('scripts/og-cover.jpg.b64', 'utf8')
  await mkdir('public/img', { recursive: true })
  await writeFile('public/img/og-cover.jpg', Buffer.from(b64.replace(/\s/g, ''), 'base64'))
  console.log('decoded public/img/og-cover.jpg')
}
