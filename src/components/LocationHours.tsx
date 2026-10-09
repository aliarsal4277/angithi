import React from 'react';
import { MapPin, Clock, Phone, Navigation, MessageSquare, CheckCircle, ExternalLink, Calendar } from 'lucide-react';

interface LocationHoursProps {
  onOpenReservation: () => void;
}

export const LocationHours: React.FC<LocationHoursProps> = ({ onOpenReservation }) => {
  const googleMapsUrl =
    'https://www.google.com/maps/@33.7578259,72.7688223,15z?entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D';

  const schedule = [
    { day: 'Monday', hours: '12:00 AM – 11:30 PM', isCurrent: false },
    { day: 'Tuesday', hours: '12:00 AM – 11:30 PM', isCurrent: false },
    { day: 'Wednesday', hours: '12:00 AM – 11:30 PM', isCurrent: false },
    { day: 'Thursday', hours: '12:00 AM – 11:30 PM', isCurrent: false },
    { day: 'Friday', hours: '12:00 AM – 11:30 PM', isCurrent: false },
    { day: 'Saturday', hours: '12:00 AM – 11:00 PM', isCurrent: false },
    { day: 'Sunday', hours: '12:00 AM – 11:00 PM', isCurrent: false },
  ];

  // Determine current day of week (0 = Sunday, 1 = Monday, etc.)
  const dayIndex = new Date().getDay();
  // Map JS getDay (0 = Sun, 1 = Mon ... 6 = Sat) to schedule array index (0 = Mon, 6 = Sun)
  const mappedIndex = dayIndex === 0 ? 6 : dayIndex - 1;
  schedule[mappedIndex].isCurrent = true;

  const currentSchedule = schedule[mappedIndex];

  return (
    <section id="location" className="py-20 bg-[#0d0a08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#e07a38] uppercase tracking-widest mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Visit Us In Person</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#faf7f2] tracking-tight">
            Location, Hours & Contact
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#a99c8f]">
            Find Johar Atta Angeethi Restaurant on Google Maps. We warmly welcome families, groups, and travelers.
          </p>
        </div>

        {/* 2-Column Split: Map & Location details on left, Schedule & Contact on right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {/* Left Column: Interactive Map & Location Overview */}
          <div className="flex flex-col justify-between bg-[#140f0c] rounded-2xl border border-[#2b1f16] p-6 sm:p-8 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#e07a38] uppercase tracking-wider block">
                    Verified Google Business Profile
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#faf7f2] mt-1">
                    Johar Atta ANGEETHI RESTAURANT
                  </h3>
                  <span className="font-urdu text-sm text-[#d49c6b] block mt-0.5">
                    انگیٹھی ریسٹورنٹ
                  </span>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#22c55e]/15 border border-[#22c55e]/30 text-[#4ade80] text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#22c55e]" />
                  <span>Open Now</span>
                </div>
              </div>

              {/* Coordinates & Landmarks */}
              <div className="p-4 rounded-xl bg-[#1c1510] border border-[#302219] space-y-2 text-xs sm:text-sm text-[#c4b5a7]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#e07a38] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#faf7f2] block">Coordinates:</strong>
                    <span>33.7578° N, 72.7688° E</span>
                    <span className="text-[#8f7d6f] block text-xs mt-0.5">
                      Accessible via primary highway route, ample parking for family vehicles.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-2 border-t border-[#291e16]">
                  <CheckCircle className="w-4 h-4 text-[#a3e635] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#faf7f2] block">Dine-in Amenities:</strong>
                    <span>Family seating hall · AC dining · Takeaway packaging · Charcoal BBQ grill bar</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Live Google Maps Preview Card with Direct Action Link */}
            <div className="relative rounded-xl overflow-hidden border border-[#3b2b20] bg-[#1a140f] aspect-[16/9] flex items-center justify-center p-6 text-center group">
              {/* Stylized background representing map grid */}
              <div
                className="absolute inset-0 opacity-25 bg-[radial-gradient(#e07a38_1px,transparent_1px)] [background-size:16px_16px]"
                aria-hidden="true"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140f0c] via-[#140f0c]/60 to-transparent" />

              <div className="relative z-10 space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#e07a38] text-white flex items-center justify-center mx-auto shadow-lg shadow-[#e07a38]/30 group-hover:scale-110 transition-transform">
                  <Navigation className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg text-white">
                    Navigate via Google Maps
                  </h4>
                  <p className="text-xs text-[#a99c8f] max-w-xs mx-auto mt-1">
                    Tap below to open exact live GPS directions directly in Google Maps application.
                  </p>
                </div>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#e07a38] hover:bg-[#c96628] text-white text-xs font-bold transition-colors shadow-md"
                >
                  <span>Open Directions (GPS)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Weekly Schedule & Contact Hub */}
          <div className="flex flex-col justify-between bg-[#140f0c] rounded-2xl border border-[#2b1f16] p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#e07a38] uppercase tracking-wider">
                  <Clock className="w-4 h-4" />
                  <span>Official Operating Hours</span>
                </div>
                <span className="text-xs text-[#8f7d6f]">
                  Today: <strong className="text-[#a3e635]">{currentSchedule.hours}</strong>
                </span>
              </div>

              {/* Schedule Table */}
              <div className="divide-y divide-[#241a13] rounded-xl border border-[#291e16] bg-[#19130f] overflow-hidden text-xs sm:text-sm">
                {schedule.map((slot) => (
                  <div
                    key={slot.day}
                    className={`flex items-center justify-between px-4 py-3 transition-colors ${
                      slot.isCurrent ? 'bg-[#e07a38]/10 text-white font-semibold' : 'text-[#c4b5a7]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {slot.isCurrent && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#e07a38]" />
                      )}
                      <span>{slot.day}</span>
                      {slot.isCurrent && (
                        <span className="text-[10px] text-[#e07a38] uppercase tracking-wider font-bold ml-1">
                          (Today)
                        </span>
                      )}
                    </div>
                    <span className="tabular-nums font-mono text-xs text-[#ded1c4]">
                      {slot.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Contact Actions */}
            <div className="pt-6 border-t border-[#291e16] space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:03320981411"
                  className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#22c55e]/15 hover:bg-[#22c55e]/25 border border-[#22c55e]/30 text-[#4ade80] font-bold text-xs tracking-wide transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call: 0332 0981411</span>
                </a>

                <a
                  href="https://wa.me/923320981411?text=Hello%20Johar%20Atta%20Angeethi%20Restaurant,%20I%20would%20like%20to%20inquire%20about%20your%20menu%20and%20table%20availability."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#25d366]/15 hover:bg-[#25d366]/25 border border-[#25d366]/30 text-[#25d366] font-bold text-xs tracking-wide transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp 0332 0981411</span>
                </a>
              </div>

              <button
                onClick={onOpenReservation}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1f1712] hover:bg-[#291f18] border border-[#3d2c20] text-[#faf7f2] font-semibold text-xs tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07a38]"
              >
                <Calendar className="w-4 h-4 text-[#e07a38]" />
                <span>Book Table / Request Family Hall</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
