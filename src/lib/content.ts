// 執行期內容載入器。所有頁面元件從這裡取內容，不要直接 import content/*.json。
// 每個內容檔在這裡用 zod schema 驗證一次；正常情況下 `npm run validate-content`
// 已經在 build 前擋掉錯誤格式，這裡的 parse() 是最後一道防線。
import siteRaw from '@/content/site.json'
import shopsRaw from '@/content/shops.json'
import mapPointsRaw from '@/content/map-points.json'
import schoolRaw from '@/content/school.json'
import glossaryRaw from '@/content/glossary.json'
import guideRaw from '@/content/guide.json'
import room0 from '@/content/rooms/room-0.json'
import room1 from '@/content/rooms/room-1.json'
import room2 from '@/content/rooms/room-2.json'
import room3 from '@/content/rooms/room-3.json'
import room4 from '@/content/rooms/room-4.json'
import room5 from '@/content/rooms/room-5.json'
import room6 from '@/content/rooms/room-6.json'
import exitRoom from '@/content/rooms/exit.json'

import {
  siteSchema,
  roomSchema,
  shopsFileSchema,
  mapPointsFileSchema,
  schoolFileSchema,
  glossaryFileSchema,
  guideFileSchema,
} from '@/schemas'

export const site = siteSchema.parse(siteRaw)
export const shops = shopsFileSchema.parse(shopsRaw).items
export const mapPoints = mapPointsFileSchema.parse(mapPointsRaw).items
export const school = schoolFileSchema.parse(schoolRaw)
export const glossary = glossaryFileSchema.parse(glossaryRaw).terms
export const guide = guideFileSchema.parse(guideRaw)

export const rooms = [room0, room1, room2, room3, room4, room5, room6].map((r) => roomSchema.parse(r))
export const exit = roomSchema.parse(exitRoom)
