import { z } from 'zod'

type StringTree = { [key: string]: string | StringTree }

const stringTreeSchema: z.ZodType<StringTree> = z.lazy(() =>
  z.record(z.string(), z.union([z.string(), stringTreeSchema])),
)

export const uiStringsFileSchema = stringTreeSchema

export type UiStrings = StringTree
