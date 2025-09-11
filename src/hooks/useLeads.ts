import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { fetchLeads } from '@/services/leadService'
import { LeadFilters } from '@/types/lead'

export const useLeads = (filters: LeadFilters = {}) => {
  const { data: session } = useSession()
  
  return useQuery({
    queryKey: ['leads', filters],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    queryFn: () => fetchLeads(filters, (session as any)?.accessToken),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    enabled: !!(session as any)?.accessToken,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  })
}