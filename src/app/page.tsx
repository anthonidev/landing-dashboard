"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useLeads } from "@/hooks/useLeads";
import { LeadsTable } from "@/components/LeadsTable";
import { Pagination } from "@/components/Pagination";
import { DateFilter } from "@/components/DateFilter";
import { LeadFilters } from "@/types/lead";
import { LoginModal } from "@/components/LoginModal";
import { Navbar } from "@/components/Navbar";
import { ExportModal } from "@/components/ExportModal";

export default function Home() {
  const { data: session, status } = useSession();
  const [filters, setFilters] = useState<LeadFilters>({
    page: 1,
    limit: 10,
  });
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const { data, isLoading, error } = useLeads(filters);

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const handleStartDateChange = (startDate: string) => {
    setFilters((prev) => ({ ...prev, startDate, page: 1 }));
  };

  const handleEndDateChange = (endDate: string) => {
    setFilters((prev) => ({ ...prev, endDate, page: 1 }));
  };

  const handleClearDateFilter = () => {
    setFilters((prev) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { startDate, endDate, ...rest } = prev;
      return { ...rest, page: 1 };
    });
  };

  // Show login modal if not authenticated
  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-[#090b10] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-[#2a2d3a] border-t-[#3b82f6]"></div>
      </div>
    );
  }

  if (!session) {
    return <LoginModal isOpen={true} />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#090b10] p-6">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-md bg-[#2d1b1b] border border-[#5c2626] p-4">
            <div className="text-sm text-[#ff9999]">
              Error cargando los leads: {error.message}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090b10]">
      <Navbar />

      <div className="p-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-100">
              Dashboard de Leads
            </h1>
            <p className="mt-2 text-[#9ca3af]">
              Gestiona y visualiza todos los leads de tus proyectos
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
              <div className="flex-1">
                <DateFilter
                  startDate={filters.startDate}
                  endDate={filters.endDate}
                  onStartDateChange={handleStartDateChange}
                  onEndDateChange={handleEndDateChange}
                  onClear={handleClearDateFilter}
                />
              </div>
              
              <button
                onClick={() => setIsExportModalOpen(true)}
                className="flex items-center gap-2 rounded-md bg-[#059669] px-4 py-2 text-sm font-semibold text-white hover:bg-[#047857] focus:outline-none focus:ring-2 focus:ring-[#10b981] focus:ring-offset-2 focus:ring-offset-[#090b10] sm:self-start"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Descargar Leads
              </button>
            </div>

            <div className="rounded-lg bg-[#1a1d24] border border-[#2a2d3a] shadow-xl">
              <LeadsTable data={data?.data || []} isLoading={isLoading} />

              {data?.pagination && (
                <Pagination
                  currentPage={data.pagination.page}
                  totalPages={data.pagination.totalPages}
                  total={data.pagination.total}
                  limit={data.pagination.limit}
                  onPageChange={handlePageChange}
                />
              )}
            </div>
          </div>
        </div>
      </div>
      
      <ExportModal 
        isOpen={isExportModalOpen} 
        onClose={() => setIsExportModalOpen(false)} 
      />
    </div>
  );
}
