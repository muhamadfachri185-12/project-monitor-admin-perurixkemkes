import { NextRequest, NextResponse } from "next/server"

import { updateDocumentType } from "@/features/documents/services"

interface RouteContext {
  params: Promise<{ id: string }>
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    const body = await request.json()

    if (
      body.name !== undefined &&
      (typeof body.name !== "string" || !body.name.trim())
    ) {
      return NextResponse.json(
        { error: "Document type name cannot be empty." },
        { status: 400 },
      )
    }

    if (body.isActive !== undefined && typeof body.isActive !== "boolean") {
      return NextResponse.json(
        { error: "isActive must be a boolean." },
        { status: 400 },
      )
    }

    if (body.name === undefined && body.isActive === undefined) {
      return NextResponse.json(
        { error: "No fields provided for update." },
        { status: 400 },
      )
    }

    const documentType = await updateDocumentType({
      id,
      name: body.name,
      isActive: body.isActive,
    })

    return NextResponse.json(documentType)
  } catch (error) {
    const message = error instanceof Error ? error.message : ""

    if (message === "Document type was not found.") {
      return NextResponse.json({ error: message }, { status: 404 })
    }

    if (message === "Document type already exists.") {
      return NextResponse.json({ error: message }, { status: 409 })
    }

    console.error("PUT /api/document-types/[id]:", error)

    return NextResponse.json(
      { error: message || "Failed to update document type." },
      { status: 500 },
    )
  }
}
