"use server"

import { prisma } from "@/lib/prisma"
import type { Prisma } from "@/generated/prisma/client"
import type {
  Personnel,
  CreatePersonnelInput,
  UpdatePersonnelInput,
  PersonnelFilters,
} from "../types"

export async function getPersonnel(
  filters: PersonnelFilters = {},
): Promise<Personnel[]> {
  try {
    const where: Prisma.PersonnelWhereInput = {}

    if (filters.status) {
      where.status = filters.status
    }

    if (filters.search?.trim()) {
      where.OR = [
        {
          name: {
            contains: filters.search.trim(),
            mode: "insensitive",
          },
        },
        {
          position: {
            contains: filters.search.trim(),
            mode: "insensitive",
          },
        },
      ]
    }

    return await prisma.personnel.findMany({
      where,
      orderBy: { createdAt: "desc" },
    })
  } catch (error) {
    console.error("Error fetching personnel:", error)
    throw new Error("Gagal mengambil data personnel.")
  }
}

export async function getPersonnelById(id: string): Promise<Personnel | null> {
  try {
    return await prisma.personnel.findUnique({
      where: { id },
    })
  } catch (error) {
    console.error("Error fetching personnel by ID:", error)
    throw new Error("Failed to fetch personnel")
  }
}

export async function createPersonnel(
  data: CreatePersonnelInput,
): Promise<Personnel> {
  try {
    if (!data.name.trim() || !data.position.trim()) {
      throw new Error("Name and position are required")
    }

    return await prisma.personnel.create({
      data: {
        name: data.name.trim(),
        position: data.position.trim(),
        status: "ACTIVE",
      },
    })
  } catch (error) {
    console.error("Error creating personnel:", error)
    throw error
  }
}

export async function updatePersonnel(
  id: string,
  data: UpdatePersonnelInput,
): Promise<Personnel> {
  if (!id.trim()) {
    throw new Error("Personnel ID is required")
  }

  if (data.name !== undefined && !data.name.trim()) {
    throw new Error("Name cannot be empty")
  }

  if (data.position !== undefined && !data.position.trim()) {
    throw new Error("Position cannot be empty")
  }
  try {
    return await prisma.personnel.update({
      where: { id },
      data: {
        ...(data.name !== undefined && { name: data.name.trim() }),
        ...(data.position !== undefined && {
          position: data.position.trim(),
        }),
        ...(data.status !== undefined && {
          status: data.status,
        }),
      },
    })
  } catch (error) {
    console.error("Error updating personnel:", error)
    throw error
  }
}

export async function deactivatePersonnel(id: string): Promise<Personnel> {
  try {
    if (!id) {
      throw new Error("Personnel ID is required")
    }

    return await prisma.personnel.update({
      where: { id },
      data: {
        status: "INACTIVE",
      },
    })
  } catch (error) {
    console.error("Error deactivating personnel:", error)
    throw error
  }
}

export async function searchPersonnel(query: string): Promise<Personnel[]> {
  try {
    return await prisma.personnel.findMany({
      where: {
        OR: [
          {
            name: {
              contains: query,
              mode: "insensitive",
            },
          },
          {
            position: {
              contains: query,
              mode: "insensitive",
            },
          },
        ],
      },
      orderBy: { createdAt: "desc" },
    })
  } catch (error) {
    console.error("Error searching personnel:", error)
    throw new Error("Failed to search personnel")
  }
}
