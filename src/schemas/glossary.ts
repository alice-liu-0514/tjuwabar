import { z } from 'zod'

export const glossaryEntrySchema = z.object({
  zh: z.string().min(1).describe('中文釋義；羅馬字拼寫若無把握需標註「拼寫待部落確認」'),
  en: z.string().min(1).describe('英文釋義'),
})

export const glossaryFileSchema = z.object({
  _comment: z.string().optional(),
  terms: z.record(z.string(), glossaryEntrySchema).describe('key 為排灣語詞彙原文，例如 maljeveq'),
})

export type GlossaryEntry = z.infer<typeof glossaryEntrySchema>
