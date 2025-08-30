export interface Lead {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  message: string
  project: string
  createdAt: string
  updatedAt: string
}

export interface LeadResponse {
  data: Lead[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface LeadFilters {
  page?: number
  limit?: number
  startDate?: string
  endDate?: string
}