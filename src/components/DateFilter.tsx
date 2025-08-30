"use client";

import { CalendarDaysIcon } from "@heroicons/react/24/outline";

interface DateFilterProps {
  startDate?: string;
  endDate?: string;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  onClear: () => void;
}

export function DateFilter({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onClear,
}: DateFilterProps) {
  return (
    <div className="rounded-lg border border-[#2a2d3a] bg-[#1a1d24] p-4">
      {/* Mobile Layout */}
      <div className="flex flex-col gap-4 md:hidden">
        <div className="flex items-center gap-2">
          <CalendarDaysIcon className="h-5 w-5 text-[#6b7280]" />
          <span className="text-sm font-medium text-[#d1d5db]">
            Filtrar por fecha
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label
              htmlFor="start-date-mobile"
              className="block text-xs text-[#9ca3af]"
            >
              Desde
            </label>
            <input
              id="start-date-mobile"
              type="date"
              value={startDate || ""}
              onChange={(e) => onStartDateChange(e.target.value)}
              className="w-full rounded-md border border-[#374151] bg-[#0f1419] text-gray-100 px-3 py-2 text-sm focus:border-[#3b82f6] focus:outline-none focus:ring-1 focus:ring-[#3b82f6]"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="end-date-mobile"
              className="block text-xs text-[#9ca3af]"
            >
              Hasta
            </label>
            <input
              id="end-date-mobile"
              type="date"
              value={endDate || ""}
              onChange={(e) => onEndDateChange(e.target.value)}
              className="w-full rounded-md border border-[#374151] bg-[#0f1419] text-gray-100 px-3 py-2 text-sm focus:border-[#3b82f6] focus:outline-none focus:ring-1 focus:ring-[#3b82f6]"
            />
          </div>
        </div>

        {(startDate || endDate) && (
          <button
            onClick={onClear}
            className="self-start rounded-md bg-[#2a2d3a] px-3 py-2 text-sm text-[#d1d5db] hover:bg-[#374151] focus:outline-none focus:ring-2 focus:ring-[#6b7280] focus:ring-offset-2 focus:ring-offset-[#1a1d24]"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:flex items-center gap-4">
        <div className="flex items-center gap-2">
          <CalendarDaysIcon className="h-5 w-5 text-[#6b7280]" />
          <span className="text-sm font-medium text-[#d1d5db]">
            Filtrar por fecha:
          </span>
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="start-date"
            className="text-sm text-[#9ca3af]"
          >
            Desde:
          </label>
          <input
            id="start-date"
            type="date"
            value={startDate || ""}
            onChange={(e) => onStartDateChange(e.target.value)}
            className="rounded-md border border-[#374151] bg-[#0f1419] text-gray-100 px-3 py-1 text-sm focus:border-[#3b82f6] focus:outline-none focus:ring-1 focus:ring-[#3b82f6]"
          />
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="end-date"
            className="text-sm text-[#9ca3af]"
          >
            Hasta:
          </label>
          <input
            id="end-date"
            type="date"
            value={endDate || ""}
            onChange={(e) => onEndDateChange(e.target.value)}
            className="rounded-md border border-[#374151] bg-[#0f1419] text-gray-100 px-3 py-1 text-sm focus:border-[#3b82f6] focus:outline-none focus:ring-1 focus:ring-[#3b82f6]"
          />
        </div>

        {(startDate || endDate) && (
          <button
            onClick={onClear}
            className="rounded-md bg-[#2a2d3a] px-3 py-1 text-sm text-[#d1d5db] hover:bg-[#374151] focus:outline-none focus:ring-2 focus:ring-[#6b7280] focus:ring-offset-2 focus:ring-offset-[#1a1d24]"
          >
            Limpiar
          </button>
        )}
      </div>
    </div>
  );
}
