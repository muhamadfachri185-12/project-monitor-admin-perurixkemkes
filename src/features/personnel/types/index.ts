export interface Personnel {
  id: string
  name: string
  position: string
  status: "ACTIVE" | "INACTIVE"
  createdAt: Date
  updatedAt: Date
}

export interface CreatePersonnelInput {
  name: string
  position: string
}

export interface UpdatePersonnelInput {
  name?: string
  position?: string
  status?: "ACTIVE" | "INACTIVE"
}

export interface PersonnelFilters {
  search?: string
  status?: "ACTIVE" | "INACTIVE"
}