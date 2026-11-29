import React, { useEffect, useRef, useState } from 'react';
import {
  FilePlus2,
  History,
  MessageCircle,
  Minus,
  Plus,
  Printer,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { formatINR, INITIAL_SAMPLE_BILL, STORAGE_KEYS } from '../data/defaultStudioData';
import {
  BillLineItem,
  CatalogItem,
  PaymentMethod,
  SavedInvoice,
  StudioProfile,
} from '../types/studio';

interface BillingSectionProps {
  profile: StudioProfile;
  catalog: CatalogItem[];
  prefilledItemRequest: { item: CatalogItem; timestamp: number } | null;
}

function getTodayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function nextInvoiceCode(current: string): string {
  const match = current.match(/^(.*?)(\d+)$/);
  if (!match) {
    return `JPR-${String(Math.floor(Math.random() * 900) + 100)}`;
  }
  const prefix = match[1];
  const digits = match[2];
  const nextNum = String(Number(digits) + 1).padStart(digits.length, '0');
  return `${prefix}${nextNum}`;
}

export const BillingSection: React.FC<BillingSectionProps> = ({
  profile,
  catalog,
  prefilledItemRequest,
}) => {
  const [customerName, setCustomerName] = useState('Kiranbhai Vasava');
  const [customerPhone, setCustomerPhone] = useState('9825411022');
  const [invoiceNumber, setInvoiceNumber] = useState('JPR-104');
  const [invoiceDate, setInvoiceDate] = useState(getTodayISO);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [notes, setNotes] = useState('Ready for studio pickup on Friday after 4:00 PM');

  const [selectedCatalogId, setSelectedCatalogId] = useState<string>(
    catalog[0]?.id ?? ''
  );
  const [catalogQty, setCatalogQty] = useState<number>(1);

  const [customName, setCustomName] = useState('');
  const [customQty, setCustomQty] = useState<number>(1);
  const [customRate, setCustomRate] = useState<string>('');

  const [billItems, setBillItems] = useState<BillLineItem[]>(INITIAL_SAMPLE_BILL);
  const [discount, setDiscount] = useState<number>(150);
  const [billingFeedback, setBillingFeedback] = useState<string>('');

  const [savedHistory, setSavedHistory] = useState<SavedInvoice[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.INVOICE_HISTORY);
      return raw ? (JSON.parse(raw) as SavedInvoice[]) : [];
    } catch {
      return [];
    }
  });
  const [showHistory, setShowHistory] = useState(false);

  const customRateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (catalog.length > 0 && !catalog.some((c) => c.id === selectedCatalogId)) {
      setSelectedCatalogId(catalog[0].id);
    }
  }, [catalog, selectedCatalogId]);

  useEffect(() => {
    if (!prefilledItemRequest) return;
    const { item } = prefilledItemRequest;
    if (item.price > 0) {
      setBillItems((prev) => {
        const existing = prev.find((row) => row.name === item.name && row.rate === item.price);
        if (existing) {
          return prev.map((row) =>
            row.id === existing.id ? { ...row, qty: row.qty + 1 } : row
          );
        }
        return [
          ...prev,
          {
            id: `row-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name: item.name,
            qty: 1,
            rate: item.price,
          },
        ];
      });
      setBillingFeedback(`Added "${item.name}" to the estimate.`);
    } else {
      setCustomName(item.name);
      setCustomQty(1);
      setCustomRate('');
      setBillingFeedback(`Enter custom rate (₹) for "${item.name}".`);
      setTimeout(() => customRateInputRef.current?.focus(), 120);
    }
  }, [prefilledItemRequest]);

  const subtotal = billItems.reduce((sum, row) => sum + row.qty * row.rate, 0);
  const appliedDiscount = Math.min(subtotal, Math.max(0, Number(discount) || 0));
  const grandTotal = Math.max(0, subtotal - appliedDiscount);

  const handleAddCatalogItem = () => {
    const item = catalog.find((c) => c.id === selectedCatalogId);
    if (!item) return;
    const qty = Math.max(1, Number(catalogQty) || 1);

    if (item.price === 0) {
      setCustomName(item.name);
      setCustomQty(qty);
      setCustomRate('');
      setBillingFeedback(`"${item.name}" uses a custom rate — enter the agreed amount below.`);
      customRateInputRef.current?.focus();
      return;
    }

    setBillItems((prev) => {
      const existing = prev.find((row) => row.name === item.name && row.rate === item.price);
      if (existing) {
        return prev.map((row) =>
          row.id === existing.id ? { ...row, qty: row.qty + qty } : row
        );
      }
      return [
        ...prev,
        {
          id: `row-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: item.name,
          qty,
          rate: item.price,
        },
      ];
    });
    setCatalogQty(1);
    setBillingFeedback('');
  };

  const handleAddCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customName.trim();
    if (!trimmed || customRate === '') return;
    const rate = Math.max(0, Number(customRate) || 0);
    const qty = Math.max(1, Number(customQty) || 1);

    setBillItems((prev) => [
      ...prev,
      {
        id: `row-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: trimmed,
        qty,
        rate,
      },
    ]);
    setCustomName('');
    setCustomQty(1);
    setCustomRate('');
    setBillingFeedback('');
  };

  const handleAdjustRowQty = (id: string, delta: number) => {
    setBillItems((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, qty: Math.max(1, row.qty + delta) } : row
      )
    );
  };

  const handleRemoveRow = (id: string) => {
    setBillItems((prev) => prev.filter((row) => row.id !== id));
  };

  const handleClearBill = () => {
    setBillItems([]);
    setCustomerName('');
    setCustomerPhone('');
    setDiscount(0);
    setNotes('');
    setInvoiceNumber((prev) => nextInvoiceCode(prev));
    setInvoiceDate(getTodayISO());
    setBillingFeedback('Started a fresh invoice.');
  };

  const handleSaveBillHistory = () => {
    if (billItems.length === 0) {
      setBillingFeedback('Add at least one item before saving the invoice.');
      return;
    }
    const record: SavedInvoice = {
      id: `inv-${Date.now()}`,
      invoiceNumber: invoiceNumber || 'JPR-104',
      date: invoiceDate,
      customerName: customerName.trim() || 'Walk-in Customer',
      customerPhone: customerPhone.trim(),
      paymentMethod,
      notes: notes.trim(),
      items: billItems,
      discount: appliedDiscount,
      total: grandTotal,
      savedAt: new Date().toISOString(),
    };
    const nextHistory = [record, ...savedHistory].slice(0, 25);
    setSavedHistory(nextHistory);
    try {
      localStorage.setItem(STORAGE_KEYS.INVOICE_HISTORY, JSON.stringify(nextHistory));
      setBillingFeedback(`Saved ${record.invoiceNumber} to recent invoices.`);
    } catch {
      setBillingFeedback('Could not save invoice history in browser storage.');
    }
  };

  const handleLoadHistoryInvoice = (record: SavedInvoice) => {
    setInvoiceNumber(record.invoiceNumber);
    setInvoiceDate(record.date);
    setCustomerName(record.customerName);
    setCustomerPhone(record.customerPhone);
    setPaymentMethod(record.paymentMethod);
    setNotes(record.notes);
    setBillItems(record.items);
    setDiscount(record.discount);
    setShowHistory(false);
    setBillingFeedback(`Loaded invoice ${record.invoiceNumber}.`);
  };

  const handleDeleteHistory = (id: string) => {
    const next = savedHistory.filter((h) => h.id !== id);
    setSavedHistory(next);
    try {
      localStorage.setItem(STORAGE_KEYS.INVOICE_HISTORY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const buildWhatsAppLink = () => {
    const digits = customerPhone.replace(/\D/g, '');
    const targetNumber =
      digits.length === 10
        ? `91${digits}`
        : digits.length > 10
        ? digits
        : profile.whatsappNumber;

    const lines = [
      `*${profile.brandFirst} ${profile.brandSecond}* — Invoice ${invoiceNumber}`,
      `Date: ${invoiceDate}`,
      customerName ? `Customer: ${customerName}` : null,
      '',
      ...billItems.map(
        (row) =>
          `• ${row.name} (${row.qty} × ₹${formatINR(row.rate)}) = ₹${formatINR(
            row.qty * row.rate
          )}`
      ),
      '',
      `Subtotal: ₹${formatINR(subtotal)}`,
      appliedDiscount > 0 ? `Discount: -₹${formatINR(appliedDiscount)}` : null,
      `*Total: ₹${formatINR(grandTotal)}*`,
      notes ? `Note: ${notes}` : null,
      '',
      `Thank you for choosing ${profile.brandFirst} ${profile.brandSecond}!`,
    ]
      .filter((x) => x !== null)
      .join('\n');

    return `https://wa.me/${targetNumber}?text=${encodeURIComponent(lines)}`;
  };

  return (
    <section id="billing" className="py-20 lg:py-24 bg-[#F3F1EC] border-t border-[#E5E0D5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="no-print flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#9A6F21] mb-2">
              Studio Estimate & Billing Desk
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413] tracking-tight">
              Instant Estimate & Invoice
            </h2>
            <p className="text-stone-600 mt-2 max-w-2xl text-sm sm:text-base">
              Calculate package or framing totals, generate an itemized receipt, and print or share directly on WhatsApp.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowHistory((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-stone-300 bg-white text-sm font-medium text-[#141413] hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <History className="w-4 h-4 text-[#9A6F21]" />
            Saved Bills ({savedHistory.length})
          </button>
        </div>

        {/* Saved Invoice History Panel */}
        {showHistory && (
          <div className="no-print mb-8 bg-white border border-stone-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-[#141413]">Saved Invoices</h3>
              <button
                type="button"
                onClick={() => setShowHistory(false)}
                className="text-xs text-stone-500 hover:text-[#141413] cursor-pointer"
              >
                Close
              </button>
            </div>
            {savedHistory.length === 0 ? (
              <p className="text-sm text-stone-500">
                No saved bills yet. Click &ldquo;Save Bill&rdquo; below any estimate to archive it here.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {savedHistory.map((inv) => (
                  <div
                    key={inv.id}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-lg border border-stone-200 bg-[#FAFAF9]"
                  >
                    <button
                      type="button"
                      onClick={() => handleLoadHistoryInvoice(inv)}
                      className="text-left min-w-0 flex-1 cursor-pointer"
                    >
                      <div className="font-mono text-xs text-[#9A6F21] font-medium">
                        {inv.invoiceNumber} · {inv.date}
                      </div>
                      <div className="text-sm font-medium text-[#141413] truncate">
                        {inv.customerName}
                      </div>
                      <div className="font-mono text-xs text-stone-600 tabular-nums mt-0.5">
                        ₹{formatINR(inv.total)} · {inv.items.length} item(s)
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteHistory(inv.id)}
                      aria-label={`Delete ${inv.invoiceNumber}`}
                      className="p-2 rounded-md text-stone-400 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Two-column Billing Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Invoice Form Controls (hidden on print) */}
          <div className="no-print lg:col-span-5 bg-white border border-stone-200 rounded-xl p-6 space-y-6">
            <div>
              <h3 className="text-base font-semibold text-[#141413] pb-3 border-b border-stone-200">
                Customer & Order Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-4">
                <div>
                  <label htmlFor="bill-customer" className="block text-xs font-medium text-stone-600 mb-1">
                    Customer Name
                  </label>
                  <input
                    id="bill-customer"
                    type="text"
                    placeholder="Customer full name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                  />
                </div>
                <div>
                  <label htmlFor="bill-phone" className="block text-xs font-medium text-stone-600 mb-1">
                    Phone Number
                  </label>
                  <input
                    id="bill-phone"
                    type="tel"
                    placeholder="10-digit mobile"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                  />
                </div>
                <div>
                  <label htmlFor="bill-inv" className="block text-xs font-medium text-stone-600 mb-1">
                    Invoice Number
                  </label>
                  <input
                    id="bill-inv"
                    type="text"
                    value={invoiceNumber}
                    onChange={(e) => setInvoiceNumber(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                  />
                </div>
                <div>
                  <label htmlFor="bill-date" className="block text-xs font-medium text-stone-600 mb-1">
                    Invoice Date
                  </label>
                  <input
                    id="bill-date"
                    type="date"
                    value={invoiceDate}
                    onChange={(e) => setInvoiceDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="bill-payment" className="block text-xs font-medium text-stone-600 mb-1">
                    Payment Status / Mode
                  </label>
                  <select
                    id="bill-payment"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                  >
                    <option value="Cash">Cash</option>
                    <option value="UPI">UPI</option>
                    <option value="Card">Card</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Pending">Pending / Estimate</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Add Catalog Item */}
            <div className="pt-2 border-t border-stone-200">
              <h3 className="text-base font-semibold text-[#141413] mb-3">
                Add Frame or Package
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-8">
                  <label htmlFor="bill-catalog-item" className="block text-xs font-medium text-stone-600 mb-1">
                    Select Item
                  </label>
                  <select
                    id="bill-catalog-item"
                    value={selectedCatalogId}
                    onChange={(e) => setSelectedCatalogId(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                  >
                    {catalog.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} — ₹{formatINR(item.price)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-4">
                  <label htmlFor="bill-catalog-qty" className="block text-xs font-medium text-stone-600 mb-1">
                    Qty
                  </label>
                  <input
                    id="bill-catalog-qty"
                    type="number"
                    min={1}
                    value={catalogQty}
                    onChange={(e) => setCatalogQty(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={handleAddCatalogItem}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#C99A43] text-[#141413] text-sm font-semibold hover:bg-[#d6a954] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add to Bill
              </button>
            </div>

            {/* Add Custom Service / Item */}
            <form onSubmit={handleAddCustomItem} className="pt-4 border-t border-stone-200">
              <h3 className="text-base font-semibold text-[#141413] mb-3">
                Add Custom Service
              </h3>
              <div className="space-y-3">
                <div>
                  <label htmlFor="bill-custom-name" className="block text-xs font-medium text-stone-600 mb-1">
                    Service or Item Description
                  </label>
                  <input
                    id="bill-custom-name"
                    type="text"
                    placeholder="e.g., 40-Sheet Karizma Wedding Album"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="bill-custom-qty" className="block text-xs font-medium text-stone-600 mb-1">
                      Quantity
                    </label>
                    <input
                      id="bill-custom-qty"
                      type="number"
                      min={1}
                      value={customQty}
                      onChange={(e) => setCustomQty(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                    />
                  </div>
                  <div>
                    <label htmlFor="bill-custom-rate" className="block text-xs font-medium text-stone-600 mb-1">
                      Rate (₹)
                    </label>
                    <input
                      ref={customRateInputRef}
                      id="bill-custom-rate"
                      type="number"
                      min={0}
                      placeholder="Amount"
                      value={customRate}
                      onChange={(e) => setCustomRate(e.target.value)}
                      className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#141413] text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer"
                >
                  Add Custom Item
                </button>
              </div>
            </form>

            <div className="pt-4 border-t border-stone-200">
              <label htmlFor="bill-notes" className="block text-xs font-medium text-stone-600 mb-1">
                Delivery / Advance Note
              </label>
              <input
                id="bill-notes"
                type="text"
                placeholder="e.g., Advance paid ₹500 · Pickup Friday"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
              />
            </div>

            {billingFeedback && (
              <p aria-live="polite" className="text-xs font-medium text-[#8C6318]">
                {billingFeedback}
              </p>
            )}
          </div>

          {/* Right Column: Live Printable Invoice Sheet */}
          <div className="lg:col-span-7 space-y-4">
            <div
              id="invoicePrint"
              className="print-only-sheet bg-white border border-stone-200 rounded-xl p-6 sm:p-8"
            >
              {/* Letterhead */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-stone-200">
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-bold tracking-wider text-[#141413]">
                    {profile.brandFirst}{' '}
                    <span className="text-[#9A6F21]">{profile.brandSecond}</span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1">
                    Photography · Cinematography · Custom Framing & Printing
                  </p>
                  <p className="text-xs text-stone-500 mt-1 max-w-sm">{profile.address}</p>
                  <p className="text-xs font-mono text-stone-600 mt-1">
                    Tel: {profile.phonePrimary} · {profile.phoneSecondary}
                  </p>
                </div>

                <div className="sm:text-right">
                  <div className="text-xs font-medium tracking-wider text-stone-500 uppercase">
                    Studio Invoice
                  </div>
                  <div className="font-mono text-lg font-semibold text-[#141413] mt-0.5 tabular-nums">
                    {invoiceNumber || 'JPR-104'}
                  </div>
                  <div className="font-mono text-xs text-stone-600 mt-1 tabular-nums">
                    Date: {invoiceDate}
                  </div>
                  <div className="text-xs text-stone-600 mt-0.5">
                    Mode: {paymentMethod}
                  </div>
                </div>
              </div>

              {/* Bill To */}
              <div className="py-4 border-b border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                <div>
                  <span className="text-xs text-stone-500">Billed To: </span>
                  <span className="font-semibold text-[#141413]">
                    {customerName.trim() || '—'}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-stone-500">Phone: </span>
                  <span className="font-mono text-[#141413] tabular-nums">
                    {customerPhone.trim() || '—'}
                  </span>
                </div>
              </div>

              {/* Line Items Table */}
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F6F4EF] text-xs font-semibold text-stone-700 border-b border-stone-200">
                      <th className="py-2.5 px-3">Item / Service</th>
                      <th className="py-2.5 px-3 text-center w-24">Qty</th>
                      <th className="py-2.5 px-3 text-right w-28">Rate</th>
                      <th className="py-2.5 px-3 text-right w-28">Amount</th>
                      <th className="no-print py-2.5 px-2 w-10 text-center"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 text-sm">
                    {billItems.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-10 px-4 text-center text-stone-400 text-sm">
                          No items added yet. Select a frame, package, or custom service on the left.
                        </td>
                      </tr>
                    ) : (
                      billItems.map((row) => (
                        <tr key={row.id}>
                          <td className="py-3 px-3 font-medium text-[#141413]">{row.name}</td>
                          <td className="py-3 px-3 text-center font-mono tabular-nums">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleAdjustRowQty(row.id, -1)}
                                aria-label={`Decrease quantity for ${row.name}`}
                                className="no-print w-6 h-6 inline-flex items-center justify-center rounded border border-stone-300 text-stone-600 hover:bg-stone-100 cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="min-w-[1.5rem] text-center">{row.qty}</span>
                              <button
                                type="button"
                                onClick={() => handleAdjustRowQty(row.id, 1)}
                                aria-label={`Increase quantity for ${row.name}`}
                                className="no-print w-6 h-6 inline-flex items-center justify-center rounded border border-stone-300 text-stone-600 hover:bg-stone-100 cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums text-stone-700">
                            ₹{formatINR(row.rate)}
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-[#141413]">
                            ₹{formatINR(row.qty * row.rate)}
                          </td>
                          <td className="no-print py-3 px-2 text-center">
                            <button
                              type="button"
                              onClick={() => handleRemoveRow(row.id)}
                              aria-label={`Remove ${row.name}`}
                              className="w-7 h-7 inline-flex items-center justify-center rounded text-stone-400 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Totals & Discount */}
              <div className="mt-6 pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-3 flex-1">
                  <div className="no-print max-w-[200px]">
                    <label htmlFor="bill-discount" className="block text-xs font-medium text-stone-600 mb-1">
                      Discount (₹)
                    </label>
                    <input
                      id="bill-discount"
                      type="number"
                      min={0}
                      value={discount}
                      onChange={(e) => setDiscount(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-3 py-1.5 text-sm font-mono tabular-nums border border-stone-300 rounded-lg bg-white focus:outline-2 focus:outline-[#C99A43]"
                    />
                  </div>
                  {notes.trim() && (
                    <p className="text-xs text-stone-600">
                      <span className="font-semibold text-[#141413]">Note:</span> {notes}
                    </p>
                  )}
                </div>

                <div className="sm:w-64 space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-stone-600">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums">₹{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-600">
                    <span>Discount</span>
                    <span className="font-mono tabular-nums">− ₹{formatINR(appliedDiscount)}</span>
                  </div>
                  <div className="pt-2 border-t border-stone-300 flex items-center justify-between text-base font-bold text-[#141413]">
                    <span>Total</span>
                    <span className="font-mono text-xl tabular-nums text-[#9A6F21]">
                      ₹{formatINR(grandTotal)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-500">
                <span>Thank you for choosing {profile.brandFirst} {profile.brandSecond}!</span>
                <span>{profile.footerTagline}</span>
              </div>
            </div>

            {/* Print & Actions Bar */}
            <div className="no-print flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C99A43] text-[#141413] text-sm font-semibold hover:bg-[#d6a954] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Print / Save PDF
              </button>

              <button
                type="button"
                onClick={handleSaveBillHistory}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#141413] text-white text-sm font-medium hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Save Bill
              </button>

              {billItems.length > 0 && (
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-stone-300 bg-white text-[#141413] text-sm font-medium hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#9A6F21]" />
                  Share on WhatsApp
                </a>
              )}

              <button
                type="button"
                onClick={handleClearBill}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-stone-300 bg-white text-stone-700 text-sm font-medium hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer ml-auto"
              >
                <FilePlus2 className="w-4 h-4" />
                New Bill
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
