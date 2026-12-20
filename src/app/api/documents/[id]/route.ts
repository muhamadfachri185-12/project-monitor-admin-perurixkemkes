import { NextRequest, NextResponse } from "next/server"
import {
  deleteDocument,
  getDocumentById,
  updateDocument,
} from "@/features/documents/services"
import type {
  UpdateDocumentInput,
  DocumentStatus,
} from "@/features/documents/types"

type RouteContext = {
  params: Promise<{ id: string }>
}

const validStatuses: DocumentStatus[] = [
  "NOT_STARTED",
  "IN_PROGRESS",
  "DONE",
  "CARRY_OVER",
]

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params

    const document = await getDocumentById(id)

    if (!document) {
      return NextResponse.json(
        {
          success: false,
          message: "Document not found.",
        },
        { status: 404 },
      )
    }

    return NextResponse.json(
      {
        success: true,
        data: document,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("GET /api/documents/[id]:", error)

    return NextResponse.json(
      {
        success: false,
        message: "Failed to retrieve document.",
      },
      { status: 500 },
    )
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    const body = await request.json()

    const existingDocument = await getDocumentById(id)

    if (!existingDocument) {
      return NextResponse.json(
        {
          success: false,
          message: "Document not found.",
        },
        { status: 404 },
      )
    }

    if (
      !body.name?.trim() ||
      typeof body.projectId !== "string" ||
      typeof body.documentTypeId !== "string" ||
      typeof body.month !== "number" ||
      typeof body.year !== "number" ||
      !Array.isArray(body.personnelIds) ||
      !body.personnelIds.every(
        (personnelId: unknown) => typeof personnelId === "string",
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide all required document fields.",
        },
        { status: 400 },
      )
    }

    if (body.status !== undefined && !validStatuses.includes(body.status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid document status.",
        },
        { status: 400 },
      )
    }

    const input: UpdateDocumentInput = {
      id,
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

    const document = await updateDocument(input)

    return NextResponse.json(
      {
        success: true,
        message: "Document updated successfully.",
        data: document,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("PUT /api/documents/[id]:", error)

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Failed to update document.",
      },
      { status: 500 },
    )
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params

    const existingDocument = await getDocumentById(id)

    if (!existingDocument) {
      return NextResponse.json(
        {
          success: false,
          message: "Document not found.",
        },
        { status: 404 },
      )
    }

    await deleteDocument(id)

    return NextResponse.json(
      {
        success: true,
        message: "Document deleted successfully.",
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("DELETE /api/documents/[id]:", error)

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete document.",
      },
      { status: 500 },
    )
  }
}
