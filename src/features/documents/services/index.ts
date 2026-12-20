import { prisma } from "@/lib/prisma"

import type {
  CreateDocumentInput,
  UpdateDocumentInput,
  CreateDocumentTypeInput,
  UpdateDocumentTypeInput,
  DocumentStatus,
  DocumentStatusSummary,
  DocumentPlatform,
  DocumentMonitoringResult,
  DocumentMonitoringFilters,
} from "../types"

interface GetDocumentTypesInput {
  search?: string
  activeOnly?: boolean
}

// ==========================================
// DOCUMENT CONFIGURATION
// ==========================================

// Relasi yang dibutuhkan untuk menampilkan Document
const documentInclude = {
  project: true,
  documentType: true,
  picAssignments: {
    include: {
      personnel: true,
    },
  },
} as const

// ==========================================
// DOCUMENT VALIDATION
// ==========================================

// Validasi periode Document
function validatePeriod(month: number, year: number) {
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new Error("Month must be between 1 and 12")
  }

  if (!Number.isInteger(year) || year < 2000 || year > 2100) {
    throw new Error("Year must be between 2000 and 2100")
  }
}

// Validasi nama Document
function validateDocumentName(name: string) {
  if (!name?.trim()) {
    throw new Error("Document name is required")
  }
}

// Hilangkan ID PIC duplikat
function normalizePersonnelIds(personnelIds: string[]) {
  return [...new Set(personnelIds)]
}

// Validasi Project dan Document Type
async function validateRelations(
  projectId: string,
  documentTypeId: string,
  allowedInactiveDocumentTypeId?: string,
) {
  const [project, documentType] = await Promise.all([
    prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true },
    }),

    prisma.documentType.findUnique({
      where: { id: documentTypeId },
      select: {
        id: true,
        isActive: true,
      },
    }),
  ])

  if (!project) {
    throw new Error("Selected project was not found")
  }

  if (!documentType) {
    throw new Error("Selected document type was not found")
  }

  if (
    !documentType.isActive &&
    documentType.id !== allowedInactiveDocumentTypeId
  ) {
    throw new Error("Selected document type is inactive")
  }
}

// Validasi PIC harus berstatus ACTIVE
async function validatePersonnel(personnelIds: string[]) {
  if (personnelIds.length === 0) return

  const activePersonnel = await prisma.personnel.findMany({
    where: {
      id: { in: personnelIds },
      status: "ACTIVE",
    },
    select: {
      id: true,
    },
  })

  if (activePersonnel.length !== personnelIds.length) {
    throw new Error("One or more selected personnel are invalid or inactive")
  }
}

// ==========================================
// DOCUMENT CRUD
// ==========================================

// GET ALL DOCUMENTS
export async function getDocuments() {
  return prisma.document.findMany({
    include: documentInclude,
    orderBy: {
      createdAt: "desc",
    },
  })
}

// GET DOCUMENT BY ID
export async function getDocumentById(id: string) {
  return prisma.document.findUnique({
    where: { id },
    include: documentInclude,
  })
}

// CREATE DOCUMENT
export async function createDocument(input: CreateDocumentInput) {
  validateDocumentName(input.name)
  validatePeriod(input.month, input.year)

  const personnelIds = normalizePersonnelIds(input.personnelIds)

  await Promise.all([
    validateRelations(input.projectId, input.documentTypeId),
    validatePersonnel(personnelIds),
  ])

  return prisma.document.create({
    data: {
      name: input.name.trim(),
      projectId: input.projectId,
      documentTypeId: input.documentTypeId,
      month: input.month,
      year: input.year,

      wordDocumentUrl: input.wordDocumentUrl?.trim() || null,
      pdfDocumentUrl: input.pdfDocumentUrl?.trim() || null,

      status: input.status ?? "NOT_STARTED",

      description: input.description?.trim() || null,
      notes: input.notes?.trim() || null,

      picAssignments: {
        create: personnelIds.map((personnelId) => ({
          personnel: {
            connect: { id: personnelId },
          },
        })),
      },
    },
    include: documentInclude,
  })
}

// UPDATE DOCUMENT
export async function updateDocument(input: UpdateDocumentInput) {
  validateDocumentName(input.name)
  validatePeriod(input.month, input.year)

  const personnelIds = normalizePersonnelIds(input.personnelIds)

  const existingDocument = await prisma.document.findUnique({
    where: { id: input.id },
    select: {
      id: true,
      documentTypeId: true,
    },
  })

  if (!existingDocument) {
    throw new Error("Document was not found")
  }

  await Promise.all([
    validateRelations(
      input.projectId,
      input.documentTypeId,
      existingDocument.documentTypeId,
    ),
    validatePersonnel(personnelIds),
  ])

  return prisma.document.update({
    where: { id: input.id },
    data: {
      name: input.name.trim(),
      projectId: input.projectId,
      documentTypeId: input.documentTypeId,
      month: input.month,
      year: input.year,

      wordDocumentUrl: input.wordDocumentUrl?.trim() || null,
      pdfDocumentUrl: input.pdfDocumentUrl?.trim() || null,

      ...(input.status !== undefined && {
        status: input.status,
      }),

      description: input.description?.trim() || null,
      notes: input.notes?.trim() || null,

      // Ganti seluruh assignment PIC dengan pilihan terbaru
      picAssignments: {
        deleteMany: {},

        create: personnelIds.map((personnelId) => ({
          personnel: {
            connect: { id: personnelId },
          },
        })),
      },
    },
    include: documentInclude,
  })
}

// DELETE DOCUMENT
export async function deleteDocument(id: string) {
  const existingDocument = await prisma.document.findUnique({
    where: { id },
    select: { id: true },
  })

  if (!existingDocument) {
    throw new Error("Document was not found")
  }

  return prisma.document.delete({
    where: { id },
  })
}

// ==========================================
// DOCUMENT TYPE
// ==========================================

// GET ALL DOCUMENT TYPES
export async function getDocumentTypes(input: GetDocumentTypesInput = {}) {
  const { search, activeOnly = false } = input

  return prisma.documentType.findMany({
    where: {
      ...(activeOnly ? { isActive: true } : {}),
      ...(search?.trim()
        ? {
            name: {
              contains: search.trim(),
              mode: "insensitive",
            },
          }
        : {}),
    },
    orderBy: {
      name: "asc",
    },
  })
}

// CREATE DOCUMENT TYPE
export async function createDocumentType(input: CreateDocumentTypeInput) {
  const name = input.name.trim()

  const existing = await prisma.documentType.findFirst({
    where: {
      name: {
        equals: name,
        mode: "insensitive",
      },
    },
  })

  if (existing) {
    throw new Error("Document type already exists.")
  }

  return prisma.documentType.create({
    data: { name },
  })
}

// UPDATE DOCUMENT TYPE
export async function updateDocumentType(input: UpdateDocumentTypeInput) {
  const existing = await prisma.documentType.findUnique({
    where: { id: input.id },
  })

  if (!existing) {
    throw new Error("Document type was not found.")
  }

  const name = input.name?.trim()

  if (name) {
    const duplicate = await prisma.documentType.findFirst({
      where: {
        id: { not: input.id },
        name: {
          equals: name,
          mode: "insensitive",
        },
      },
    })

    if (duplicate) {
      throw new Error("Document type already exists.")
    }
  }

  return prisma.documentType.update({
    where: { id: input.id },
    data: {
      ...(name ? { name } : {}),
      ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
    },
  })
}

// ==========================================
// DOCUMENT MONITORING
// ==========================================

function createEmptyStatusSummary(): DocumentStatusSummary {
  return {
    notstarted: 0,
    inProgress: 0,
    done: 0,
    carryOver: 0,
  }
}

function getStatusKey(status: DocumentStatus) {
  const statusMap: Record<DocumentStatus, keyof DocumentStatusSummary> = {
    NOT_STARTED: "notstarted",
    IN_PROGRESS: "inProgress",
    DONE: "done",
    CARRY_OVER: "carryOver",
  }

  return statusMap[status]
}

export async function getDocumentMonitoring(
  filters: DocumentMonitoringFilters,
): Promise<DocumentMonitoringResult> {
  const { month, year, platform, documentTypeId, status, search } = filters

  validatePeriod(month, year)

  // Ambil ID project berdasarkan platform yang dipilih
  const projects = platform
    ? await prisma.project.findMany({
        where: {
          platform,
        },
        select: {
          id: true,
        },
      })
    : null

  // Ambil seluruh dokumen pada periode yang dipilih
  const allDocuments = await prisma.document.findMany({
    where: {
      month,
      year,
      ...(platform
        ? {
            projectId: {
              in: projects!.map((project) => project.id),
            },
          }
        : {}),
    },
    include: documentInclude,
    orderBy: {
      name: "asc",
    },
  })

  // Ambil seluruh dokumen dalam satu tahun
  const yearlyDocuments = await prisma.document.findMany({
    where: {
      year,
      ...(platform
        ? {
            projectId: {
              in: projects!.map((project) => project.id),
            },
          }
        : {}),
    },
    select: {
      month: true,
      status: true,
    },
  })

  // ==========================================
  // SUMMARY
  // ==========================================

  const summary = createEmptyStatusSummary()

  for (const document of allDocuments) {
    const key = getStatusKey(document.status)
    summary[key]++
  }

  const total = allDocuments.length

  const completionPercentage =
    total === 0 ? 0 : Number(((summary.done / total) * 100).toFixed(2))

  // ==========================================
  // BREAKDOWN BY DOCUMENT TYPE
  // ==========================================

  const documentTypeMap = new Map<
    string,
    {
      documentTypeId: string
      documentTypeName: string
      total: number
      statuses: DocumentStatusSummary
    }
  >()

  for (const document of allDocuments) {
    const typeId = document.documentTypeId

    if (!documentTypeMap.has(typeId)) {
      documentTypeMap.set(typeId, {
        documentTypeId: typeId,
        documentTypeName: document.documentType.name,
        total: 0,
        statuses: createEmptyStatusSummary(),
      })
    }

    const item = documentTypeMap.get(typeId)!

    item.total++
    item.statuses[getStatusKey(document.status)]++
  }

  const byDocumentType = Array.from(documentTypeMap.values()).sort((a, b) =>
    a.documentTypeName.localeCompare(b.documentTypeName),
  )

  // ==========================================
  // BREAKDOWN BY PLATFORM
  // ==========================================

  const platforms: DocumentPlatform[] = [
    "SATUSEHAT_PLATFORM",
    "SATUSEHAT_PORTAL",
    "SATUSEHAT_MOBILE",
  ]

  const byPlatform = platforms.map((item) => {
    const platformDocuments = allDocuments.filter(
      (document) => document.project.platform === item,
    )

    const statuses = createEmptyStatusSummary()

    for (const document of platformDocuments) {
      statuses[getStatusKey(document.status)]++
    }

    return {
      platform: item,
      total: platformDocuments.length,
      statuses,
    }
  })

  // ==========================================
  // MONTHLY PROGRESS
  // ==========================================

  const monthlyProgress = Array.from({ length: 12 }, (_, index) => {
    const month = index + 1

    const monthDocuments = yearlyDocuments.filter(
      (document) => document.month === month,
    )

    const statuses = createEmptyStatusSummary()

    for (const document of monthDocuments) {
      statuses[getStatusKey(document.status)]++
    }

    const total = monthDocuments.length

    return {
      month,
      total,
      statuses,
      completionPercentage:
        total === 0 ? 0 : Number(((statuses.done / total) * 100).toFixed(2)),
    }
  })

  // ==========================================
  // FILTER DOCUMENT TABLE
  // ==========================================

  const keyword = search?.trim().toLowerCase()

  const filteredDocuments = allDocuments.filter((document) => {
    const matchesType =
      !documentTypeId || document.documentTypeId === documentTypeId

    const matchesStatus = !status || document.status === status

    const matchesSearch =
      !keyword ||
      document.name.toLowerCase().includes(keyword) ||
      document.project.name.toLowerCase().includes(keyword) ||
      document.documentType.name.toLowerCase().includes(keyword)

    return matchesType && matchesStatus && matchesSearch
  })

  return {
    period: {
      month,
      year,
    },
    summary: {
      total,
      ...summary,
      completionPercentage,
    },
    byDocumentType,
    byPlatform,
    monthlyProgress,
    documents: filteredDocuments,
  }
}
