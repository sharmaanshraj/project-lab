import { useState } from 'react';
import {
  INITIAL_TABLES,
  INITIAL_RESERVATIONS,
  INITIAL_CUSTOMERS,
  INITIAL_BILLS,
} from './data/initialData';
import {
  Table,
  Reservation,
  Customer,
  TableBill,
  TableStatus,
  ReservationStatus,
} from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ManageTables } from './components/ManageTables';
import { ManageReservations } from './components/ManageReservations';
import { ManageCustomers } from './components/ManageCustomers';
import { RevenueChartSection } from './components/RevenueChartSection';
import { NewReservationModal } from './components/NewReservationModal';
import { AddTableModal } from './components/AddTableModal';
import { AddCustomerModal } from './components/AddCustomerModal';
import { OrdersBillsModal } from './components/OrdersBillsModal';
import { Footer } from './components/Footer';

export default function App() {
  const [tables, setTables] = useState<Table[]>(INITIAL_TABLES);
  const [reservations, setReservations] = useState<Reservation[]>(INITIAL_RESERVATIONS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [bills, setBills] = useState<TableBill[]>(INITIAL_BILLS);

  // Navigation & Modals State
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isAddTableModalOpen, setIsAddTableModalOpen] = useState(false);
  const [isAddCustomerModalOpen, setIsAddCustomerModalOpen] = useState(false);
  const [isBillsModalOpen, setIsBillsModalOpen] = useState(false);

  // Prefill state when booking directly for a customer
  const [selectedCustomerForBooking, setSelectedCustomerForBooking] = useState<Customer | null>(null);

  // Navigation handler
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'overview' || sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleGetStarted = () => {
    handleNavigate('manage-tables');
  };

  // Table Handlers
  const handleUpdateTableStatus = (tableId: string, newStatus: TableStatus) => {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id === tableId) {
          return {
            ...t,
            status: newStatus,
            currentGuest: newStatus === 'Available' ? undefined : t.currentGuest,
            timeSlot: newStatus === 'Available' ? undefined : t.timeSlot,
          };
        }
        return t;
      })
    );
  };

  const handleAddTable = (newTableData: Omit<Table, 'id'>) => {
    const newId = `t-${Date.now()}`;
    const newTable: Table = {
      ...newTableData,
      id: newId,
    };
    setTables((prev) => [...prev, newTable]);
  };

  const handleDeleteTable = (tableId: string) => {
    setTables((prev) => prev.filter((t) => t.id !== tableId));
  };

  // Reservation Handlers with floor sync
  const handleUpdateReservationStatus = (id: string, newStatus: ReservationStatus) => {
    setReservations((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          // Sync table state automatically
          if (newStatus === 'Seated') {
            setTables((tbls) =>
              tbls.map((t) =>
                t.number === r.tableNumber
                  ? {
                      ...t,
                      status: 'Occupied',
                      currentGuest: r.guestName,
                      timeSlot: `${r.time} - Service`,
                    }
                  : t
              )
            );
          } else if (newStatus === 'Completed' || newStatus === 'Cancelled') {
            setTables((tbls) =>
              tbls.map((t) =>
                t.number === r.tableNumber && t.currentGuest === r.guestName
                  ? { ...t, status: 'Available', currentGuest: undefined, timeSlot: undefined }
                  : t
              )
            );
          }
          return { ...r, status: newStatus };
        }
        return r;
      })
    );
  };

  const handleAddReservation = (resData: Omit<Reservation, 'id'>) => {
    const newId = `res-${Date.now()}`;
    const newReservation: Reservation = {
      ...resData,
      id: newId,
    };

    setReservations((prev) => [newReservation, ...prev]);

    // Update table status to Reserved
    setTables((prev) =>
      prev.map((t) =>
        t.number === resData.tableNumber
          ? {
              ...t,
              status: 'Reserved',
              currentGuest: resData.guestName,
              timeSlot: `${resData.time} - Booking`,
            }
          : t
      )
    );

    // If customer exists, bump visit count; if not, add customer automatically
    setCustomers((prev) => {
      const existing = prev.find(
        (c) => c.name.toLowerCase() === resData.guestName.toLowerCase()
      );
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id
            ? {
                ...c,
                totalVisits: c.totalVisits + 1,
                lastVisit: resData.date,
                preferredTable: `${resData.tableNumber}`,
              }
            : c
        );
      } else {
        return [
          {
            id: `cust-${Date.now()}`,
            name: resData.guestName,
            phone: resData.guestPhone,
            email: resData.guestEmail,
            isVip: resData.isVip || false,
            totalVisits: 1,
            lastVisit: resData.date,
            preferredTable: resData.tableNumber,
            dietaryNotes: resData.specialNotes || 'No specific restrictions noted.',
          },
          ...prev,
        ];
      }
    });
  };

  const handleDeleteReservation = (id: string) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  };

  // Customer Handlers
  const handleAddCustomer = (custData: Omit<Customer, 'id'>) => {
    const newCustomer: Customer = {
      ...custData,
      id: `cust-${Date.now()}`,
    };
    setCustomers((prev) => [newCustomer, ...prev]);
  };

  const handleDeleteCustomer = (id: string) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
  };

  const handleQuickBookForCustomer = (customer: Customer) => {
    setSelectedCustomerForBooking(customer);
    setIsBookingModalOpen(true);
  };

  // Orders & Bills Handlers
  const handleSettleBill = (billId: string) => {
    setBills((prev) =>
      prev.map((b) =>
        b.id === billId
          ? {
              ...b,
              status: 'Settled',
              settledAt: new Date().toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
              }),
            }
          : b
      )
    );
  };

  const handleAddItemToBill = (billId: string, itemName: string, price: number) => {
    setBills((prev) =>
      prev.map((b) => {
        if (b.id === billId) {
          const updatedItems = [...b.items, { name: itemName, quantity: 1, price }];
          const newSubtotal = updatedItems.reduce((acc, i) => acc + i.quantity * i.price, 0);
          const newTax = newSubtotal * 0.1;
          return {
            ...b,
            items: updatedItems,
            subtotal: newSubtotal,
            tax: newTax,
            total: newSubtotal + newTax,
          };
        }
        return b;
      })
    );
  };

  const availableTables = tables.filter((t) => t.status === 'Available');
  const openBillsCount = bills.filter((b) => b.status === 'Open').length;

  return (
    <div className="min-h-screen bg-[#10121B] text-[#FFFFFF] font-serif selection:bg-[#FFFFFF] selection:text-[#10121B]">
      {/* Header */}
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenBooking={() => {
          setSelectedCustomerForBooking(null);
          setIsBookingModalOpen(true);
        }}
        onOpenBills={() => setIsBillsModalOpen(true)}
      />

      <main>
        {/* Large 2-Column Hero Section */}
        <HeroSection
          onGetStarted={handleGetStarted}
          onNavigateSection={handleNavigate}
          onOpenBills={() => setIsBillsModalOpen(true)}
          totalTables={tables.length}
          availableTables={availableTables.length}
          totalReservations={reservations.length}
          totalCustomers={customers.length}
          openBillsCount={openBillsCount}
        />

        {/* Data Visualization Section: Daily Revenue Trends (Recharts Bar Chart) */}
        <RevenueChartSection
          bills={bills}
          onOpenBills={() => setIsBillsModalOpen(true)}
        />

        {/* 1. Manage Tables Section */}
        <ManageTables
          tables={tables}
          onUpdateTableStatus={handleUpdateTableStatus}
          onOpenAddTable={() => setIsAddTableModalOpen(true)}
          onDeleteTable={handleDeleteTable}
        />

        {/* 2. Manage Reservations Section */}
        <ManageReservations
          reservations={reservations}
          onUpdateStatus={handleUpdateReservationStatus}
          onOpenNewBooking={() => {
            setSelectedCustomerForBooking(null);
            setIsBookingModalOpen(true);
          }}
          onDeleteReservation={handleDeleteReservation}
        />

        {/* 3. Manage Customers Section */}
        <ManageCustomers
          customers={customers}
          onOpenAddCustomer={() => setIsAddCustomerModalOpen(true)}
          onQuickBookForCustomer={handleQuickBookForCustomer}
          onDeleteCustomer={handleDeleteCustomer}
        />
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={() => {
          setSelectedCustomerForBooking(null);
          setIsBookingModalOpen(true);
        }}
      />

      {/* Modals & Dialogs */}
      <NewReservationModal
        isOpen={isBookingModalOpen}
        onClose={() => {
          setIsBookingModalOpen(false);
          setSelectedCustomerForBooking(null);
        }}
        onAddReservation={handleAddReservation}
        availableTables={availableTables.length > 0 ? availableTables : tables}
        prefilledCustomerName={selectedCustomerForBooking?.name || ''}
        prefilledPhone={selectedCustomerForBooking?.phone || ''}
        prefilledEmail={selectedCustomerForBooking?.email || ''}
      />

      <AddTableModal
        isOpen={isAddTableModalOpen}
        onClose={() => setIsAddTableModalOpen(false)}
        onAddTable={handleAddTable}
        nextTableNumber={`T-${String(tables.length + 1).padStart(2, '0')}`}
      />

      <AddCustomerModal
        isOpen={isAddCustomerModalOpen}
        onClose={() => setIsAddCustomerModalOpen(false)}
        onAddCustomer={handleAddCustomer}
      />

      <OrdersBillsModal
        isOpen={isBillsModalOpen}
        onClose={() => setIsBillsModalOpen(false)}
        bills={bills}
        onSettleBill={handleSettleBill}
        onAddItemToBill={handleAddItemToBill}
      />
    </div>
  );
}
