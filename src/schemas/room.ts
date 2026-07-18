import { z } from 'zod'

const bilingualParagraphs = z.object({
  zh: z.array(z.string()).min(1).describe('中文內文，每則陣列元素是一個段落'),
  en: z.array(z.string()).min(1).describe('英文內文，每則陣列元素是一個段落'),
})

export const etiquetteSchema = z.object({
  titleZh: z.string(),
  titleEn: z.string(),
  itemsZh: z.array(z.string()).min(1),
  itemsEn: z.array(z.string()).min(1),
})

export const exitLinkSchema = z.object({
  to: z.string().describe('內部連結路徑，例如 /map'),
  zh: z.string(),
  en: z.string(),
  descriptionZh: z.string(),
  descriptionEn: z.string(),
})

export const roomSchema = z
  .object({
    _comment: z.string().optional(),
    id: z.string().describe('展間代號，例如 room-0、room-1…room-6、exit'),
    number: z.string().describe('門楣顯示的編號珠，例如「序」「01」「06」「終」'),
    titleZh: z.string().min(1),
    titleEn: z.string().min(1),
    titlePaiwan: z.string().nullable().describe('排灣語展間名；沒有則填 null'),
    accent: z
      .enum(['millet-gold', 'ochre-red', 'bead-teal', 'millet-green'])
      .describe('門楣強調色 token 名稱；millet-green 僅第六展間可用'),
    body: bilingualParagraphs,
    illustration: z.string().describe('插畫檔路徑，例如 /illustrations/room-0.svg'),
    etiquette: etiquetteSchema.nullable().describe('禮儀提醒；只有第三展間需要，其餘填 null'),
    exitLinks: z.array(exitLinkSchema).nullable().describe('出口展間導流卡；只有 exit.json 需要，其餘填 null'),
  })
  .superRefine((room, ctx) => {
    if (room.accent === 'millet-green' && room.id !== 'room-6') {
      ctx.addIssue({
        code: 'custom',
        path: ['accent'],
        message: 'millet-green 是第六展間限定色，其他展間不可使用',
      })
    }
    if (room.id === 'room-3' && room.etiquette === null) {
      ctx.addIssue({ code: 'custom', path: ['etiquette'], message: '第三展間（刺球的天空）必須附參觀禮儀' })
    }
    if (room.id !== 'room-3' && room.etiquette !== null) {
      ctx.addIssue({ code: 'custom', path: ['etiquette'], message: '只有第三展間需要禮儀提醒，這個展間請填 null' })
    }
    if (room.id === 'exit' && room.exitLinks === null) {
      ctx.addIssue({ code: 'custom', path: ['exitLinks'], message: '出口展間必須附導流卡' })
    }
    if (room.id !== 'exit' && room.exitLinks !== null) {
      ctx.addIssue({ code: 'custom', path: ['exitLinks'], message: '只有出口展間需要導流卡，這個展間請填 null' })
    }
  })

export type RoomContent = z.infer<typeof roomSchema>
