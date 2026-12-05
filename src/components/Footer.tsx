import React from 'react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  return (
    <footer className="w-full bg-[#10121B] border-t border-[#555555] font-serif text-[#FFFFFF]">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#555555]">
          {/* Brand & Concept */}
          <div className="md:col-span-5 p-8 sm:p-12 space-y-4">
            <span className="text-2xl font-light tracking-[0.25em] uppercase block">
              AURELIA
            </span>
            <div className="text-[10px] uppercase tracking-[0.3em] opacity-60">
              Restaurant Table Reservation System
            </div>
            <p className="text-xs opacity-70 leading-relaxed max-w-sm">
              An architectural operating system crafted for fine dining rooms, sommelier cellar
              allocations, and discreet hospitality management.
            </p>
            <div className="pt-2 text-[11px] opacity-50 uppercase tracking-[0.15em]">
              Palette: #10121B · #FFFFFF · #555555
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 p-8 sm:p-12 space-y-3">
            <div className="text-[10px] uppercase tracking-[0.3em] opacity-60">
              Direct Access
            </div>
            <ul className="space-y-2 text-xs uppercase tracking-[0.2em] opacity-80">
              <li>
                <button
                  onClick={() => onNavigate('overview')}
                  className="hover:opacity-100 hover:underline cursor-pointer"
                >
                  Floor Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('manage-tables')}
                  className="hover:opacity-100 hover:underline cursor-pointer"
                >
                  Manage Tables
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('manage-reservations')}
                  className="hover:opacity-100 hover:underline cursor-pointer"
                >
                  Manage Reservations
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('manage-customers')}
                  className="hover:opacity-100 hover:underline cursor-pointer"
                >
                  Manage Customers
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('revenue-trends')}
                  className="hover:opacity-100 hover:underline cursor-pointer"
                >
                  Revenue Trends
                </button>
              </li>
            </ul>
          </div>

          {/* Service Hours & Table Protocol */}
          <div className="md:col-span-4 p-8 sm:p-12 space-y-4 flex flex-col justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-[0.3em] opacity-60 mb-2">
                Service Schedule
              </div>
              <div className="text-xs space-y-1 opacity-75">
                <div className="flex justify-between">
                  <span>First Seating (Early):</span>
                  <span className="tabular-nums font-mono">17:30 – 19:30</span>
                </div>
                <div className="flex justify-between">
                  <span>Prime Dinner Seating:</span>
                  <span className="tabular-nums font-mono">19:30 – 21:30</span>
                </div>
                <div className="flex justify-between">
                  <span>Supper & Digestifs:</span>
                  <span className="tabular-nums font-mono">21:30 – 00:00</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#555555]">
              <button
                onClick={onOpenBooking}
                className="w-full border border-[#FFFFFF] bg-transparent text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#10121B] py-2.5 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
              >
                Instant Seating Request
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Strict Palette Notice */}
        <div className="p-6 border-t border-[#555555] flex flex-col sm:flex-row items-center justify-between text-[11px] opacity-60 uppercase tracking-[0.2em] gap-3">
          <div>
            © 2026 Aurelia Hospitality Group. All rights reserved.
          </div>
          <div>
            Design: Pure 3-Color Dark Minimalist Grid
          </div>
        </div>
      </div>
    </footer>
  );
};
