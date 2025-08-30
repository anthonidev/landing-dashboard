"use client";

import {
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
  flexRender,
  ColumnDef,
} from "@tanstack/react-table";
import { Lead } from "@/types/lead";
import {
  EnvelopeIcon,
  PhoneIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/outline";
import { LeadCard } from "./LeadCard";

const columnHelper = createColumnHelper<Lead>();

const columns: ColumnDef<Lead>[] = [
  columnHelper.accessor("id", {
    header: "ID",
    cell: (info) => (
      <span className="text-gray-100">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor((row) => `${row.firstName} ${row.lastName}`, {
    id: "fullName",
    header: "Nombre",
    cell: (info) => (
      <span className="font-medium text-gray-100">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("email", {
    header: "Email",
    cell: (info) => (
      <div className="flex items-center gap-2">
        <EnvelopeIcon className="h-4 w-4 text-[#6b7280]" />
        <span className="text-sm text-gray-100">
          {info.getValue()}
        </span>
      </div>
    ),
  }),
  columnHelper.accessor("phone", {
    header: "Teléfono",
    cell: (info) => (
      <div className="flex items-center gap-2">
        <PhoneIcon className="h-4 w-4 text-[#6b7280]" />
        <span className="text-sm text-gray-100">
          {info.getValue()}
        </span>
      </div>
    ),
  }),
  columnHelper.accessor("project", {
    header: "Proyecto",
    cell: (info) => (
      <span className="inline-flex items-center rounded-md bg-[#1e3a8a]/20 px-2 py-1 text-xs font-medium text-[#60a5fa] ring-1 ring-inset ring-[#60a5fa]/20">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("message", {
    header: "Mensaje",
    cell: (info) => (
      <div className="max-w-xs truncate text-sm text-[#d1d5db]">
        {info.getValue() || "-"}
      </div>
    ),
  }),
  columnHelper.accessor("createdAt", {
    header: "Fecha y Hora",
    cell: (info) => (
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <CalendarDaysIcon className="h-4 w-4 text-[#6b7280]" />
          <span className="text-sm text-gray-100">
            {new Date(info.getValue()).toLocaleDateString("es-ES", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>
        <span className="text-xs text-[#9ca3af] ml-6">
          {new Date(info.getValue()).toLocaleTimeString("es-ES", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    ),
  }),
];

interface LeadsTableProps {
  data: Lead[];
  isLoading?: boolean;
}

export function LeadsTable({ data, isLoading }: LeadsTableProps) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isLoading) {
    return (
      <div className="rounded-md border border-[#2a2d3a] bg-[#1a1d24]">
        <div className="p-8 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#2a2d3a] border-t-[#3b82f6]"></div>
          <p className="mt-2 text-sm text-[#d1d5db]">
            Cargando leads...
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block rounded-md border border-[#2a2d3a] bg-[#1a1d24] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#2a2d3a]">
            <thead className="bg-[#0f1419]">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-[#9ca3af]"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-[#2a2d3a] bg-[#1a1d24]">
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-[#252833]"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="whitespace-nowrap px-6 py-4 min-w-0"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {data.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-sm text-[#9ca3af]">
              No hay leads disponibles
            </p>
          </div>
        )}
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {data.length === 0 ? (
          <div className="rounded-md border border-[#2a2d3a] bg-[#1a1d24] p-8 text-center">
            <p className="text-sm text-[#9ca3af]">
              No hay leads disponibles
            </p>
          </div>
        ) : (
          data.map((lead) => <LeadCard key={lead.id} lead={lead} />)
        )}
      </div>
    </>
  );
}
