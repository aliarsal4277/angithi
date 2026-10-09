import React from 'react';
import { Phone, MapPin, MessageSquare, Utensils, Heart } from 'lucide-react';

interface FooterProps {
  onOpenReservation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenReservation }) => {
  const currentYear = new Date().getFullYear();
  const googleMapsUrl =
    'https://www.google.com/maps/@33.7578259,72.7688223,15z?entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D';

  return (
    <footer className="bg-[#0a0705] text-[#a99c8f] border-t border-[#211710] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand Wordmark & Story */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-[#e07a38] text-white flex items-center justify-center font-bold text-base">
                A
              </span>
              <div>
                <span className="font-serif font-bold text-lg text-white block">
                  Johar Atta Angeethi
                </span>
                <span className="font-urdu text-xs text-[#d49c6b] block -mt-1">
                  انگیٹھی ریسٹورنٹ
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#8f7d6f]">
              Specialists in coal-fired charcoal BBQ, authentic beef Kabuli pulao, Shinwari mutton karahi, and grand banquet platters. All you can eat & vegan options available.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#faf7f2] uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#highlights" className="hover:text-[#e07a38] transition-colors">
                  Signature Highlights
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#e07a38] transition-colors">
                  Complete 100+ Menu
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#e07a38] transition-colors">
                  All You Can Eat Feasts
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#e07a38] transition-colors">
                  Location & Operating Hours
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenReservation}
                  className="hover:text-[#e07a38] transition-colors text-left"
                >
                  Table & Hall Reservation
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Operating Hours Summary */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#faf7f2] uppercase tracking-wider">
              Operating Schedule
            </h4>
            <div className="text-xs space-y-1.5 text-[#8f7d6f]">
              <div className="flex justify-between">
                <span>Monday – Friday:</span>
                <span className="text-[#faf7f2] font-mono">12 AM – 11:30 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday – Sunday:</span>
                <span className="text-[#faf7f2] font-mono">12 AM – 11:00 PM</span>
              </div>
              <p className="text-[11px] text-[#a3e635] pt-1">
                Open 7 days a week · Late night dining
              </p>
            </div>
          </div>

          {/* Col 4: Contact & Directions */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#faf7f2] uppercase tracking-wider">
              Reach Us Directly
            </h4>
            <div className="space-y-2 text-xs">
              <a
                href="tel:03320981411"
                className="flex items-center gap-2 hover:text-[#faf7f2] transition-colors text-[#e07a38] font-bold"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>0332 0981411</span>
              </a>
              <a
                href="https://wa.me/923320981411"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#faf7f2] transition-colors text-[#25d366]"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Customer Support</span>
              </a>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#faf7f2] transition-colors text-[#c4b5a7]"
              >
                <MapPin className="w-3.5 h-3.5 text-[#e07a38]" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1c130d] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#78695d]">
          <p>
            © {currentYear} Johar Atta Angeethi Restaurant. All rights reserved.
          </p>

          <p className="font-urdu text-xs text-[#d49c6b]">
            آپ کی تشریف آوری ہمارے لیے باعث فخر ہے
          </p>
        </div>
      </div>
    </footer>
  );
};
