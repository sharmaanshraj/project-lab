import React from 'react';

interface HeroSectionProps {
  onGetStarted: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenBills: () => void;
  totalTables: number;
  availableTables: number;
  totalReservations: number;
  totalCustomers: number;
  openBillsCount: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onGetStarted,
  onNavigateSection,
  onOpenBills,
  totalTables,
  availableTables,
  totalReservations,
  totalCustomers,
  openBillsCount,
}) => {
  return (
    <section className="w-full bg-[#10121B] border-b border-[#555555]">
      <div className="max-w-7xl mx-auto">
        {/* Main 2-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
          {/* Left Column: Title & Get Started */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#555555]">
            <div className="space-y-6">
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#FFFFFF] opacity-60 font-serif">
                Hospitality Architecture & Management
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#FFFFFF] leading-[1.1] tracking-tight">
                Restaurant Table <br />
                <span className="italic font-normal">Reservation System</span>
              </h1>

              <p className="font-serif text-base sm:text-lg text-[#FFFFFF] opacity-80 max-w-xl leading-relaxed pt-2">
                A minimal, grid-structured management suite built for refined service.
                Seamlessly coordinate floor seating, reservation pacing, VIP hospitality,
                and dining ledgers within a single quiet interface.
              </p>
            </div>

            {/* Action Row */}
            <div className="pt-10 sm:pt-14 space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={onGetStarted}
                  className="bg-[#FFFFFF] text-[#10121B] border border-[#FFFFFF] hover:bg-transparent hover:text-[#FFFFFF] px-8 py-3.5 text-xs uppercase tracking-[0.25em] font-serif transition-colors duration-150 cursor-pointer"
                >
                  Get Started
                </button>

                <button
                  onClick={() => onNavigateSection('manage-tables')}
                  className="bg-transparent text-[#FFFFFF] border border-[#555555] hover:border-[#FFFFFF] px-6 py-3.5 text-xs uppercase tracking-[0.25em] font-serif transition-colors duration-150 cursor-pointer"
                >
                  View Floor Plan
                </button>
              </div>

              {/* Bottom Quick-Metrics Strip */}
              <div className="grid grid-cols-3 pt-6 border-t border-[#555555] text-left">
                <div className="pr-4">
                  <span className="block text-2xl font-serif text-[#FFFFFF] tabular-nums">
                    {availableTables} / {totalTables}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 font-serif">
                    Tables Available
                  </span>
                </div>
                <div className="px-4 border-l border-[#555555]">
                  <span className="block text-2xl font-serif text-[#FFFFFF] tabular-nums">
                    {totalReservations}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 font-serif">
                    Active Bookings
                  </span>
                </div>
                <div className="pl-4 border-l border-[#555555]">
                  <span className="block text-2xl font-serif text-[#FFFFFF] tabular-nums">
                    {totalCustomers}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 font-serif">
                    Client Registry
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Customers, Tables, Reservations, Orders, Bills */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#10121B]">
            {/* Header of Right Column */}
            <div className="p-6 sm:p-8 border-b border-[#555555]">
              <div className="text-[10px] uppercase tracking-[0.3em] text-[#FFFFFF] opacity-60 font-serif mb-2">
                Operational Framework
              </div>
              <h2 className="font-serif text-xl sm:text-2xl text-[#FFFFFF] font-light leading-snug">
                Customers, Tables, Reservations, Orders, Bills
              </h2>
              <p className="text-xs text-[#FFFFFF] opacity-70 font-serif mt-1">
                Five synchronized modules governing floor flow and evening hospitality.
              </p>
            </div>

            {/* 5-Item Operational Grid */}
            <div className="divide-y divide-[#555555] flex-1 flex flex-col">
              {/* 1. Customers */}
              <div
                onClick={() => onNavigateSection('manage-customers')}
                className="p-5 sm:p-6 flex items-center justify-between hover:bg-[#FFFFFF]/5 cursor-pointer transition-colors group"
              >
                <div>
                  <div className="text-[10px] uppercase tracking-[0.25em] text-[#FFFFFF] opacity-50 font-serif">
                    Pillar 01
                  </div>
                  <h3 className="font-serif text-base text-[#FFFFFF] tracking-wide group-hover:underline">
                    Customers
                  </h3>
                  <p className="text-xs text-[#FFFFFF] opacity-65 font-serif mt-0.5">
                    Guest profiles, VIP history, culinary preferences & loyalty.
                  </p>
                </div>
                <div className="text-right pl-4">
                  <span className="font-serif text-lg text-[#FFFFFF] tabular-nums">
                    {totalCustomers}
                  </span>
                  <span className="block text-[9px] uppercase tracking-[0.15em] text-[#FFFFFF] opacity-50">
                    Profiles
                  </span>
                </div>
              </div>

              {/* 2. Tables */}
              <div
                onClick={() => onNavigateSection('manage-tables')}
                className="p-5 sm:p-6 flex items-center justify-between hover:bg-[#FFFFFF]/5 cursor-pointer transition-colors group"
              >
                <div>
                  <div className="text-[10px] uppercase tracking-[0.25em] text-[#FFFFFF] opacity-50 font-serif">
                    Pillar 02
                  </div>
                  <h3 className="font-serif text-base text-[#FFFFFF] tracking-wide group-hover:underline">
                    Tables
                  </h3>
                  <p className="text-xs text-[#FFFFFF] opacity-65 font-serif mt-0.5">
                    Real-time floor grid, seating capacities & zone configurations.
                  </p>
                </div>
                <div className="text-right pl-4">
                  <span className="font-serif text-lg text-[#FFFFFF] tabular-nums">
                    {totalTables}
                  </span>
                  <span className="block text-[9px] uppercase tracking-[0.15em] text-[#FFFFFF] opacity-50">
                    Capacity
                  </span>
                </div>
              </div>

              {/* 3. Reservations */}
              <div
                onClick={() => onNavigateSection('manage-reservations')}
                className="p-5 sm:p-6 flex items-center justify-between hover:bg-[#FFFFFF]/5 cursor-pointer transition-colors group"
              >
                <div>
                  <div className="text-[10px] uppercase tracking-[0.25em] text-[#FFFFFF] opacity-50 font-serif">
                    Pillar 03
                  </div>
                  <h3 className="font-serif text-base text-[#FFFFFF] tracking-wide group-hover:underline">
                    Reservations
                  </h3>
                  <p className="text-xs text-[#FFFFFF] opacity-65 font-serif mt-0.5">
                    Arrival timings, party allocation, notes & status transitions.
                  </p>
                </div>
                <div className="text-right pl-4">
                  <span className="font-serif text-lg text-[#FFFFFF] tabular-nums">
                    {totalReservations}
                  </span>
                  <span className="block text-[9px] uppercase tracking-[0.15em] text-[#FFFFFF] opacity-50">
                    Covers
                  </span>
                </div>
              </div>

              {/* 4. Orders */}
              <div
                onClick={onOpenBills}
                className="p-5 sm:p-6 flex items-center justify-between hover:bg-[#FFFFFF]/5 cursor-pointer transition-colors group"
              >
                <div>
                  <div className="text-[10px] uppercase tracking-[0.25em] text-[#FFFFFF] opacity-50 font-serif">
                    Pillar 04
                  </div>
                  <h3 className="font-serif text-base text-[#FFFFFF] tracking-wide group-hover:underline">
                    Orders
                  </h3>
                  <p className="text-xs text-[#FFFFFF] opacity-65 font-serif mt-0.5">
                    Course pacing, sommelier bottle allocations & dining notes.
                  </p>
                </div>
                <div className="text-right pl-4">
                  <span className="font-serif text-lg text-[#FFFFFF] tabular-nums">
                    Active
                  </span>
                  <span className="block text-[9px] uppercase tracking-[0.15em] text-[#FFFFFF] opacity-50">
                    Pacing
                  </span>
                </div>
              </div>

              {/* 5. Bills */}
              <div
                onClick={onOpenBills}
                className="p-5 sm:p-6 flex items-center justify-between hover:bg-[#FFFFFF]/5 cursor-pointer transition-colors group"
              >
                <div>
                  <div className="text-[10px] uppercase tracking-[0.25em] text-[#FFFFFF] opacity-50 font-serif">
                    Pillar 05
                  </div>
                  <h3 className="font-serif text-base text-[#FFFFFF] tracking-wide group-hover:underline">
                    Bills
                  </h3>
                  <p className="text-xs text-[#FFFFFF] opacity-65 font-serif mt-0.5">
                    Table checks, itemized dining records & final service settlement.
                  </p>
                </div>
                <div className="text-right pl-4">
                  <span className="font-serif text-lg text-[#FFFFFF] tabular-nums">
                    {openBillsCount}
                  </span>
                  <span className="block text-[9px] uppercase tracking-[0.15em] text-[#FFFFFF] opacity-50">
                    Open Checks
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
