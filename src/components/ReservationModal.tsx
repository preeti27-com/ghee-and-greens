import { useEffect, useState } from 'react';
import { CheckCircle2, Users, X } from 'lucide-react';
import type { LiveCrowdStatus, TableReservationPayload } from '../types/kitchen';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  crowdStatus: LiveCrowdStatus | null;
}

export function ReservationModal({
  isOpen,
  onClose,
  crowdStatus,
}: ReservationModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [partySize, setPartySize] = useState(2);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [seatingPreference, setSeatingPreference] = useState('Counter Bar');
  const [note, setNote] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successResult, setSuccessResult] = useState<{
    reservation_id: string;
    status: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (crowdStatus && crowdStatus.time_slots.length > 0 && !selectedSlot) {
      setSelectedSlot(crowdStatus.time_slots[0].slot);
    }
  }, [crowdStatus, selectedSlot]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setErrorMsg('Please enter a valid phone number for table coordination.');
      return;
    }
    if (!selectedSlot) {
      setErrorMsg('Please select a dining time slot.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: TableReservationPayload = {
        name: name.trim(),
        phone: phone.trim(),
        party_size: partySize,
        time_slot: selectedSlot,
        seating_preference: seatingPreference,
        note: note.trim(),
      };

      const res = await fetch('/api/reservations/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error('Unable to complete reservation at Punjab Law Gate.');
      }

      const data = await res.json();
      setSuccessResult({
        reservation_id: data.reservation_id,
        status: data.status,
        message: data.message,
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Reservation failed. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSuccessResult(null);
    setErrorMsg(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09291E]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Table reservation and live crowd modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleReset();
      }}
    >
      <div className="w-full max-w-xl bg-[#FAF7F0] text-[#102820] rounded-2xl overflow-hidden border border-[#0F3D2E]/20 shadow-2xl max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#0F3D2E] text-[#FAF7F0] flex items-center justify-between gap-4">
          <div>
            <span className="font-mono-tabular text-[11px] tracking-[0.16em] text-[#DFAF4B]">
              PUNJAB LAW GATE · COUNTER RESERVATIONS
            </span>
            <h2 className="font-display text-2xl font-semibold mt-0.5">
              Table Booking &amp; Live Waitlist
            </h2>
          </div>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Close modal"
            className="w-10 h-10 inline-flex items-center justify-center border border-[#FAF7F0]/20 text-[#FAF7F0] hover:bg-[#FAF7F0]/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          {successResult ? (
            <div className="bg-[#09291E] text-[#FAF7F0] p-8 text-center border border-[#DFAF4B]/40">
              <CheckCircle2 className="w-12 h-12 text-[#DFAF4B] mx-auto mb-3" aria-hidden="true" />
              <div className="font-mono-tabular text-xs tracking-[0.16em] text-[#DFAF4B]">
                BOOKING REF: {successResult.reservation_id}
              </div>
              <h3 className="font-display text-2xl font-semibold mt-2">
                {successResult.status === 'Waitlist'
                  ? 'Added to Waiting List'
                  : 'Table Reserved Successfully'}
              </h3>
              <p className="mt-2 text-sm text-[#FAF7F0]/80 leading-relaxed max-w-md mx-auto">
                {successResult.message} We look forward to welcoming you at Punjab
                Law Gate for party size of {partySize} at {selectedSlot}.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 px-6 py-3 bg-[#DFAF4B] text-[#09291E] font-mono-tabular text-xs font-semibold tracking-[0.14em] cursor-pointer"
              >
                DONE
              </button>
            </div>
          ) : (
            <>
              {/* Live Crowd Meter Indicator Box */}
              {crowdStatus && (
                <div
                  className={`p-4 border flex items-center justify-between gap-4 ${
                    crowdStatus.state === 'red'
                      ? 'bg-[#9E2A3B]/10 border-[#9E2A3B]/40 text-[#5A1721]'
                      : crowdStatus.state === 'yellow'
                        ? 'bg-[#C89B3C]/12 border-[#C89B3C]/55 text-[#5A4513]'
                        : 'bg-[#0F3D2E]/8 border-[#0F3D2E]/25 text-[#0F3D2E]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-3.5 h-3.5 rounded-full inline-block shrink-0 ${
                        crowdStatus.state === 'red'
                          ? 'bg-[#9E2A3B]'
                          : crowdStatus.state === 'yellow'
                            ? 'bg-[#C89B3C]'
                            : 'bg-[#0F3D2E]'
                      }`}
                    />
                    <div>
                      <div className="font-mono-tabular text-xs font-semibold tracking-[0.12em]">
                        {crowdStatus.status_label}
                      </div>
                      <div className="text-xs opacity-80 mt-0.5">
                        {crowdStatus.seated_guests} of {crowdStatus.max_capacity} seats filled ·{' '}
                        {crowdStatus.wait_time}
                      </div>
                    </div>
                  </div>
                  <div className="font-mono-tabular text-xs font-medium text-right shrink-0">
                    {crowdStatus.occupancy_pct}% BUSY
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 bg-[#9E2A3B]/10 border border-[#9E2A3B]/40 text-[#9E2A3B] text-xs leading-relaxed"
                >
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Time Slot Picker with Green / Yellow / Red badges */}
                <div>
                  <label className="block font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#4A6358] mb-2">
                    SELECT DINING TIME SLOT &amp; CROWD STATUS
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {crowdStatus?.time_slots.map((slot) => {
                      const isSelected = selectedSlot === slot.slot;
                      const dotColor =
                        slot.status === 'red'
                          ? 'bg-[#9E2A3B]'
                          : slot.status === 'yellow'
                            ? 'bg-[#C89B3C]'
                            : 'bg-[#0F3D2E]';
                      return (
                        <button
                          key={slot.slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot.slot)}
                          className={`p-3 text-left border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            isSelected
                              ? 'bg-[#0F3D2E] text-[#FAF7F0] border-[#0F3D2E]'
                              : 'bg-[#FAF7F0] text-[#102820] border-[#0F3D2E]/18 hover:border-[#0F3D2E]/50'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dotColor}`} />
                            <div className="min-w-0">
                              <div className="font-mono-tabular text-xs font-semibold truncate">
                                {slot.slot}
                              </div>
                              <div
                                className={`text-[10px] truncate mt-0.5 ${
                                  isSelected ? 'text-[#FAF7F0]/75' : 'text-[#4A6358]'
                                }`}
                              >
                                {slot.label}
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Party Size & Seating Preference */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="party-size"
                      className="block font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#4A6358] mb-1.5"
                    >
                      PARTY SIZE (GUESTS)
                    </label>
                    <div className="relative">
                      <select
                        id="party-size"
                        value={partySize}
                        onChange={(e) => setPartySize(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 bg-[#FAF7F0] border border-[#0F3D2E]/20 text-sm text-[#102820] focus:outline-none focus:border-[#0F3D2E]"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                      <Users className="absolute right-3.5 top-3 w-4 h-4 text-[#4A6358] pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="seating-pref"
                      className="block font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#4A6358] mb-1.5"
                    >
                      SEATING PREFERENCE
                    </label>
                    <select
                      id="seating-pref"
                      value={seatingPreference}
                      onChange={(e) => setSeatingPreference(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F0] border border-[#0F3D2E]/20 text-sm text-[#102820] focus:outline-none focus:border-[#0F3D2E]"
                    >
                      <option value="Counter Bar">Open Counter Bar</option>
                      <option value="Tandoor View">Clay Tandoor View</option>
                      <option value="Patio Seating">Sunny Patio Seating</option>
                      <option value="Quiet Booth">Quiet Corner Booth</option>
                    </select>
                  </div>
                </div>

                {/* Guest Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#4A6358] mb-1.5"
                    >
                      FULL NAME *
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Preeti Kumari"
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F0] border border-[#0F3D2E]/20 text-sm text-[#102820] focus:outline-none focus:border-[#0F3D2E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guest-phone"
                      className="block font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#4A6358] mb-1.5"
                    >
                      PHONE NUMBER *
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 9687472796"
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F0] border border-[#0F3D2E]/20 text-sm text-[#102820] focus:outline-none focus:border-[#0F3D2E]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-[#0F3D2E] hover:bg-[#175540] disabled:opacity-55 text-[#FAF7F0] font-mono-tabular text-xs font-semibold tracking-[0.14em] transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'PROCESSING BOOKING...' : 'CONFIRM TABLE RESERVATION / WAITLIST'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
