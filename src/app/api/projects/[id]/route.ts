import { z } from "zod"

import {
  getProjectById,
  updateProject,
  deleteProject,
} from "@/features/projects/services"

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

const updateProjectSchema = z
  .object({
    name: z.string().trim().min(1, "Project name wajib diisi.").optional(),
    month: z.number().int().min(1).max(12).optional(),
    year: z.number().int().min(2000).max(2100).optional(),
    platform: platformSchema.optional(),
    status: statusSchema.optional(),
    projectPicIds: z
      .array(z.string().min(1))
      .min(1, "Pilih minimal satu Project PIC.")
      .optional(),
    description: z.string().nullable().optional(),
    notes: z.string().nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Minimal satu field harus diperbarui.",
  })

// GET /api/projects/[id]
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params

    if (!id.trim()) {
      return Response.json(
        { success: false, message: "Project ID tidak valid." },
        { status: 400 },
      )
    }

    const project = await getProjectById(id)

    if (!project) {
      return Response.json(
        { success: false, message: "Project tidak ditemukan." },
        { status: 404 },
      )
    }

    return Response.json({
      success: true,
      message: "Detail project berhasil diambil.",
      data: project,
    })
  } catch (error) {
    console.error("GET /api/projects/[id] error:", error)

    return Response.json(
      { success: false, message: "Gagal mengambil detail project." },
      { status: 500 },
    )
  }
}

// PATCH /api/projects/[id]
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params

    if (!id.trim()) {
      return Response.json(
        { success: false, message: "Project ID tidak valid." },
        { status: 400 },
      )
    }

    const body = await request.json()
    const parsedBody = updateProjectSchema.safeParse(body)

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

    const result = await updateProject(id, parsedBody.data)

    if (!result.success) {
      const statusCode = result.error === "Project tidak ditemukan." ? 404 : 400

      return Response.json(
        { success: false, message: result.error },
        { status: statusCode },
      )
    }

    return Response.json({
      success: true,
      message: "Project berhasil diperbarui.",
      data: result.data,
    })
  } catch (error) {
    console.error("PATCH /api/projects/[id] error:", error)

    return Response.json(
      { success: false, message: "Gagal memperbarui project." },
      { status: 500 },
    )
  }
}

// DELETE /api/projects/[id]
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params

    if (!id.trim()) {
      return Response.json(
        { success: false, message: "Project ID tidak valid." },
        { status: 400 },
      )
    }

    const result = await deleteProject(id)

    if (!result.success) {
      const statusCode = result.error === "Project tidak ditemukan." ? 404 : 400

      return Response.json(
        { success: false, message: result.error },
        { status: statusCode },
      )
    }

    return Response.json({
      success: true,
      message: "Project berhasil dihapus.",
      data: null,
    })
  } catch (error) {
    console.error("DELETE /api/projects/[id] error:", error)

    return Response.json(
      { success: false, message: "Gagal menghapus project." },
      { status: 500 },
    )
  }
}
