import { z } from "zod"

import { createProject, getProjects } from "@/features/projects/services"

const platformSchema = z.enum([
  "SATUSEHAT_MOBILE",
  "SATUSEHAT_PLATFORM",
  "SATUSEHAT_PORTAL",
])

const statusSchema = z.enum([
  "NOT_STARTED",
  "IN_PROGRESS",
  "DONE",
  "CARRY_OVER",
])

// Validasi query parameters untuk GET
const projectFiltersSchema = z.object({
  search: z.string().optional(),
  platform: z.union([platformSchema, z.literal("ALL")]).optional(),
  status: z.union([statusSchema, z.literal("ALL")]).optional(),
  month: z.coerce.number().int().min(1).max(12).optional(),
  year: z.coerce.number().int().min(2000).max(2100).optional(),
})

// Validasi request body untuk POST
const createProjectSchema = z.object({
  name: z.string().trim().min(1, "Project name wajib diisi."),
  month: z.number().int().min(1).max(12),
  year: z.number().int().min(2000).max(2100),
  platform: platformSchema,
  projectPicIds: z
    .array(z.string().min(1))
    .min(1, "Pilih minimal satu Project PIC."),
  status: statusSchema.optional(),
  description: z.string().optional(),
  notes: z.string().optional(),
})

// GET /api/projects
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    const query = {
      search: searchParams.get("search") ?? undefined,
      platform: searchParams.get("platform") ?? undefined,
      status: searchParams.get("status") ?? undefined,
      month: searchParams.get("month") ?? undefined,
      year: searchParams.get("year") ?? undefined,
    }

    const parsedFilters = projectFiltersSchema.safeParse(query)

    if (!parsedFilters.success) {
      return Response.json(
        {
          success: false,
          message: "Filter project tidak valid.",
          error: parsedFilters.error.message,
        },
        { status: 400 },
      )
    }

    const projects = await getProjects(parsedFilters.data)

    return Response.json({
      success: true,
      message: "Data project berhasil diambil.",
      data: projects,
    })
  } catch (error) {
    console.error("GET /api/projects error:", error)

    return Response.json(
      {
        success: false,
        message: "Gagal mengambil data project.",
      },
      { status: 500 },
    )
  }
}

// POST /api/projects
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsedBody = createProjectSchema.safeParse(body)

    if (!parsedBody.success) {
      return Response.json(
        {
          success: false,
          message: "Data project tidak valid.",
          error: parsedBody.error.message,
        },
        { status: 400 },
      )
    }

    const result = await createProject(parsedBody.data)

    if (!result.success) {
      return Response.json(
        {
          success: false,
          message: result.error,
        },
        { status: 400 },
      )
    }

    return Response.json(
      {
        success: true,
        message: "Project berhasil dibuat.",
        data: result.data,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("POST /api/projects error:", error)

    return Response.json(
      {
        success: false,
        message: "Terjadi kesalahan saat membuat project.",
      },
      { status: 500 },
    )
  }
}
