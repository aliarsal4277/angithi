import React from 'react';
import { Flame, MapPin, Phone, ArrowRight, UtensilsCrossed, Clock, CheckCircle2 } from 'lucide-react';
import heroImage from '../assets/images/hero_angeethi_bbq_1791566630791.jpg';

interface HeroProps {
  onExploreMenu: () => void;
  onOpenReservation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onOpenReservation }) => {
  const googleMapsUrl =
    'https://www.google.com/maps/@33.7578259,72.7688223,15z?entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D';

  return (
    <section className="relative overflow-hidden bg-[#0a0806]">
      {/* Hero Image & Measured Contrast Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Traditional charcoal angeethi grill with sizzling seekh skewers and glowing red embers"
          className="w-full h-full object-cover object-center filter brightness-60 contrast-110"
          referrerPolicy="no-referrer"
        />
        {/* Deep warm gradient overlay to guarantee text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a08] via-[#0d0a08]/80 to-[#0d0a08]/40" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#0d0a08]/50 to-[#0d0a08]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 lg:pt-28 lg:pb-24">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium text-[#f0e2d3] mb-6">
          <span className="flex items-center gap-1.5 text-[#e07a38] font-semibold tracking-wide uppercase">
            <Flame className="w-4 h-4 fill-current animate-pulse text-[#e07a38]" />
            Live Coal Embers
          </span>
          <span className="text-[#6d5b4e]" aria-hidden="true">·</span>
          <span>All You Can Eat Feasts</span>
          <span className="text-[#6d5b4e]" aria-hidden="true">·</span>
          <span className="text-[#a3e635]">Vegan & Vegetarian Options</span>
          <span className="text-[#6d5b4e]" aria-hidden="true">·</span>
          <span className="text-[#d49c6b] font-urdu text-sm">خوش ذائقہ روایتی انگیٹھی</span>
        </div>

        {/* Main Display Headline */}
        <div className="max-w-3xl space-y-4">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#faf7f2] leading-[1.12] text-balance">
            Real Charcoal Fire. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f59e0b] via-[#e07a38] to-[#ea580c]">
              Fragrant Kabuli Pulao,
            </span> <br />
            Shinwari & Royal Feasts.
          </h1>

          <p className="text-base sm:text-lg text-[#d4c8bd] leading-relaxed max-w-2xl">
            Welcome to <strong className="text-white font-semibold">Johar Atta Angeethi Restaurant</strong>. 
            Savor authentic slow-simmered beef pulao, rich Shinwari & Butt karahis prepared in pure ghee, 
            and legendary charcoal-grilled BBQ platters made for grand family gatherings.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
          <button
            onClick={onExploreMenu}
            className="flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#e07a38] hover:bg-[#c96628] text-white font-bold text-sm tracking-wide transition-all duration-200 shadow-lg shadow-[#e07a38]/30 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07a38]"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>Explore 100+ Menu Items</span>
            <ArrowRight className="w-4 h-4 ml-0.5" />
          </button>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3.5 rounded-lg bg-[#1a1410]/80 hover:bg-[#251c16] border border-[#3d2d22] text-[#f4efe8] font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07a38]"
          >
            <MapPin className="w-4 h-4 text-[#e07a38]" />
            <span>Get Directions</span>
          </a>

          <a
            href="tel:03320981411"
            className="flex items-center gap-2 px-5 py-3.5 rounded-lg bg-[#1a1410]/80 hover:bg-[#251c16] border border-[#3d2d22] text-[#f4efe8] font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07a38]"
          >
            <Phone className="w-4 h-4 text-[#22c55e]" />
            <span>Call 0332 0981411</span>
          </a>
        </div>

        {/* 4-Item Quality & Metric Strip */}
        <div className="mt-14 pt-8 border-t border-[#2d221a] grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="space-y-1">
            <div className="text-xl sm:text-2xl font-bold font-serif text-[#f3ece4]">
              Rs 1,000 <span className="text-xs text-[#a99c8f] font-normal font-sans">/ 2 persons</span>
            </div>
            <div className="text-xs uppercase tracking-wider text-[#e07a38] font-semibold">
              Signature Beef Pulao
            </div>
            <p className="text-xs text-[#9d8f82]">
              Caramelized carrots, raisins & tender beef stock
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-xl sm:text-2xl font-bold font-serif text-[#f3ece4]">
              Up to 16 Person
            </div>
            <div className="text-xs uppercase tracking-wider text-[#e07a38] font-semibold">
              Grand Platter Deals
            </div>
            <p className="text-xs text-[#9d8f82]">
              Full kabuli pulao, chargha, boti, fish & quail
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-xl sm:text-2xl font-bold font-serif text-[#f3ece4]">
              Vegan & Diet Friendly
            </div>
            <div className="text-xs uppercase tracking-wider text-[#a3e635] font-semibold">
              Diverse Dining Options
            </div>
            <p className="text-xs text-[#9d8f82]">
              Plain Kabuli rice, tandoori rotis, salads & juices
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-xl sm:text-2xl font-bold font-serif text-[#f3ece4] flex items-center gap-1.5">
              <span>Open Daily</span>
              <span className="w-2 h-2 rounded-full bg-[#22c55e]" />
            </div>
            <div className="text-xs uppercase tracking-wider text-[#e07a38] font-semibold">
              Till 11:30 PM Nightly
            </div>
            <p className="text-xs text-[#9d8f82]">
              Midnight service & family banquet seating
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
