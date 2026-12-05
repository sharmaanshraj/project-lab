import React, { useState } from 'react';
import { Table, TableStatus, TableZone } from '../types';

interface ManageTablesProps {
  tables: Table[];
  onUpdateTableStatus: (tableId: string, newStatus: TableStatus) => void;
  onOpenAddTable: () => void;
  onDeleteTable: (tableId: string) => void;
}

export const ManageTables: React.FC<ManageTablesProps> = ({
  tables,
  onUpdateTableStatus,
  onOpenAddTable,
  onDeleteTable,
}) => {
  const [selectedZone, setSelectedZone] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  const zones: (TableZone | 'All')[] = [
    'All',
    'Main Dining',
    'Garden Terrace',
    'Window Alcove',
    'Private Vault',
  ];

  const statuses: (TableStatus | 'All')[] = ['All', 'Available', 'Reserved', 'Occupied'];

  const filteredTables = tables.filter((t) => {
    const matchesZone = selectedZone === 'All' || t.zone === selectedZone;
    const matchesStatus = selectedStatus === 'All' || t.status === selectedStatus;
    return matchesZone && matchesStatus;
  });

  const availableCount = tables.filter((t) => t.status === 'Available').length;
  const reservedCount = tables.filter((t) => t.status === 'Reserved').length;
  const occupiedCount = tables.filter((t) => t.status === 'Occupied').length;

  return (
    <section id="manage-tables" className="w-full bg-[#10121B] border-b border-[#555555]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="p-6 sm:p-10 border-b border-[#555555] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#FFFFFF] opacity-60 font-serif mb-2">
              Module 01 / Floor Coordination
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#FFFFFF] font-light tracking-tight">
              Manage Tables
            </h2>
            <p className="text-xs sm:text-sm text-[#FFFFFF] opacity-75 font-serif mt-1 max-w-xl">
              Inspect dining stations, adjust occupancy statuses in real time, and balance cover distribution across restaurant zones.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenAddTable}
              className="border border-[#FFFFFF] bg-[#FFFFFF] text-[#10121B] hover:bg-transparent hover:text-[#FFFFFF] px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-serif transition-colors cursor-pointer"
            >
              + Add Table
            </button>
          </div>
        </div>

        {/* Filter and Overview Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#555555]">
          {/* Zone Selector */}
          <div className="md:col-span-7 p-4 sm:p-6 flex flex-wrap items-center gap-2 border-b md:border-b-0 md:border-r border-[#555555]">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-50 mr-2 font-serif">
              Zone:
            </span>
            {zones.map((zone) => (
              <button
                key={zone}
                onClick={() => setSelectedZone(zone)}
                className={`px-3 py-1.5 text-xs uppercase tracking-[0.15em] font-serif transition-colors cursor-pointer border ${
                  selectedZone === zone
                    ? 'bg-[#FFFFFF] text-[#10121B] border-[#FFFFFF]'
                    : 'bg-transparent text-[#FFFFFF] border-[#555555] hover:border-[#FFFFFF]'
                }`}
              >
                {zone}
              </button>
            ))}
          </div>

          {/* Status Breakdown & Filter */}
          <div className="md:col-span-5 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-50 font-serif">
                Filter:
              </span>
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`px-2.5 py-1 text-[11px] uppercase tracking-[0.15em] font-serif transition-colors cursor-pointer border ${
                    selectedStatus === status
                      ? 'bg-[#FFFFFF] text-[#10121B] border-[#FFFFFF]'
                      : 'bg-transparent text-[#FFFFFF] border-[#555555] hover:border-[#FFFFFF]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <div className="text-right text-[11px] font-serif text-[#FFFFFF] opacity-70">
              <span className="tabular-nums font-mono">{availableCount}</span> Free ·{' '}
              <span className="tabular-nums font-mono">{reservedCount}</span> Rsv ·{' '}
              <span className="tabular-nums font-mono">{occupiedCount}</span> Occ
            </div>
          </div>
        </div>

        {/* Tables Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 divide-y sm:divide-y-0 divide-[#555555] border-b border-[#555555]">
          {filteredTables.map((table, idx) => {
            const isRightColDesktop = (idx + 1) % 4 === 0;
            const isRightColTablet = (idx + 1) % 2 === 0;

            return (
              <div
                key={table.id}
                className={`p-6 sm:p-8 flex flex-col justify-between min-h-[220px] bg-[#10121B] transition-colors relative group
                  sm:border-r border-[#555555] border-b sm:border-b
                  ${isRightColDesktop ? 'xl:border-r-0' : ''}
                  ${isRightColTablet ? 'lg:border-r sm:border-r-0 xl:border-r' : ''}
                `}
              >
                {/* Top Row: Table Number and Zone */}
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.25em] text-[#FFFFFF] opacity-50 font-serif block">
                        {table.zone}
                      </span>
                      <h3 className="font-serif text-3xl text-[#FFFFFF] font-light tracking-wide mt-1">
                        {table.number}
                      </h3>
                    </div>

                    <div className="text-right">
                      <span className="text-xs uppercase tracking-[0.2em] font-serif text-[#FFFFFF] border border-[#555555] px-2 py-0.5 inline-block">
                        {table.capacity} Guests
                      </span>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-70 mt-1 font-serif">
                        [ {table.status.toUpperCase()} ]
                      </div>
                    </div>
                  </div>

                  {/* Guest Info if Occupied or Reserved */}
                  <div className="mt-4 pt-3 border-t border-[#555555] min-h-[48px]">
                    {table.currentGuest ? (
                      <div>
                        <div className="text-xs font-serif text-[#FFFFFF] truncate">
                          Guest: <span className="underline">{table.currentGuest}</span>
                        </div>
                        {table.timeSlot && (
                          <div className="text-[10px] text-[#FFFFFF] opacity-60 font-serif tabular-nums mt-0.5">
                            Slot: {table.timeSlot}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-[11px] text-[#FFFFFF] opacity-40 font-serif italic">
                        No active seating. Ready for service.
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Row: Quick Status Toggles */}
                <div className="mt-6 pt-4 border-t border-[#555555] flex items-center justify-between gap-1 text-[10px] uppercase tracking-[0.15em] font-serif">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onUpdateTableStatus(table.id, 'Available')}
                      className={`px-2 py-1 border transition-colors cursor-pointer ${
                        table.status === 'Available'
                          ? 'bg-[#FFFFFF] text-[#10121B] border-[#FFFFFF]'
                          : 'border-[#555555] text-[#FFFFFF] hover:border-[#FFFFFF]'
                      }`}
                    >
                      Free
                    </button>
                    <button
                      onClick={() => onUpdateTableStatus(table.id, 'Reserved')}
                      className={`px-2 py-1 border transition-colors cursor-pointer ${
                        table.status === 'Reserved'
                          ? 'bg-[#FFFFFF] text-[#10121B] border-[#FFFFFF]'
                          : 'border-[#555555] text-[#FFFFFF] hover:border-[#FFFFFF]'
                      }`}
                    >
                      Rsv
                    </button>
                    <button
                      onClick={() => onUpdateTableStatus(table.id, 'Occupied')}
                      className={`px-2 py-1 border transition-colors cursor-pointer ${
                        table.status === 'Occupied'
                          ? 'bg-[#FFFFFF] text-[#10121B] border-[#FFFFFF]'
                          : 'border-[#555555] text-[#FFFFFF] hover:border-[#FFFFFF]'
                      }`}
                    >
                      Occ
                    </button>
                  </div>

                  <button
                    onClick={() => onDeleteTable(table.id)}
                    title="Remove table"
                    className="text-[#FFFFFF] opacity-30 hover:opacity-100 transition-opacity p-1 cursor-pointer text-xs"
                  >
                    ✕
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredTables.length === 0 && (
          <div className="p-16 text-center border-b border-[#555555]">
            <p className="font-serif text-lg text-[#FFFFFF] opacity-60">
              No tables found matching the current zone or status filter.
            </p>
            <button
              onClick={() => {
                setSelectedZone('All');
                setSelectedStatus('All');
              }}
              className="mt-4 border border-[#FFFFFF] px-4 py-2 text-xs uppercase tracking-[0.2em] font-serif text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#10121B] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
