import { NextRequest, NextResponse } from "next/server"

import {
  getDocumentTypes,
  createDocumentType,
} from "@/features/documents/services"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams

    const search = searchParams.get("search") ?? ""
    const activeOnly = searchParams.get("activeOnly") === "true"

    const documentTypes = await getDocumentTypes({
      search,
      activeOnly,
    })

    return NextResponse.json(documentTypes)
  } catch (error) {
    console.error("GET /api/document-types:", error)

    return NextResponse.json(
      { error: "Failed to fetch document types." },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (typeof body.name !== "string" || !body.name.trim()) {
      return NextResponse.json(
        { error: "Document type name is required." },
        { status: 400 },
      )
    }

    const documentType = await createDocumentType({
      name: body.name,
    })

    return NextResponse.json(documentType, { status: 201 })
  } catch (error) {
    const message = error instanceof Error ? error.message : ""

    if (message === "Document type already exists.") {
      return NextResponse.json({ error: message }, { status: 409 })
    }

    console.error("POST /api/document-types:", error)

    return NextResponse.json(
      { error: message || "Failed to create document type." },
      { status: 500 },
    )
  }
}
