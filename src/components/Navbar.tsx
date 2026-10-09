import React, { useState } from 'react';
import { Phone, ShoppingBag, Menu as MenuIcon, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenReservation,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0d0a08]/90 backdrop-blur-md border-b border-[#292019] text-[#f4efe8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-20">
          {/* Zone 1: Brand Wordmark (Single text element) */}
          <a
            href="#"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07a38]"
          >
            <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#e07a38] to-[#b45309] flex items-center justify-center text-white shadow-md shadow-[#e07a38]/20 group-hover:scale-105 transition-transform duration-200">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2c1.1 2.2 2.5 4.3 3.5 6.5 1.1 2.3 1.5 4.6 1 7-0.6 3.1-2.9 5.5-6 5.5s-5.4-2.4-6-5.5c-0.5-2.4-0.1-4.7 1-7C6.5 6.3 7.9 4.2 9 2c0.8 1.8 1.4 3.7 1.7 5.7 0.8-1.5 1.2-3.1 1.3-4.7z" />
              </svg>
            </span>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-xl sm:text-2xl tracking-tight text-[#f9f5f0] group-hover:text-[#e07a38] transition-colors">
                Johar Atta Angeethi
              </span>
              <span className="font-urdu text-xs text-[#d49c6b] -mt-1 tracking-normal">
                انگیٹھی ریسٹورنٹ
              </span>
            </div>
          </a>

          {/* Zone 2: 4 Nav links (single line, concise) */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#c5bcb1]">
            <a
              href="#highlights"
              className="hover:text-[#f4efe8] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#e07a38]"
            >
              Signatures
            </a>
            <a
              href="#menu"
              className="hover:text-[#f4efe8] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#e07a38]"
            >
              Full Menu
            </a>
            <a
              href="#platters"
              className="hover:text-[#f4efe8] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#e07a38]"
            >
              Family Platters
            </a>
            <a
              href="#experience"
              className="hover:text-[#f4efe8] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#e07a38]"
            >
              All You Can Eat
            </a>
            <a
              href="#location"
              className="hover:text-[#f4efe8] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#e07a38]"
            >
              Location & Hours
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action + Cart trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#1f1813] hover:bg-[#2b221a] border border-[#3b2e23] text-[#f4efe8] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07a38]"
              aria-label={`View your order tray with ${cartCount} items`}
            >
              <ShoppingBag className="w-4 h-4 text-[#e07a38]" />
              <span className="hidden sm:inline">Order Tray</span>
              {cartCount > 0 && (
                <span className="px-1.5 py-0.5 text-xs font-bold bg-[#e07a38] text-white rounded-full min-w-5 text-center">
                  {cartCount}
                </span>
              )}
            </button>

            <a
              href="tel:03320981411"
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#e07a38] hover:bg-[#c96628] rounded-lg transition-colors whitespace-nowrap shadow-sm shadow-[#e07a38]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07a38]"
            >
              <Phone className="w-4 h-4" />
              <span>0332 0981411</span>
            </a>

            {/* Mobile menu hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#c5bcb1] hover:text-white rounded-lg hover:bg-[#1f1813] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07a38]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#292019] bg-[#120e0b] px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-2">
            <a
              href="#highlights"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-base font-medium text-[#f4efe8] hover:bg-[#1f1813] rounded-lg"
            >
              Signatures & BBQ
            </a>
            <a
              href="#menu"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-base font-medium text-[#f4efe8] hover:bg-[#1f1813] rounded-lg"
            >
              Full Menu (100+ Items)
            </a>
            <a
              href="#platters"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-base font-medium text-[#f4efe8] hover:bg-[#1f1813] rounded-lg"
            >
              Family Feast Platters
            </a>
            <a
              href="#experience"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-base font-medium text-[#f4efe8] hover:bg-[#1f1813] rounded-lg"
            >
              All You Can Eat & Vegan
            </a>
            <a
              href="#location"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-base font-medium text-[#f4efe8] hover:bg-[#1f1813] rounded-lg"
            >
              Location, Map & Timings
            </a>
          </nav>

          <div className="pt-2 flex flex-col gap-2 border-t border-[#241a14]">
            <a
              href="tel:03320981411"
              className="flex items-center justify-center gap-2 w-full py-2.5 text-center font-bold text-white bg-[#e07a38] rounded-lg text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Call: 0332 0981411</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-2.5 text-center font-medium text-[#d49c6b] border border-[#3b2e23] hover:bg-[#1f1813] rounded-lg text-sm"
            >
              Reserve Table / Family Hall
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
