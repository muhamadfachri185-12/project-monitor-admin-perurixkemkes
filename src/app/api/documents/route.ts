import { NextRequest, NextResponse } from "next/server"
import {
  createDocument,
  getDocuments,
} from "@/features/documents/services/index"

import type {
  CreateDocumentInput,
  DocumentStatus,
} from "@/features/documents/types"

const validstatuses: DocumentStatus[] = [
  "NOT_STARTED",
  "IN_PROGRESS",
  "DONE",
  "CARRY_OVER",
]

export async function GET() {
  try {
    const documents = await getDocuments()
    return NextResponse.json(
      {
        success: true,
        data: documents,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("GET /api/documents:", error)

    return NextResponse.json(
      {
        success: false,
        message: "Failed to retrieve documents.",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (
      !body.name?.trim() ||
      typeof body.projectId !== "string" ||
      typeof body.documentTypeId !== "string" ||
      typeof body.month !== "number" ||
      typeof body.year !== "number" ||
      !Array.isArray(body.personnelIds) ||
      !body.personnelIds.every((id: unknown) => typeof id === "string")
    ) {
      return NextResponse.json(
        {
          succes: false,
          message: "Please provide all required document fields",
        },
        {
          status: 400,
        },
      )
    }
    const input: CreateDocumentInput = {
      name: body.name.trim(),
      projectId: body.projectId,
      documentTypeId: body.documentTypeId,
      month: body.month,
      year: body.year,
      wordDocumentUrl: body.wordDocumentUrl,
      pdfDocumentUrl: body.pdfDocumentUrl,
      status: body.status,
      description: body.description,
      notes: body.notes,
      personnelIds: body.personnelIds,
    }

    const document = await createDocument(input)

    return NextResponse.json(
      {
        success: true,
        message: "Document created successfully.",
        data: document,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("POST /api/documents:", error)

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Failed to create document.",
      },
      { status: 500 },
    )
  }
}
