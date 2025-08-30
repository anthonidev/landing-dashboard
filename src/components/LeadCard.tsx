'use client'

import { Lead } from '@/types/lead'
import { EnvelopeIcon, PhoneIcon, CalendarDaysIcon, ChatBubbleLeftIcon } from '@heroicons/react/24/outline'

interface LeadCardProps {
  lead: Lead
}

export function LeadCard({ lead }: LeadCardProps) {
  return (
    <div className="rounded-lg border border-[#2a2d3a] bg-[#1a1d24] p-4 shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-100">
            {lead.firstName} {lead.lastName}
          </h3>
          <span className="inline-flex items-center rounded-md bg-[#1e3a8a]/20 px-2 py-1 text-xs font-medium text-[#60a5fa] ring-1 ring-inset ring-[#60a5fa]/20 mt-1">
            {lead.project}
          </span>
        </div>
        <span className="text-xs text-[#9ca3af]">
          ID: {lead.id}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <EnvelopeIcon className="h-4 w-4 text-[#6b7280] flex-shrink-0" />
          <span className="text-sm text-gray-100 break-all">
            {lead.email}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <PhoneIcon className="h-4 w-4 text-[#6b7280] flex-shrink-0" />
          <span className="text-sm text-gray-100">
            {lead.phone}
          </span>
        </div>

        <div className="flex items-start gap-2">
          <CalendarDaysIcon className="h-4 w-4 text-[#6b7280] flex-shrink-0 mt-0.5" />
          <div className="flex flex-col">
            <span className="text-sm text-gray-100">
              {new Date(lead.createdAt).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
            <span className="text-xs text-[#9ca3af]">
              {new Date(lead.createdAt).toLocaleTimeString('es-ES', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
        </div>

        {lead.message && (
          <div className="flex items-start gap-2">
            <ChatBubbleLeftIcon className="h-4 w-4 text-[#6b7280] flex-shrink-0 mt-0.5" />
            <p className="text-sm text-[#d1d5db] line-clamp-2">
              {lead.message}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}