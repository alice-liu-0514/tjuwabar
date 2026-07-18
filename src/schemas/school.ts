import { z } from 'zod'

const bilingual = z.object({ zh: z.string().min(1), en: z.string().min(1) })

export const courseSchema = z.object({
  id: z.string(),
  seasonZh: z.string().min(1).describe('對應四季主題課程時序，例如「春．漁獵祭」'),
  seasonEn: z.string().min(1),
  titleZh: z.string().min(1),
  titleEn: z.string().min(1),
  descriptionZh: z.string().min(1),
  descriptionEn: z.string().min(1),
})

export const honorSchema = z.object({
  id: z.string(),
  year: z.string().nullable().describe('年份；不確定則填 null 並在 titleZh 標註「待部落確認」'),
  titleZh: z.string().min(1),
  titleEn: z.string().min(1),
})

export const newsSchema = z.object({
  id: z.string(),
  date: z.string().nullable().describe('YYYY-MM-DD；不確定則填 null'),
  titleZh: z.string().min(1),
  titleEn: z.string().min(1),
  bodyZh: z.string().min(1),
  bodyEn: z.string().min(1),
})

export const schoolFileSchema = z.object({
  _comment: z.string().optional(),
  nameZh: z.string().min(1),
  nameEn: z.string().min(1),
  vusamNote: bilingual.describe('vusam 命名由來說明'),
  philosophy: z.array(bilingual).min(1).describe('三大辦學主軸：學力提升、文化紮根、語言復振'),
  courses: z.array(courseSchema).min(1),
  innovativeTeaching: z.array(bilingual).min(1).describe('創新教學項目，例如文化數學、族語存摺'),
  honors: z
    .array(honorSchema)
    .describe('榮譽紀錄；陣列可為空，畫面顯示中性佔位「資料由學校提供中」'),
  news: z
    .array(newsSchema)
    .describe('最新消息；陣列可為空，畫面顯示中性佔位「資料由學校提供中」'),
})

export type SchoolContent = z.infer<typeof schoolFileSchema>
