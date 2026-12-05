import React, { useState } from 'react';
import { TableBill } from '../types';

interface OrdersBillsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bills: TableBill[];
  onSettleBill: (billId: string) => void;
  onAddItemToBill: (billId: string, itemName: string, price: number) => void;
}

export const OrdersBillsModal: React.FC<OrdersBillsModalProps> = ({
  isOpen,
  onClose,
  bills,
  onSettleBill,
  onAddItemToBill,
}) => {
  const [selectedBillId, setSelectedBillId] = useState<string>(
    bills.length > 0 ? bills[0].id : ''
  );
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');

  if (!isOpen) return null;

  const currentBill = bills.find((b) => b.id === selectedBillId) || bills[0];

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentBill || !newItemName.trim() || !newItemPrice) return;
    onAddItemToBill(currentBill.id, newItemName.trim(), parseFloat(newItemPrice));
    setNewItemName('');
    setNewItemPrice('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#10121B]/90">
      <div className="w-full max-w-3xl bg-[#10121B] border border-[#555555] flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="p-6 border-b border-[#555555] flex items-start justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#FFFFFF] opacity-60 font-serif">
              Hospitality Accounting & Sommelier Pacing
            </div>
            <h3 className="font-serif text-2xl text-[#FFFFFF] font-light">
              Table Orders & Dining Bills
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#FFFFFF] opacity-50 hover:opacity-100 text-lg cursor-pointer p-1"
          >
            ✕
          </button>
        </div>

        {/* Modal Body: Split view of bills list and bill detail */}
        <div className="grid grid-cols-1 md:grid-cols-12 flex-1 overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#555555]">
          {/* Bills Left Column Selector */}
          <div className="md:col-span-4 p-4 overflow-y-auto space-y-2">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-50 font-serif block mb-2">
              Active Dining Checks:
            </span>
            {bills.map((b) => (
              <button
                key={b.id}
                onClick={() => setSelectedBillId(b.id)}
                className={`w-full text-left p-3 border transition-colors cursor-pointer font-serif ${
                  (currentBill && currentBill.id === b.id)
                    ? 'bg-[#FFFFFF] text-[#10121B] border-[#FFFFFF]'
                    : 'bg-transparent text-[#FFFFFF] border-[#555555] hover:border-[#FFFFFF]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-light text-base">{b.tableNumber}</span>
                  <span className="text-[10px] uppercase tracking-[0.15em] border border-current px-1 py-0.2">
                    {b.status}
                  </span>
                </div>
                <div className="text-xs truncate opacity-80 mt-1">{b.guestName}</div>
                <div className="text-[11px] tabular-nums font-mono opacity-70 mt-1">
                  ${b.total.toFixed(2)}
                </div>
              </button>
            ))}
          </div>

          {/* Bill Detail Right Column */}
          <div className="md:col-span-8 p-6 flex flex-col justify-between overflow-y-auto font-serif">
            {currentBill ? (
              <div className="space-y-6">
                {/* Bill Header Info */}
                <div className="flex items-start justify-between border-b border-[#555555] pb-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60">
                      Check for Table
                    </span>
                    <h4 className="font-serif text-2xl text-[#FFFFFF]">
                      {currentBill.tableNumber} — {currentBill.guestName}
                    </h4>
                    <span className="text-[11px] text-[#FFFFFF] opacity-60 tabular-nums font-mono">
                      Opened at {currentBill.openedAt}
                    </span>
                  </div>

                  <span
                    className={`text-xs uppercase tracking-[0.2em] px-2.5 py-1 border ${
                      currentBill.status === 'Open'
                        ? 'border-[#FFFFFF] text-[#FFFFFF]'
                        : 'border-[#555555] text-[#FFFFFF] opacity-50'
                    }`}
                  >
                    [ {currentBill.status.toUpperCase()} ]
                  </span>
                </div>

                {/* Itemized Order List */}
                <div className="space-y-2">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-60 border-b border-[#555555] pb-1 flex justify-between">
                    <span>Course / Vintage</span>
                    <span>Qty · Amount</span>
                  </div>

                  <div className="divide-y divide-[#555555]/50">
                    {currentBill.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="py-2 flex items-center justify-between text-xs text-[#FFFFFF]"
                      >
                        <div className="opacity-90">{item.name}</div>
                        <div className="tabular-nums font-mono opacity-80">
                          {item.quantity} × ${item.price.toFixed(2)} = $
                          {(item.quantity * item.price).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add Item to Bill Form (if open) */}
                {currentBill.status === 'Open' && (
                  <form
                    onSubmit={handleAddItem}
                    className="p-3 border border-[#555555] flex flex-wrap sm:flex-nowrap gap-2 items-center"
                  >
                    <input
                      type="text"
                      placeholder="Add course or vintage wine..."
                      value={newItemName}
                      onChange={(e) => setNewItemName(e.target.value)}
                      className="flex-1 bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-2 py-1 text-xs text-[#FFFFFF] outline-none"
                    />
                    <input
                      type="number"
                      placeholder="Price ($)"
                      step="0.01"
                      value={newItemPrice}
                      onChange={(e) => setNewItemPrice(e.target.value)}
                      className="w-24 bg-transparent border border-[#555555] focus:border-[#FFFFFF] px-2 py-1 text-xs text-[#FFFFFF] outline-none"
                    />
                    <button
                      type="submit"
                      className="border border-[#FFFFFF] bg-[#FFFFFF] text-[#10121B] hover:bg-transparent hover:text-[#FFFFFF] px-3 py-1 text-[11px] uppercase tracking-[0.15em] transition-colors cursor-pointer"
                    >
                      + Add
                    </button>
                  </form>
                )}

                {/* Subtotal & Settlement Summary */}
                <div className="pt-4 border-t border-[#555555] space-y-1 text-xs text-[#FFFFFF]">
                  <div className="flex justify-between opacity-70">
                    <span>Subtotal:</span>
                    <span className="tabular-nums font-mono">
                      ${currentBill.subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between opacity-70">
                    <span>Service & Tax (10%):</span>
                    <span className="tabular-nums font-mono">
                      ${currentBill.tax.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-light pt-2 border-t border-[#555555]">
                    <span>Total Check Amount:</span>
                    <span className="tabular-nums font-mono font-medium">
                      ${currentBill.total.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Settle Action */}
                <div className="pt-2 flex justify-end gap-3">
                  {currentBill.status === 'Open' && (
                    <button
                      onClick={() => onSettleBill(currentBill.id)}
                      className="border border-[#FFFFFF] bg-[#FFFFFF] text-[#10121B] hover:bg-transparent hover:text-[#FFFFFF] px-5 py-2 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
                    >
                      Settle & Close Bill
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-12 text-center text-[#FFFFFF] opacity-50">
                No active bills available.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
