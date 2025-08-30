import { LeadResponse, LeadFilters } from '@/types/lead'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const fetchLeads = async (filters: LeadFilters = {}, accessToken?: string): Promise<LeadResponse> => {
  const searchParams = new URLSearchParams()
  
  if (filters.page) searchParams.append('page', filters.page.toString())
  if (filters.limit) searchParams.append('limit', filters.limit.toString())
  if (filters.startDate) searchParams.append('startDate', filters.startDate)
  if (filters.endDate) searchParams.append('endDate', filters.endDate)

  const url = `${API_BASE_URL}/lead${searchParams.toString() ? `?${searchParams.toString()}` : ''}`
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  }

  if (accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`
  }
  
  const response = await fetch(url, {
    headers,
  })
  
  if (!response.ok) {
    throw new Error(`Error fetching leads: ${response.statusText}`)
  }
  
  return response.json()
}