import { z } from "zod"

import { getPersonnel, createPersonnel } from "@/features/personnel/services"

const personnelFiltersSchema = z.object({
  search: z.string().optional(),
  status: z.enum(["ACTIVE", "INACTIVE"]).optional(),
})

const createPersonnelSchema = z.object({
  name: z.string().trim().min(1, "Nama wajib diisi."),
  position: z.string().trim().min(1, "Posisi wajib diisi."),
})

// GET /api/personnel
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    const query = {
      search: searchParams.get("search") ?? undefined,
      status: searchParams.get("status") ?? undefined,
    }

    const parsedFilters = personnelFiltersSchema.safeParse(query)

    if (!parsedFilters.success) {
      return Response.json(
        {
          success: false,
          message: "Filter personnel tidak valid.",
          error: parsedFilters.error.message,
        },
        { status: 400 },
      )
    }

    const personnel = await getPersonnel(parsedFilters.data)

    return Response.json({
      success: true,
      message: "Data personnel berhasil diambil.",
      data: personnel,
    })
  } catch (error) {
    console.error("GET /api/personnel error:", error)

    return Response.json(
      {
        success: false,
        message: "Gagal mengambil data personnel.",
      },
      { status: 500 },
    )
  }
}

// POST /api/personnel
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsedBody = createPersonnelSchema.safeParse(body)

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

    const personnel = await createPersonnel(parsedBody.data)

    return Response.json(
      {
        success: true,
        message: "Personnel berhasil ditambahkan.",
        data: personnel,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("POST /api/personnel error:", error)

    return Response.json(
      {
        success: false,
        message: "Gagal menambahkan personnel.",
      },
      { status: 500 },
    )
  }
}
