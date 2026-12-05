import React, { useState } from 'react';
import { Customer } from '../types';

interface ManageCustomersProps {
  customers: Customer[];
  onOpenAddCustomer: () => void;
  onQuickBookForCustomer: (customer: Customer) => void;
  onDeleteCustomer: (id: string) => void;
}

export const ManageCustomers: React.FC<ManageCustomersProps> = ({
  customers,
  onOpenAddCustomer,
  onQuickBookForCustomer,
  onDeleteCustomer,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterVip, setFilterVip] = useState<'All' | 'VIP' | 'Regular'>('All');

  const filteredCustomers = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery);

    const matchesVip =
      filterVip === 'All' ? true : filterVip === 'VIP' ? c.isVip : !c.isVip;

    return matchesSearch && matchesVip;
  });

  const vipCount = customers.filter((c) => c.isVip).length;

  return (
    <section id="manage-customers" className="w-full bg-[#10121B] border-b border-[#555555]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="p-6 sm:p-10 border-b border-[#555555] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#FFFFFF] opacity-60 font-serif mb-2">
              Module 03 / Hospitality Directory
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#FFFFFF] font-light tracking-tight">
              Manage Customers
            </h2>
            <p className="text-xs sm:text-sm text-[#FFFFFF] opacity-75 font-serif mt-1 max-w-xl">
              Centralized patron profiles. Retain dining preferences, wine cellar inclinations,
              and historical visit frequencies.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenAddCustomer}
              className="border border-[#FFFFFF] bg-[#FFFFFF] text-[#10121B] hover:bg-transparent hover:text-[#FFFFFF] px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-serif transition-colors cursor-pointer"
            >
              + Add Customer
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#555555]">
          <div className="md:col-span-6 p-4 sm:p-6 border-b md:border-b-0 md:border-r border-[#555555]">
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-50 font-serif mb-2">
              Search Patron Directory:
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, or telephone..."
              className="w-full bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-3.5 py-2 text-sm text-[#FFFFFF] placeholder-[#555555] font-serif outline-none"
            />
          </div>

          <div className="md:col-span-6 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-50 font-serif">
                Category:
              </span>
              {(['All', 'VIP', 'Regular'] as const).map((tier) => (
                <button
                  key={tier}
                  onClick={() => setFilterVip(tier)}
                  className={`px-3 py-1 text-xs uppercase tracking-[0.15em] font-serif transition-colors cursor-pointer border ${
                    filterVip === tier
                      ? 'bg-[#FFFFFF] text-[#10121B] border-[#FFFFFF]'
                      : 'bg-transparent text-[#FFFFFF] border-[#555555] hover:border-[#FFFFFF]'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>

            <div className="text-right text-[11px] font-serif text-[#FFFFFF] opacity-70">
              <span className="tabular-nums font-mono">{vipCount}</span> VIP Members ·{' '}
              <span className="tabular-nums font-mono">{customers.length}</span> Total Patrons
            </div>
          </div>
        </div>

        {/* Customers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 divide-[#555555] border-b border-[#555555]">
          {filteredCustomers.map((customer, idx) => {
            const isRightColDesktop = (idx + 1) % 3 === 0;
            const isRightColTablet = (idx + 1) % 2 === 0;

            return (
              <div
                key={customer.id}
                className={`p-6 sm:p-8 flex flex-col justify-between min-h-[260px] bg-[#10121B] transition-colors relative group
                  md:border-r border-[#555555] border-b md:border-b
                  ${isRightColDesktop ? 'lg:border-r-0' : ''}
                  ${isRightColTablet ? 'md:border-r-0 lg:border-r' : ''}
                `}
              >
                <div>
                  {/* Top Row: Name and Tier */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-serif text-2xl text-[#FFFFFF] font-light">
                          {customer.name}
                        </h3>
                        {customer.isVip && (
                          <span className="text-[9px] uppercase tracking-[0.2em] border border-[#FFFFFF] px-1.5 py-0.2 text-[#FFFFFF] font-serif">
                            VIP
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[#FFFFFF] opacity-60 tabular-nums font-mono mt-1">
                        {customer.phone}
                      </div>
                      <div className="text-xs text-[#FFFFFF] opacity-60 font-serif">
                        {customer.email}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="block font-serif text-xl text-[#FFFFFF] tabular-nums">
                        {customer.totalVisits}
                      </span>
                      <span className="text-[9px] uppercase tracking-[0.15em] text-[#FFFFFF] opacity-50 block font-serif">
                        Visits
                      </span>
                    </div>
                  </div>

                  {/* Dining Metadata */}
                  <div className="mt-5 pt-3 border-t border-[#555555] space-y-1.5 text-xs font-serif">
                    <div className="flex items-center justify-between text-[#FFFFFF] opacity-80">
                      <span className="text-[10px] uppercase tracking-[0.15em] opacity-60">
                        Favorite Table:
                      </span>
                      <span className="underline">{customer.preferredTable}</span>
                    </div>

                    <div className="flex items-center justify-between text-[#FFFFFF] opacity-80">
                      <span className="text-[10px] uppercase tracking-[0.15em] opacity-60">
                        Last Visit:
                      </span>
                      <span className="tabular-nums font-mono">{customer.lastVisit}</span>
                    </div>

                    {customer.dietaryNotes && (
                      <div className="pt-1 text-[#FFFFFF] opacity-70 text-[11px] leading-relaxed">
                        <span className="opacity-50 uppercase tracking-[0.1em] text-[9px] block">
                          Hospitality Notes:
                        </span>
                        {customer.dietaryNotes}
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Row: Actions */}
                <div className="mt-6 pt-4 border-t border-[#555555] flex items-center justify-between text-[11px] uppercase tracking-[0.15em] font-serif">
                  <button
                    onClick={() => onQuickBookForCustomer(customer)}
                    className="border border-[#FFFFFF] px-3 py-1.5 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#10121B] transition-colors cursor-pointer"
                  >
                    Book Table
                  </button>

                  <button
                    onClick={() => onDeleteCustomer(customer.id)}
                    title="Remove record"
                    className="text-[#FFFFFF] opacity-30 hover:opacity-100 p-1 cursor-pointer transition-opacity text-xs"
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredCustomers.length === 0 && (
          <div className="p-16 text-center border-t border-[#555555]">
            <p className="font-serif text-lg text-[#FFFFFF] opacity-60">
              No customer records found matching "{searchQuery}".
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setFilterVip('All');
              }}
              className="mt-4 border border-[#FFFFFF] px-4 py-2 text-xs uppercase tracking-[0.2em] font-serif text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#10121B] transition-colors"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
