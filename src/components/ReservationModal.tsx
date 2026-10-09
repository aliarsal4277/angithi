import React, { useState } from 'react';
import { X, Calendar, Users, Clock, MessageSquare, Phone, CheckCircle2 } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('4');
  const [hallType, setHallType] = useState('Family Hall (Private)');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleBookOnWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `*TABLE / HALL RESERVATION INQUIRY*
*Restaurant:* Johar Atta Angeethi Restaurant
----------------------------------------
*Name:* ${name.trim() || 'Guest'}
*Phone:* ${phone.trim() || 'Not specified'}
*Date:* ${date || 'Today / Upcoming'}
*Time:* ${time || 'Dinner time'}
*Party Size:* ${guests} Persons
*Preferred Seating:* ${hallType}
${notes.trim() ? `*Special Request:* ${notes.trim()}\n` : ''}
----------------------------------------
Please confirm table availability and booking status. Thank you!`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/923320981411?text=${encoded}`, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#140f0c] text-[#faf7f2] rounded-2xl border border-[#3b2b20] shadow-2xl p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <span className="text-xs font-bold text-[#e07a38] uppercase tracking-wider block">
              Dine-In & Events
            </span>
            <h3 className="font-serif font-bold text-2xl text-white mt-1">
              Reserve a Table or Family Hall
            </h3>
            <p className="text-xs text-[#a99c8f] mt-1">
              Johar Atta Angeethi Restaurant · Direct confirmation via WhatsApp / Call
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#a99c8f] hover:text-white hover:bg-[#241a13] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07a38]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleBookOnWhatsApp} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-[#c4b5a7] block mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Tariq Khan"
                className="w-full px-3 py-2.5 rounded-lg bg-[#1c1510] border border-[#332418] text-xs text-[#faf7f2] placeholder-[#6e5d50] focus:outline-none focus:border-[#e07a38]"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#c4b5a7] block mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0332-XXXXXXX"
                className="w-full px-3 py-2.5 rounded-lg bg-[#1c1510] border border-[#332418] text-xs text-[#faf7f2] placeholder-[#6e5d50] focus:outline-none focus:border-[#e07a38]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-[#c4b5a7] block mb-1">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#1c1510] border border-[#332418] text-xs text-[#faf7f2] focus:outline-none focus:border-[#e07a38]"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#c4b5a7] block mb-1">
                Preferred Time
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#1c1510] border border-[#332418] text-xs text-[#faf7f2] focus:outline-none focus:border-[#e07a38]"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#c4b5a7] block mb-1">
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#1c1510] border border-[#332418] text-xs text-[#faf7f2] focus:outline-none focus:border-[#e07a38]"
              >
                <option value="2">2 Persons</option>
                <option value="4">4 Persons</option>
                <option value="6">6 Persons</option>
                <option value="8">8 Persons (Family Deal)</option>
                <option value="12">12 Persons (Dum Pukh Feast)</option>
                <option value="16+">16+ Persons (Mega Banquet)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-[#c4b5a7] block mb-1">
              Seating Atmosphere
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['Family Hall (Private)', 'Main Dining Hall', 'Open BBQ Yard'].map((type) => (
                <button
                  type="button"
                  key={type}
                  onClick={() => setHallType(type)}
                  className={`py-2 px-2 text-[11px] font-semibold rounded-lg border text-center transition-colors ${
                    hallType === type
                      ? 'bg-[#e07a38] text-white border-[#e07a38]'
                      : 'bg-[#1c1510] text-[#a99c8f] border-[#332418] hover:text-white'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-[#c4b5a7] block mb-1">
              Pre-Order Request or Event Notes (Optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Please pre-cook a 5-person BBQ Platter, birthday setup, high chairs..."
              className="w-full px-3 py-2.5 rounded-lg bg-[#1c1510] border border-[#332418] text-xs text-[#faf7f2] placeholder-[#6e5d50] focus:outline-none focus:border-[#e07a38] resize-none"
            />
          </div>

          <div className="pt-2 space-y-3">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25d366] hover:bg-[#20ba5a] text-[#08180c] font-bold text-xs tracking-wide transition-colors shadow-lg shadow-[#25d366]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366]"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Confirm Availability on WhatsApp</span>
            </button>

            <a
              href="tel:03320981411"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1c1510] hover:bg-[#241a13] border border-[#332418] text-[#c4b5a7] hover:text-white font-medium text-xs transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#22c55e]" />
              <span>Direct Phone Call: 0332 0981411</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};
