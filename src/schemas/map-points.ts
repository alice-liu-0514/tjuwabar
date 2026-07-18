import { z } from 'zod'

export const mapPointSchema = z.object({
  id: z.string(),
  nameZh: z.string().min(1),
  nameEn: z.string().min(1),
  namePaiwan: z.string().nullable(),
  storyZh: z.string().min(1),
  storyEn: z.string().min(1),
  x: z.number().min(0).max(100).describe('插畫地圖上的橫向百分比座標 (0-100)'),
  y: z.number().min(0).max(100).describe('插畫地圖上的縱向百分比座標 (0-100)'),
  mapUrl: z.string().url().nullable(),
})

export const mapPointsFileSchema = z.object({
  _comment: z.string().optional(),
  items: z.array(mapPointSchema).min(8, '地圖點位至少需要 8 筆'),
})

export type MapPoint = z.infer<typeof mapPointSchema>
