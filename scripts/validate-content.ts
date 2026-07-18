// 驗證 src/content/ 底下所有內容檔是否符合格式。
// 執行方式: npm run validate-content
// 錯誤訊息一律中文，並盡量指出「第幾筆」「哪個欄位」，方便非工程背景的維護者定位問題。
import { readFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { z } from 'zod'
import { zhTW } from 'zod/locales'
import {
  siteSchema,
  roomSchema,
  shopsFileSchema,
  mapPointsFileSchema,
  schoolFileSchema,
  glossaryFileSchema,
  guideFileSchema,
  uiStringsFileSchema,
} from '../src/schemas/index.ts'

z.config(zhTW())

const __dirname = dirname(fileURLToPath(import.meta.url))
const contentDir = join(__dirname, '..', 'src', 'content')

let hasError = false

const arrayFieldLabels: Record<string, string> = {
  items: '第',
  honors: '榮譽紀錄',
  news: '最新消息',
  courses: '主題課程',
  philosophy: '辦學理念',
  innovativeTeaching: '創新教學',
  faq: '常見問題',
  transportation: '交通資訊',
  seasons: '造訪時節',
  exitLinks: '導流卡',
}

function formatPath(path: (string | number)[]): string {
  if (path.length === 0) return '(檔案根層級)'

  const parts: string[] = []
  let i = 0
  while (i < path.length) {
    const seg = path[i]
    const next = path[i + 1]
    if (typeof seg === 'string' && typeof next === 'number') {
      const label = arrayFieldLabels[seg] ?? seg
      parts.push(seg === 'items' ? `第 ${next + 1} 筆` : `「${label}」第 ${next + 1} 筆`)
      i += 2
      continue
    }
    if (typeof seg === 'string') {
      parts.push(seg)
      i += 1
      continue
    }
    parts.push(`第 ${seg + 1} 筆`)
    i += 1
  }
  return parts.join(' > ')
}

function report(fileLabel: string, error: z.ZodError) {
  hasError = true
  console.error(`\n✗ ${fileLabel}`)
  for (const issue of error.issues) {
    console.error(`  - ${formatPath(issue.path)}：${issue.message}`)
  }
}

function readJson(relPath: string): unknown {
  const raw = readFileSync(join(contentDir, relPath), 'utf-8')
  return JSON.parse(raw)
}

function validate(fileLabel: string, relPath: string, schema: z.ZodType) {
  let data: unknown
  try {
    data = readJson(relPath)
  } catch (err) {
    hasError = true
    console.error(`\n✗ ${fileLabel}`)
    console.error(`  - 檔案讀取或 JSON 格式錯誤：${(err as Error).message}`)
    return
  }
  const result = schema.safeParse(data)
  if (!result.success) {
    report(fileLabel, result.error)
  } else {
    console.log(`✓ ${fileLabel}`)
  }
}

console.log('開始驗證 content/ 內容檔...\n')

validate('content/site.json', 'site.json', siteSchema)
validate('content/shops.json', 'shops.json', shopsFileSchema)
validate('content/map-points.json', 'map-points.json', mapPointsFileSchema)
validate('content/school.json', 'school.json', schoolFileSchema)
validate('content/glossary.json', 'glossary.json', glossaryFileSchema)
validate('content/guide.json', 'guide.json', guideFileSchema)

const roomFiles = readdirSync(join(contentDir, 'rooms')).filter((f) => f.endsWith('.json'))
for (const file of roomFiles) {
  validate(`content/rooms/${file}`, `rooms/${file}`, roomSchema)
}
const expectedRooms = ['room-0', 'room-1', 'room-2', 'room-3', 'room-4', 'room-5', 'room-6', 'exit']
for (const expected of expectedRooms) {
  if (!roomFiles.includes(`${expected}.json`)) {
    hasError = true
    console.error(`\n✗ content/rooms/${expected}.json`)
    console.error('  - 缺少這個展間的內容檔')
  }
}

validate('content/i18n/zh.json', 'i18n/zh.json', uiStringsFileSchema)
validate('content/i18n/en.json', 'i18n/en.json', uiStringsFileSchema)

// 額外檢查:zh.json 與 en.json 的 key 結構必須一致,否則某個語言切換後會少字。
function flattenKeys(obj: unknown, prefix = ''): string[] {
  if (typeof obj !== 'object' || obj === null) return [prefix]
  return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) =>
    flattenKeys(v, prefix ? `${prefix}.${k}` : k),
  )
}
try {
  const zh = readJson('i18n/zh.json')
  const en = readJson('i18n/en.json')
  const zhKeys = new Set(flattenKeys(zh))
  const enKeys = new Set(flattenKeys(en))
  const missingInEn = [...zhKeys].filter((k) => !enKeys.has(k))
  const missingInZh = [...enKeys].filter((k) => !zhKeys.has(k))
  if (missingInEn.length || missingInZh.length) {
    hasError = true
    console.error('\n✗ i18n/zh.json 與 i18n/en.json 的欄位不一致')
    for (const k of missingInEn) console.error(`  - en.json 缺少：${k}`)
    for (const k of missingInZh) console.error(`  - zh.json 缺少：${k}`)
  }
} catch {
  // 上面單檔驗證已經報過 JSON 格式錯誤，這裡不重複報
}

console.log()
if (hasError) {
  console.error('驗證失敗：以上內容檔請修正後再重新整理網站。')
  process.exit(1)
} else {
  console.log('全部內容檔驗證通過。')
}
