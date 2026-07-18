import { z } from 'zod'

export const shopSchema = z.object({
  id: z.string(),
  category: z.enum(['workshop', 'food', 'stay', 'tour']).describe(
    'workshop=工坊體驗, food=飲食, stay=住宿, tour=遊程',
  ),
  name: z.string().min(1),
  namePaiwan: z.string().nullable(),
  descriptionZh: z.string().min(1),
  descriptionEn: z.string().min(1),
  illustration: z.string().describe('插畫檔路徑'),
  mapUrl: z.string().url().nullable().describe('Google Maps 連結；沒有則填 null'),
})

export const shopsFileSchema = z.object({
  _comment: z.string().optional(),
  items: z.array(shopSchema).min(1),
})

export type Shop = z.infer<typeof shopSchema>
