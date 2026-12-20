import { z } from "zod"

import {
  getPersonnelById,
  updatePersonnel,
  deactivatePersonnel,
} from "@/features/personnel/services"

const updatePersonnelSchema = z
  .object({
    name: z.string().trim().min(1, "Nama tidak boleh kosong.").optional(),
    position: z.string().trim().min(1, "Posisi tidak boleh kosong.").optional(),
    status: z.enum(["ACTIVE", "INACTIVE"]).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Minimal satu field harus diperbarui.",
  })

type RouteContext = {
  params: Promise<{ id: string }>
}

// GET /api/personnel/[id]
export async function GET(_request: Request, { params }: RouteContext) {
  try {
    const { id } = await params
    const personnel = await getPersonnelById(id)

    if (!personnel) {
      return Response.json(
        { success: false, message: "Personnel tidak ditemukan." },
        { status: 404 },
      )
    }

    return Response.json({
      success: true,
      message: "Detail personnel berhasil diambil.",
      data: personnel,
    })
  } catch (error) {
    console.error("GET /api/personnel/[id] error:", error)

    return Response.json(
      { success: false, message: "Gagal mengambil detail personnel." },
      { status: 500 },
    )
  }
}

// PATCH /api/personnel/[id]
export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params
    const existing = await getPersonnelById(id)

    if (!existing) {
      return Response.json(
        { success: false, message: "Personnel tidak ditemukan." },
        { status: 404 },
      )
    }

    const body = await request.json()
    const parsedBody = updatePersonnelSchema.safeParse(body)

    if (!parsedBody.success) {
      return Response.json(
        {
          success: false,
          message: "Data personnel tidak valid.",
          error: parsedBody.error.message,
        },
        { status: 400 },
      )
    }

    const personnel = await updatePersonnel(id, parsedBody.data)

    return Response.json({
      success: true,
      message: "Personnel berhasil diperbarui.",
      data: personnel,
    })
  } catch (error) {
    console.error("PATCH /api/personnel/[id] error:", error)

    return Response.json(
      { success: false, message: "Gagal memperbarui personnel." },
      { status: 500 },
    )
  }
}

// DELETE /api/personnel/[id]
export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const { id } = await params
    const existing = await getPersonnelById(id)

    if (!existing) {
      return Response.json(
        { success: false, message: "Personnel tidak ditemukan." },
        { status: 404 },
      )
    }

    const personnel = await deactivatePersonnel(id)

    return Response.json({
      success: true,
      message: "Personnel berhasil dinonaktifkan.",
      data: personnel,
    })
  } catch (error) {
    console.error("DELETE /api/personnel/[id] error:", error)

    return Response.json(
      { success: false, message: "Gagal menonaktifkan personnel." },
      { status: 500 },
    )
  }
}
