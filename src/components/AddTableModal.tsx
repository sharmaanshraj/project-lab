import React, { useState } from 'react';
import { Table, TableZone, TableStatus } from '../types';

interface AddTableModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTable: (table: Omit<Table, 'id'>) => void;
  nextTableNumber: string;
}

export const AddTableModal: React.FC<AddTableModalProps> = ({
  isOpen,
  onClose,
  onAddTable,
  nextTableNumber,
}) => {
  const [tableNumber, setTableNumber] = useState(nextTableNumber);
  const [capacity, setCapacity] = useState<number>(4);
  const [zone, setZone] = useState<TableZone>('Main Dining');
  const [status, setStatus] = useState<TableStatus>('Available');

  React.useEffect(() => {
    setTableNumber(nextTableNumber);
  }, [nextTableNumber]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tableNumber.trim()) return;

    onAddTable({
      number: tableNumber.trim(),
      capacity: Number(capacity),
      zone,
      status,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#10121B]/90">
      <div className="w-full max-w-md bg-[#10121B] border border-[#555555] p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between border-b border-[#555555] pb-4">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#FFFFFF] opacity-60 font-serif">
              Floor Configuration
            </div>
            <h3 className="font-serif text-2xl text-[#FFFFFF] font-light">
              Add Dining Station
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#FFFFFF] opacity-50 hover:opacity-100 text-lg cursor-pointer p-1"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 font-serif">
          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
              Table Designation *
            </label>
            <input
              type="text"
              required
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              placeholder="e.g. T-13"
              className="w-full bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-sm text-[#FFFFFF] outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
                Seating Capacity
              </label>
              <select
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                className="w-full bg-[#10121B] border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-xs text-[#FFFFFF] outline-none cursor-pointer"
              >
                <option value={2}>2 Guests</option>
                <option value={4}>4 Guests</option>
                <option value={6}>6 Guests</option>
                <option value={8}>8 Guests</option>
                <option value={10}>10 Guests</option>
                <option value={12}>12 Guests (Banquet)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
                Dining Zone
              </label>
              <select
                value={zone}
                onChange={(e) => setZone(e.target.value as TableZone)}
                className="w-full bg-[#10121B] border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-xs text-[#FFFFFF] outline-none cursor-pointer"
              >
                <option value="Main Dining">Main Dining</option>
                <option value="Garden Terrace">Garden Terrace</option>
                <option value="Window Alcove">Window Alcove</option>
                <option value="Private Vault">Private Vault</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
              Initial Floor Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as TableStatus)}
              className="w-full bg-[#10121B] border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-xs text-[#FFFFFF] outline-none cursor-pointer"
            >
              <option value="Available">Available (Open)</option>
              <option value="Reserved">Reserved</option>
              <option value="Occupied">Occupied (Seated)</option>
            </select>
          </div>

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
              Add Table
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
