import React from 'react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenBooking: () => void;
  onOpenBills: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onOpenBooking,
  onOpenBills,
}) => {
  return (
    <header className="w-full bg-[#10121B] border-b border-[#555555] sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4 sm:gap-8">
          {/* Brand Wordmark (Serif) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('hero')}
              className="text-left group cursor-pointer focus:outline-none"
            >
              <span className="font-serif text-xl sm:text-2xl font-light tracking-[0.2em] text-[#FFFFFF] uppercase block">
                AURELIA
              </span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#FFFFFF] opacity-60 block -mt-1 font-serif">
                Table Reservation System
              </span>
            </button>
          </div>

          {/* Clean Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.25em] text-[#FFFFFF]">
            <button
              onClick={() => onNavigate('overview')}
              className={`hover:opacity-100 transition-opacity cursor-pointer pb-1 ${
                activeSection === 'overview'
                  ? 'border-b border-[#FFFFFF] opacity-100'
                  : 'opacity-70'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => onNavigate('manage-tables')}
              className={`hover:opacity-100 transition-opacity cursor-pointer pb-1 ${
                activeSection === 'manage-tables'
                  ? 'border-b border-[#FFFFFF] opacity-100'
                  : 'opacity-70'
              }`}
            >
              Tables
            </button>
            <button
              onClick={() => onNavigate('manage-reservations')}
              className={`hover:opacity-100 transition-opacity cursor-pointer pb-1 ${
                activeSection === 'manage-reservations'
                  ? 'border-b border-[#FFFFFF] opacity-100'
                  : 'opacity-70'
              }`}
            >
              Reservations
            </button>
            <button
              onClick={() => onNavigate('manage-customers')}
              className={`hover:opacity-100 transition-opacity cursor-pointer pb-1 ${
                activeSection === 'manage-customers'
                  ? 'border-b border-[#FFFFFF] opacity-100'
                  : 'opacity-70'
              }`}
            >
              Customers
            </button>
            <button
              onClick={() => onNavigate('revenue-trends')}
              className={`hover:opacity-100 transition-opacity cursor-pointer pb-1 ${
                activeSection === 'revenue-trends'
                  ? 'border-b border-[#FFFFFF] opacity-100'
                  : 'opacity-70'
              }`}
            >
              Revenue
            </button>
            <button
              onClick={onOpenBills}
              className="hover:opacity-100 transition-opacity cursor-pointer pb-1 opacity-70"
            >
              Orders & Bills
            </button>
          </nav>

          {/* Primary Action Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenBooking}
              className="border border-[#FFFFFF] bg-transparent text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#10121B] px-4 sm:px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-serif transition-colors duration-150 cursor-pointer"
            >
              Book a Table
            </button>
          </div>
        </div>

        {/* Mobile Navigation Sub-bar */}
        <div className="md:hidden flex items-center justify-between py-2.5 border-t border-[#555555] overflow-x-auto text-[11px] uppercase tracking-[0.15em] text-[#FFFFFF] gap-4">
          <button
            onClick={() => onNavigate('overview')}
            className={`whitespace-nowrap ${activeSection === 'overview' ? 'underline' : 'opacity-70'}`}
          >
            Overview
          </button>
          <button
            onClick={() => onNavigate('manage-tables')}
            className={`whitespace-nowrap ${activeSection === 'manage-tables' ? 'underline' : 'opacity-70'}`}
          >
            Tables
          </button>
          <button
            onClick={() => onNavigate('manage-reservations')}
            className={`whitespace-nowrap ${activeSection === 'manage-reservations' ? 'underline' : 'opacity-70'}`}
          >
            Reservations
          </button>
          <button
            onClick={() => onNavigate('manage-customers')}
            className={`whitespace-nowrap ${activeSection === 'manage-customers' ? 'underline' : 'opacity-70'}`}
          >
            Customers
          </button>
          <button
            onClick={() => onNavigate('revenue-trends')}
            className={`whitespace-nowrap ${activeSection === 'revenue-trends' ? 'underline' : 'opacity-70'}`}
          >
            Revenue
          </button>
          <button
            onClick={onOpenBills}
            className="whitespace-nowrap opacity-70"
          >
            Bills
          </button>
        </div>
      </div>
    </header>
  );
};
