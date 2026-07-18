import { z } from 'zod'

const bilingual = z.object({ zh: z.string().min(1), en: z.string().min(1) })

export const faqItemSchema = z.object({
  id: z.string(),
  questionZh: z.string().min(1),
  questionEn: z.string().min(1),
  answerZh: z.string().min(1),
  answerEn: z.string().min(1),
})

export const guideFileSchema = z.object({
  _comment: z.string().optional(),
  transportation: z.array(bilingual).min(1),
  seasons: z.array(bilingual).min(1),
  etiquette: z.object({
    titleZh: z.string().min(1),
    titleEn: z.string().min(1),
    itemsZh: z.array(z.string()).min(1),
    itemsEn: z.array(z.string()).min(1),
  }),
  faq: z.array(faqItemSchema).min(1),
})

export type GuideContent = z.infer<typeof guideFileSchema>
