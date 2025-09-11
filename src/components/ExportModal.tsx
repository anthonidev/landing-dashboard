'use client'

import { useState } from 'react'
import { Dialog } from '@headlessui/react'
import { ArrowDownTrayIcon, CalendarDaysIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { useSession } from 'next-auth/react'

interface ExportModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ExportModal({ isOpen, onClose }: ExportModalProps) {
  const { data: session } = useSession()
  const [exportStartDate, setExportStartDate] = useState('')
  const [exportEndDate, setExportEndDate] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleExport = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!exportStartDate || !exportEndDate) {
      setError('Ambas fechas son requeridas')
      return
    }

    if (new Date(exportStartDate) > new Date(exportEndDate)) {
      setError('La fecha de inicio debe ser anterior a la fecha final')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const searchParams = new URLSearchParams({
        startDate: exportStartDate,
        endDate: exportEndDate,
      })

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/lead/export/csv?${searchParams}`,
        {
          headers: {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            'Authorization': `Bearer ${(session as any)?.accessToken}`,
          },
        }
      )

      if (!response.ok) {
        throw new Error('Error al exportar los datos')
      }

      // Create blob and download
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      
      // Generate filename with date range
      const startFormatted = new Date(exportStartDate).toLocaleDateString('es-ES').replace(/\//g, '-')
      const endFormatted = new Date(exportEndDate).toLocaleDateString('es-ES').replace(/\//g, '-')
      link.download = `leads_${startFormatted}_${endFormatted}.csv`
      
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      // Close modal and reset form
      onClose()
      setExportStartDate('')
      setExportEndDate('')
    } catch {
      setError('Error al descargar el archivo. Inténtalo nuevamente.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    if (!isLoading) {
      onClose()
      setExportStartDate('')
      setExportEndDate('')
      setError('')
    }
  }

  return (
    <Dialog open={isOpen} onClose={handleClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
      
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-md rounded-lg bg-[#1a1d24] border border-[#2a2d3a] p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1e3a8a]/20">
                <ArrowDownTrayIcon className="h-5 w-5 text-[#3b82f6]" />
              </div>
              <div>
                <Dialog.Title className="text-lg font-semibold text-gray-100">
                  Exportar Leads
                </Dialog.Title>
                <p className="text-sm text-[#9ca3af]">
                  Descarga los leads en formato CSV
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              disabled={isLoading}
              className="rounded-md p-1 text-[#6b7280] hover:text-[#9ca3af] disabled:opacity-50"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleExport} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="export-start-date" className="block text-sm font-medium text-[#d1d5db] mb-1">
                  Fecha de inicio
                </label>
                <div className="relative">
                  <CalendarDaysIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7280]" />
                  <input
                    id="export-start-date"
                    type="date"
                    value={exportStartDate}
                    onChange={(e) => setExportStartDate(e.target.value)}
                    className="block w-full rounded-md border border-[#374151] bg-[#0f1419] pl-10 pr-3 py-2 text-gray-100 focus:border-[#3b82f6] focus:outline-none focus:ring-1 focus:ring-[#3b82f6]"
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="export-end-date" className="block text-sm font-medium text-[#d1d5db] mb-1">
                  Fecha final
                </label>
                <div className="relative">
                  <CalendarDaysIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7280]" />
                  <input
                    id="export-end-date"
                    type="date"
                    value={exportEndDate}
                    onChange={(e) => setExportEndDate(e.target.value)}
                    className="block w-full rounded-md border border-[#374151] bg-[#0f1419] pl-10 pr-3 py-2 text-gray-100 focus:border-[#3b82f6] focus:outline-none focus:ring-1 focus:ring-[#3b82f6]"
                    disabled={isLoading}
                  />
                </div>
              </div>
            </div>

            {error && (
              <div className="rounded-md bg-[#2d1b1b] border border-[#5c2626] p-3">
                <p className="text-sm text-[#ff9999]">{error}</p>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                disabled={isLoading}
                className="flex-1 rounded-md border border-[#374151] bg-[#2a2d3a] px-4 py-2 text-sm font-medium text-[#d1d5db] hover:bg-[#374151] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:ring-offset-2 focus:ring-offset-[#1a1d24] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 flex items-center justify-center rounded-md bg-[#3b82f6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:ring-offset-2 focus:ring-offset-[#1a1d24] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Exportando...
                  </>
                ) : (
                  <>
                    <ArrowDownTrayIcon className="mr-2 h-4 w-4" />
                    Descargar CSV
                  </>
                )}
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  )
}