import React, { useState } from 'react';
import { Customer } from '../types';

interface AddCustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCustomer: (customer: Omit<Customer, 'id'>) => void;
}

export const AddCustomerModal: React.FC<AddCustomerModalProps> = ({
  isOpen,
  onClose,
  onAddCustomer,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [isVip, setIsVip] = useState(false);
  const [preferredTable, setPreferredTable] = useState('T-01 (Window Alcove)');
  const [dietaryNotes, setDietaryNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddCustomer({
      name: name.trim(),
      phone: phone.trim() || '+1 (555) 000-0000',
      email: email.trim() || 'patron@domain.com',
      isVip,
      totalVisits: 1,
      lastVisit: new Date().toISOString().split('T')[0],
      preferredTable,
      dietaryNotes: dietaryNotes.trim(),
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#10121B]/90">
      <div className="w-full max-w-md bg-[#10121B] border border-[#555555] p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between border-b border-[#555555] pb-4">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#FFFFFF] opacity-60 font-serif">
              Guest Registry
            </div>
            <h3 className="font-serif text-2xl text-[#FFFFFF] font-light">
              Add Customer Profile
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
              Patron Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Lady Vivienne Ward"
              className="w-full bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-sm text-[#FFFFFF] outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 234-5678"
                className="w-full bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-sm text-[#FFFFFF] outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="patron@domain.com"
                className="w-full bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-sm text-[#FFFFFF] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
                Patron Tier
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
                {isVip ? 'VIP Member' : 'Regular'}
              </button>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
                Preferred Table
              </label>
              <input
                type="text"
                value={preferredTable}
                onChange={(e) => setPreferredTable(e.target.value)}
                placeholder="e.g. T-03 (Main Dining)"
                className="w-full bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-xs text-[#FFFFFF] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 mb-1">
              Dietary & Hospitality Notes
            </label>
            <textarea
              rows={2}
              value={dietaryNotes}
              onChange={(e) => setDietaryNotes(e.target.value)}
              placeholder="e.g. Prefers sparkling water, sensitive to shellfish, wine lover..."
              className="w-full bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-3 py-2 text-xs text-[#FFFFFF] placeholder-[#555555] outline-none"
            />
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
              Save Customer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
