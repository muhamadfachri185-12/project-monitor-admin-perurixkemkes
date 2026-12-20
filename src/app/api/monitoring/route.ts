import { NextRequest, NextResponse } from "next/server"

import { getDocumentMonitoring } from "@/features/documents/services"

import type {
  DocumentPlatform,
  DocumentStatus,
} from "@/features/documents/types"

const validPlatforms: DocumentPlatform[] = [
  "SATUSEHAT_PLATFORM",
  "SATUSEHAT_PORTAL",
  "SATUSEHAT_MOBILE",
]

const validStatuses: DocumentStatus[] = [
  "NOT_STARTED",
  "IN_PROGRESS",
  "DONE",
  "CARRY_OVER",
]

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams

    const month = Number(searchParams.get("month"))
    const year = Number(searchParams.get("year"))

    const platformParam = searchParams.get("platform")
    const statusParam = searchParams.get("status")

    const documentTypeId = searchParams.get("documentTypeId") || undefined
    const search = searchParams.get("search") || undefined

    if (!Number.isInteger(month) || !Number.isInteger(year)) {
      return NextResponse.json(
        { message: "Valid month and year are required." },
        { status: 400 },
      )
    }

    if (
      platformParam &&
      !validPlatforms.includes(platformParam as DocumentPlatform)
    ) {
      return NextResponse.json(
        { message: "Invalid platform." },
        { status: 400 },
      )
    }

    if (statusParam && !validStatuses.includes(statusParam as DocumentStatus)) {
      return NextResponse.json(
        { message: "Invalid document status." },
        { status: 400 },
      )
    }

    const result = await getDocumentMonitoring({
      month,
      year,
      platform: platformParam ? (platformParam as DocumentPlatform) : undefined,
      documentTypeId,
      status: statusParam ? (statusParam as DocumentStatus) : undefined,
      search,
    })

    return NextResponse.json(result)
  } catch (error) {
    console.error("GET /api/monitoring error:", error)

    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Failed to retrieve monitoring data.",
      },
      { status: 400 },
    )
  }
}
