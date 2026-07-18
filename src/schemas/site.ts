import { z } from 'zod'

export const siteSchema = z.object({
  _comment: z.string().optional(),
  maljeveq: z.object({
    nextYear: z
      .number()
      .int()
      .describe('下一屆五年祭（Maljeveq）年份，例如 2028'),
    note: z.string().describe('說明文字，例如「實際日期依部落公告」'),
  }),
  contact: z.object({
    email: z.string().nullable().describe('聯絡信箱；尚未提供則填 null'),
    note: z.string().optional().describe('聯絡方式的補充說明（例如：待部落/學校提供）'),
  }),
})

export type SiteContent = z.infer<typeof siteSchema>
