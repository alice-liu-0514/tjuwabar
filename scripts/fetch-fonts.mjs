// 一次性腳本:從 Google Fonts 抓取本站用到的字重,下載成本地檔案(self-host),
// 並保留原本的 unicode-range 分片(讓瀏覽器仍然只載入頁面實際用到的那些字元範圍)。
// 執行方式: node scripts/fetch-fonts.mjs
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'

const families = [
  { css: 'family=Noto+Serif+TC:wght@900', label: 'noto-serif-tc-900' },
  { css: 'family=Noto+Sans+TC:wght@400;500', label: 'noto-sans-tc' },
  { css: 'family=Fraunces:ital,wght@0,600;1,500', label: 'fraunces' },
]

const outDir = path.resolve(import.meta.dirname, '..', 'public', 'fonts')
await mkdir(outDir, { recursive: true })

let combinedCss = '/* 由 scripts/fetch-fonts.mjs 產生,勿手動編輯內容,只需重新執行腳本即可更新 */\n'

for (const family of families) {
  const url = `https://fonts.googleapis.com/css2?${family.css}&display=swap`
  const res = await fetch(url, { headers: { 'User-Agent': UA } })
  if (!res.ok) throw new Error(`抓取 ${family.label} 失敗: ${res.status}`)
  const css = await res.text()

  const blocks = css.split('@font-face').slice(1)
  let i = 0
  for (const block of blocks) {
    const urlMatch = block.match(/url\(([^)]+)\)\s*format\('woff2'\)/)
    if (!urlMatch) continue
    const fontUrl = urlMatch[1]
    const fileName = `${family.label}-${i++}.woff2`
    const fontRes = await fetch(fontUrl)
    if (!fontRes.ok) throw new Error(`下載字型檔失敗: ${fontUrl}`)
    const buf = Buffer.from(await fontRes.arrayBuffer())
    await writeFile(path.join(outDir, fileName), buf)

    const rewritten = '@font-face' + block.replace(urlMatch[0], `url('/fonts/${fileName}') format('woff2')`)
    combinedCss += rewritten.trimEnd() + '\n'
  }
  console.log(`✓ ${family.label}: ${i} 個檔案`)
}

await writeFile(path.resolve(import.meta.dirname, '..', 'src', 'styles', 'fonts.css'), combinedCss)
console.log('已寫入 src/styles/fonts.css')
