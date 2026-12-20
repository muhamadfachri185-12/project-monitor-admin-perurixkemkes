import { api } from "@/lib/axios";

export interface ProjectOption {
  id: string
  name: string
  platform: "SATUSEHAT_MOBILE" | "SATUSEHAT_PLATFORM" | "SATUSEHAT_PORTAL"
}

export interface PersonnelOption{
    id: string
    name: string
    position: string
}

export const documentFormApi = {
    getProjects: async (): Promise<ProjectOption[]> => {
        const {data} = await api.get("/projects")
        return data
    },

    getPersonnel: async (): Promise<PersonnelOption[]> => {
        const {data} = await api.get("/personnel", {
            params: {
                status: "ACTIVE"
            }
        })
        return data
    }
}
