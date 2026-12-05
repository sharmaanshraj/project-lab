import React, { useState } from 'react';
import { Reservation, Table } from '../types';

interface NewReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddReservation: (reservation: Omit<Reservation, 'id'>) => void;
  availableTables: Table[];
  prefilledCustomerName?: string;
  prefilledPhone?: string;
  prefilledEmail?: string;
}

export const NewReservationModal: React.FC<NewReservationModalProps> = ({
  isOpen,
  onClose,
  onAddReservation,
  availableTables,
  prefilledCustomerName = '',
  prefilledPhone = '',
  prefilledEmail = '',
}) => {
  const [guestName, setGuestName] = useState(prefilledCustomerName);
  const [guestPhone, setGuestPhone] = useState(prefilledPhone);
  const [guestEmail, setGuestEmail] = useState(prefilledEmail);
  const [partySize, setPartySize] = useState<number>(2);
  const [date, setDate] = useState<string>('2026-11-12');
  const [time, setTime] = useState<string>('19:30');
  const [tableNumber, setTableNumber] = useState<string>(
    availableTables.length > 0 ? availableTables[0].number : 'T-04'
  );
  const [specialNotes, setSpecialNotes] = useState<string>('');
  const [isVip, setIsVip] = useState<boolean>(false);

  // Sync prefilled values if opened for a specific customer
  React.useEffect(() => {
    if (prefilledCustomerName) setGuestName(prefilledCustomerName);
    if (prefilledPhone) setGuestPhone(prefilledPhone);
    if (prefilledEmail) setGuestEmail(prefilledEmail);
  }, [prefilledCustomerName, prefilledPhone, prefilledEmail]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    onAddReservation({
      guestName: guestName.trim(),
      guestPhone: guestPhone.trim() || '+1 (555) 000-0000',
      guestEmail: guestEmail.trim() || 'guest@aurelia.com',
      tableNumber,
      partySize: Number(partySize),
      date,
      time,
      status: 'Confirmed',
      specialNotes: specialNotes.trim(),
      isVip,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#10121B]/90 backdrop-blur-none">
      <div className="w-full max-w-xl bg-[#10121B] border border-[#555555] p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#555555] pb-4">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#FFFFFF] opacity-60 font-serif">
              Seating Ledger Allocation
            </div>
            <h3 className="font-serif text-2xl text-[#FFFFFF] font-light">
              Create New Reservation
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#FFFFFF] opacity-50 hover:opacity-100 text-lg cursor-pointer p-1"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 font-serif">
          {/* Guest Name & VIP */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
                Guest Full Name *
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Margaret Holloway"
                className="w-full bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-sm text-[#FFFFFF] outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
                VIP Patron
              </label>
              <button
                type="button"
                onClick={() => setIsVip(!isVip)}
                className={`w-full py-2 text-xs uppercase tracking-[0.15em] border transition-colors cursor-pointer ${
                  isVip
                    ? 'bg-[#FFFFFF] text-[#10121B] border-[#FFFFFF]'
                    : 'bg-transparent text-[#FFFFFF] border-[#555555]'
                }`}
              >
                {isVip ? 'VIP [ YES ]' : 'Standard'}
              </button>
            </div>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                placeholder="+1 (555) 012-3456"
                className="w-full bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-sm text-[#FFFFFF] outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="patron@domain.com"
                className="w-full bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-sm text-[#FFFFFF] outline-none"
              />
            </div>
          </div>

          {/* Date, Time & Party Size */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#10121B] border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-xs text-[#FFFFFF] outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
                Time Slot
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-[#10121B] border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-xs text-[#FFFFFF] outline-none cursor-pointer"
              >
                <option value="17:30">17:30 Early Service</option>
                <option value="18:00">18:00 Dinner</option>
                <option value="18:30">18:30 Dinner</option>
                <option value="19:00">19:00 Prime Dinner</option>
                <option value="19:30">19:30 Prime Dinner</option>
                <option value="20:00">20:00 Prime Dinner</option>
                <option value="20:30">20:30 Late Service</option>
                <option value="21:00">21:00 Late Service</option>
                <option value="21:30">21:30 Supper</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
                Party Size
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={partySize}
                onChange={(e) => setPartySize(Number(e.target.value))}
                className="w-full bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-sm text-[#FFFFFF] outline-none"
              />
            </div>
          </div>

          {/* Table Allocation */}
          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
              Select Table Allocation
            </label>
            <select
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              className="w-full bg-[#10121B] border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-xs text-[#FFFFFF] outline-none cursor-pointer"
            >
              {availableTables.map((t) => (
                <option key={t.id} value={t.number}>
                  {t.number} — {t.zone} ({t.capacity} Seats) [{t.status}]
                </option>
              ))}
              {availableTables.length === 0 && (
                <option value="T-01">T-01 — Waitlist Allocation</option>
              )}
            </select>
          </div>

          {/* Special Hospitality Notes */}
          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
              Special Hospitality / Dietary Notes
            </label>
            <textarea
              rows={2}
              value={specialNotes}
              onChange={(e) => setSpecialNotes(e.target.value)}
              placeholder="e.g. Anniversary dinner, window preference, pescatarian menu..."
              className="w-full bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-xs text-[#FFFFFF] placeholder-[#555555] outline-none"
            />
          </div>

          {/* Form Actions */}
          <div className="pt-4 border-t border-[#555555] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="border border-[#555555] px-5 py-2 text-xs uppercase tracking-[0.2em] text-[#FFFFFF] opacity-70 hover:opacity-100 hover:border-[#FFFFFF] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="border border-[#FFFFFF] bg-[#FFFFFF] text-[#10121B] hover:bg-transparent hover:text-[#FFFFFF] px-6 py-2 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
