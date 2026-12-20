"use server"

import { prisma } from "@/lib/prisma"
import type { Prisma } from "@/generated/prisma/client"
import type {
  CreateProjectInput,
  UpdateProjectInput,
  ProjectFilters,
  Platform,
  ProjectStatus,
} from "../types"

const projectInclude = {
  picAssignments: {
    include: {
      personnel: true,
    },
  },
  _count: {
    select: {
      documents: true,
    },
  },
} satisfies Prisma.ProjectInclude

function validatePeriod(month: number, year: number) {
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new Error("Bulan harus antara 1 sampai 12.")
  }

  if (!Number.isInteger(year) || year < 2000 || year > 2100) {
    throw new Error("Tahun tidak valid.")
  }
}

async function validatePICs(personnelIds: string[]) {
  const uniqueIds = [...new Set(personnelIds)]

  if (uniqueIds.length === 0) {
    throw new Error("Pilih minimal satu Project PIC.")
  }

  if (uniqueIds.length !== personnelIds.length) {
    throw new Error("Terdapat Project PIC duplikat.")
  }

  const personnel = await prisma.personnel.findMany({
    where: {
      id: { in: uniqueIds },
      status: "ACTIVE",
    },
    select: { id: true },
  })

  if (personnel.length !== uniqueIds.length) {
    throw new Error("Ada PIC yang tidak ditemukan atau sudah tidak aktif.")
  }
}

export async function getProjects(filters: ProjectFilters = {}) {
  try {
    const where: Prisma.ProjectWhereInput = {}

    if (filters.platform && filters.platform !== "ALL") {
      where.platform = filters.platform
    }

    if (filters.status && filters.status !== "ALL") {
      where.status = filters.status
    }

    if (filters.month !== undefined) {
      where.month = filters.month
    }

    if (filters.year !== undefined) {
      where.year = filters.year
    }

    if (filters.search?.trim()) {
      where.name = {
        contains: filters.search.trim(),
        mode: "insensitive",
      }
    }

    return await prisma.project.findMany({
      where,
      include: projectInclude,
      orderBy: [{ year: "desc" }, { month: "desc" }, { createdAt: "desc" }],
    })
  } catch (error) {
    console.error("getProjects error:", error)
    throw new Error("Gagal mengambil data project.")
  }
}

export async function getProjectById(id: string) {
  try {
    return await prisma.project.findUnique({
      where: { id },
      include: {
        picAssignments: {
          include: { personnel: true },
        },
        documents: {
          select: {
            id: true,
            name: true,
            status: true,
          },
        },
      },
    })
  } catch (error) {
    console.error("getProjectById error:", error)
    throw new Error("Gagal mengambil detail project.")
  }
}

export async function getActivePersonnel() {
  try {
    return await prisma.personnel.findMany({
      where: { status: "ACTIVE" },
      select: {
        id: true,
        name: true,
        position: true,
        status: true,
      },
      orderBy: { name: "asc" },
    })
  } catch (error) {
    console.error("getActivePersonnel error:", error)
    throw new Error("Gagal mengambil daftar personnel.")
  }
}

export async function createProject(input: CreateProjectInput) {
  try {
    validatePeriod(input.month, input.year)
    await validatePICs(input.projectPicIds)

    const result = await prisma.project.create({
      data: {
        name: input.name.trim(),
        month: input.month,
        year: input.year,
        platform: input.platform,
        status: input.status ?? "NOT_STARTED",
        description: input.description?.trim() || null,
        notes: input.notes?.trim() || null,
        picAssignments: {
          create: input.projectPicIds.map((personnelId) => ({
            personnel: {
              connect: { id: personnelId },
            },
          })),
        },
      },
      include: projectInclude,
    })

    return { success: true, data: result }
  } catch (error) {
    console.error("createProject error:", error)

    return {
      success: false,
      error: error instanceof Error ? error.message : "Gagal membuat project.",
    }
  }
}

export async function updateProject(id: string, input: UpdateProjectInput) {
  try {
    if (!id.trim()) {
      throw new Error("Project ID tidak valid.")
    }

    if (input.month !== undefined || input.year !== undefined) {
      const existing = await prisma.project.findUnique({
        where: { id },
        select: { month: true, year: true },
      })

      if (!existing) {
        throw new Error("Project tidak ditemukan.")
      }

      validatePeriod(input.month ?? existing.month, input.year ?? existing.year)
    }

    if (input.projectPicIds !== undefined) {
      await validatePICs(input.projectPicIds)
    }

    const data: Prisma.ProjectUpdateInput = {}

    if (input.name !== undefined) {
      if (!input.name.trim()) {
        throw new Error("Project name wajib diisi.")
      }
      data.name = input.name.trim()
    }

    if (input.month !== undefined) data.month = input.month
    if (input.year !== undefined) data.year = input.year
    if (input.platform !== undefined) data.platform = input.platform
    if (input.status !== undefined) data.status = input.status

    if (input.description !== undefined) {
      data.description = input.description?.trim() || null
    }

    if (input.notes !== undefined) {
      data.notes = input.notes?.trim() || null
    }

    if (input.projectPicIds !== undefined) {
      data.picAssignments = {
        deleteMany: {},
        create: input.projectPicIds.map((personnelId) => ({
          personnel: {
            connect: { id: personnelId },
          },
        })),
      }
    }

    const result = await prisma.project.update({
      where: { id },
      data,
      include: projectInclude,
    })

    return { success: true, data: result }
  } catch (error) {
    console.error("updateProject error:", error)

    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Gagal memperbarui project.",
    }
  }
}

export async function deleteProject(id: string) {
  try {
    const project = await prisma.project.findUnique({
      where: { id },
      select: {
        id: true,
        _count: {
          select: { documents: true },
        },
      },
    })

    if (!project) {
      throw new Error("Project tidak ditemukan.")
    }

    if (project._count.documents > 0) {
      throw new Error(
        "Project tidak bisa dihapus karena masih memiliki dokumen.",
      )
    }

    await prisma.project.delete({
      where: { id },
    })

    return { success: true }
  } catch (error) {
    console.error("deleteProject error:", error)

    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Gagal menghapus project.",
    }
  }
}
