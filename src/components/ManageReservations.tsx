import React, { useState } from 'react';
import { Reservation, ReservationStatus } from '../types';

interface ManageReservationsProps {
  reservations: Reservation[];
  onUpdateStatus: (id: string, newStatus: ReservationStatus) => void;
  onOpenNewBooking: () => void;
  onDeleteReservation: (id: string) => void;
}

export const ManageReservations: React.FC<ManageReservationsProps> = ({
  reservations,
  onUpdateStatus,
  onOpenNewBooking,
  onDeleteReservation,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedDate, setSelectedDate] = useState<string>('All');

  const filteredReservations = reservations.filter((res) => {
    const matchesSearch =
      res.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.tableNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.guestPhone.includes(searchQuery);

    const matchesStatus = selectedStatus === 'All' || res.status === selectedStatus;
    const matchesDate = selectedDate === 'All' || res.date === selectedDate;

    return matchesSearch && matchesStatus && matchesDate;
  });

  const confirmedCount = reservations.filter((r) => r.status === 'Confirmed').length;
  const seatedCount = reservations.filter((r) => r.status === 'Seated').length;
  const completedCount = reservations.filter((r) => r.status === 'Completed').length;

  return (
    <section id="manage-reservations" className="w-full bg-[#10121B] border-b border-[#555555]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="p-6 sm:p-10 border-b border-[#555555] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#FFFFFF] opacity-60 font-serif mb-2">
              Module 02 / Guest Logistics
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#FFFFFF] font-light tracking-tight">
              Manage Reservations
            </h2>
            <p className="text-xs sm:text-sm text-[#FFFFFF] opacity-75 font-serif mt-1 max-w-xl">
              Chronological guest ledger. Maintain table allocation, monitor guest arrival pacing,
              and record dietary accommodations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenNewBooking}
              className="border border-[#FFFFFF] bg-[#FFFFFF] text-[#10121B] hover:bg-transparent hover:text-[#FFFFFF] px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-serif transition-colors cursor-pointer"
            >
              + New Reservation
            </button>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#555555]">
          {/* Search Input */}
          <div className="md:col-span-5 p-4 sm:p-6 border-b md:border-b-0 md:border-r border-[#555555]">
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-50 font-serif mb-2">
              Search by Guest or Table:
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. Alistair, T-03, or phone..."
              className="w-full bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-3.5 py-2 text-sm text-[#FFFFFF] placeholder-[#555555] font-serif outline-none"
            />
          </div>

          {/* Status & Date Filters */}
          <div className="md:col-span-7 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-50 mr-1 font-serif">
                  Status:
                </span>
                {(['All', 'Confirmed', 'Seated', 'Completed', 'Cancelled'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => setSelectedStatus(st)}
                    className={`px-2.5 py-1 text-[11px] uppercase tracking-[0.15em] font-serif transition-colors cursor-pointer border ${
                      selectedStatus === st
                        ? 'bg-[#FFFFFF] text-[#10121B] border-[#FFFFFF]'
                        : 'bg-transparent text-[#FFFFFF] border-[#555555] hover:border-[#FFFFFF]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-50 mr-1 font-serif">
                  Date:
                </span>
                {(['All', '2026-11-12', '2026-11-13'] as const).map((dt) => (
                  <button
                    key={dt}
                    onClick={() => setSelectedDate(dt)}
                    className={`px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] font-serif transition-colors cursor-pointer border ${
                      selectedDate === dt
                        ? 'bg-[#FFFFFF] text-[#10121B] border-[#FFFFFF]'
                        : 'bg-transparent text-[#FFFFFF] border-[#555555] hover:border-[#FFFFFF]'
                    }`}
                  >
                    {dt === '2026-11-12' ? 'Today (Nov 12)' : dt === '2026-11-13' ? 'Tomorrow (Nov 13)' : 'All Dates'}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-right text-[11px] font-serif text-[#FFFFFF] opacity-70">
              <span className="tabular-nums font-mono">{confirmedCount}</span> Confirmed ·{' '}
              <span className="tabular-nums font-mono">{seatedCount}</span> Seated ·{' '}
              <span className="tabular-nums font-mono">{completedCount}</span> Done
            </div>
          </div>
        </div>

        {/* Reservations Ledger Table / Grid */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#555555] text-[10px] uppercase tracking-[0.25em] text-[#FFFFFF] opacity-60 font-serif">
                <th className="py-4 px-6 font-normal">Guest Name</th>
                <th className="py-4 px-6 font-normal">Table</th>
                <th className="py-4 px-6 font-normal">Party</th>
                <th className="py-4 px-6 font-normal">Date & Time</th>
                <th className="py-4 px-6 font-normal">Special Notes</th>
                <th className="py-4 px-6 font-normal">Status</th>
                <th className="py-4 px-6 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#555555] font-serif text-sm">
              {filteredReservations.map((res) => (
                <tr key={res.id} className="hover:bg-[#FFFFFF]/5 transition-colors">
                  {/* Guest Name & Contact */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <span className="font-light text-base text-[#FFFFFF]">{res.guestName}</span>
                      {res.isVip && (
                        <span className="text-[9px] uppercase tracking-[0.2em] border border-[#FFFFFF] px-1.5 py-0.2 text-[#FFFFFF]">
                          VIP
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[#FFFFFF] opacity-60 tabular-nums font-mono mt-0.5">
                      {res.guestPhone} · {res.guestEmail}
                    </div>
                  </td>

                  {/* Table Assigned */}
                  <td className="py-4 px-6">
                    <span className="text-base font-light text-[#FFFFFF] tracking-wider">
                      {res.tableNumber}
                    </span>
                  </td>

                  {/* Party Size */}
                  <td className="py-4 px-6 tabular-nums">
                    <span className="text-sm text-[#FFFFFF]">{res.partySize} Guests</span>
                  </td>

                  {/* Date & Time */}
                  <td className="py-4 px-6 tabular-nums">
                    <div className="text-sm text-[#FFFFFF]">{res.time}</div>
                    <div className="text-xs text-[#FFFFFF] opacity-60">{res.date}</div>
                  </td>

                  {/* Special Notes */}
                  <td className="py-4 px-6 max-w-xs">
                    <p className="text-xs text-[#FFFFFF] opacity-75 truncate" title={res.specialNotes}>
                      {res.specialNotes || '—'}
                    </p>
                  </td>

                  {/* Status Badge (Pure 3 colors) */}
                  <td className="py-4 px-6 whitespace-nowrap">
                    <span
                      className={`text-[10px] uppercase tracking-[0.2em] px-2 py-1 border font-serif inline-block ${
                        res.status === 'Seated'
                          ? 'bg-[#FFFFFF] text-[#10121B] border-[#FFFFFF]'
                          : res.status === 'Confirmed'
                          ? 'border-[#FFFFFF] text-[#FFFFFF]'
                          : 'border-[#555555] text-[#FFFFFF] opacity-60'
                      }`}
                    >
                      {res.status}
                    </span>
                  </td>

                  {/* Operational Action Buttons */}
                  <td className="py-4 px-6 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1.5 text-[11px] uppercase tracking-[0.15em]">
                      {res.status === 'Confirmed' && (
                        <button
                          onClick={() => onUpdateStatus(res.id, 'Seated')}
                          className="border border-[#FFFFFF] px-2.5 py-1 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#10121B] transition-colors cursor-pointer"
                        >
                          Seat
                        </button>
                      )}

                      {res.status === 'Seated' && (
                        <button
                          onClick={() => onUpdateStatus(res.id, 'Completed')}
                          className="border border-[#FFFFFF] px-2.5 py-1 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#10121B] transition-colors cursor-pointer"
                        >
                          Complete
                        </button>
                      )}

                      {res.status !== 'Cancelled' && res.status !== 'Completed' && (
                        <button
                          onClick={() => onUpdateStatus(res.id, 'Cancelled')}
                          className="border border-[#555555] px-2 py-1 text-[#FFFFFF] opacity-60 hover:opacity-100 hover:border-[#FFFFFF] transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}

                      <button
                        onClick={() => onDeleteReservation(res.id)}
                        title="Delete booking"
                        className="text-[#FFFFFF] opacity-30 hover:opacity-100 p-1 cursor-pointer transition-opacity"
                      >
                        ✕
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredReservations.length === 0 && (
          <div className="p-16 text-center border-t border-[#555555]">
            <p className="font-serif text-lg text-[#FFFFFF] opacity-60">
              No reservations found matching the current query.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedStatus('All');
                setSelectedDate('All');
              }}
              className="mt-4 border border-[#FFFFFF] px-4 py-2 text-xs uppercase tracking-[0.2em] font-serif text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#10121B] transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
