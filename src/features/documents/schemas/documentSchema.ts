import { z } from "zod"

export const documentSchema = z.object({
  name: z.string().trim().min(1, "Document name is required."),

  projectId: z.string().min(1, "Please select a project."),

  documentTypeId: z.string().min(1, "Please select a document type."),

  month: z
    .number()
    .int()
    .min(1, "Month must be between 1 and 12.")
    .max(12, "Month must be between 1 and 12."),

  year: z
    .number()
    .int()
    .min(2000, "Year must be at least 2000.")
    .max(2100, "Year must be at most 2100."),

  personnelIds: z.array(z.string()),

  status: z.enum(["NOT_STARTED", "IN_PROGRESS", "DONE", "CARRY_OVER"]),

  wordDocumentUrl: z.union([z.literal(""), z.string().url()]).optional(),

  pdfDocumentUrl: z.union([z.literal(""), z.string().url()]).optional(),

  description: z.string().optional(),
  notes: z.string().optional(),
})

export type DocumentFormValues = z.infer<typeof documentSchema>
