import React from 'react';
import { Flame, Users, Leaf, ShieldCheck, Clock, Award, Coffee, HeartHandshake } from 'lucide-react';

interface DiningExperienceProps {
  onOpenReservation: () => void;
}

export const DiningExperience: React.FC<DiningExperienceProps> = ({ onOpenReservation }) => {
  return (
    <section id="experience" className="py-20 bg-[#120e0b] border-t border-b border-[#241a14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#e07a38] uppercase tracking-widest mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>The Angeethi Heritage</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#faf7f2] tracking-tight">
            Crafted for Unforgettable Gatherings
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#a99c8f]">
            From open charcoal pits to steam-sealed clay vessels, every dish at Johar Atta Angeethi is rooted in time-tested culinary art.
          </p>
        </div>

        {/* 4 Feature Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Pillar 1: All You Can Eat & Grand Feasts */}
          <div className="p-6 rounded-xl bg-[#19130f] border border-[#2e2017] space-y-3 flex flex-col justify-between hover:border-[#e07a38]/40 transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#e07a38]/10 text-[#e07a38] flex items-center justify-center border border-[#e07a38]/20">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#faf7f2]">
                All You Can Eat Feasts
              </h3>
              <p className="text-xs text-[#a99c8f] leading-relaxed">
                Legendary grand group banquets including our 16-person Platter Deal Offer (Rs 15,500) and whole 10 KG Bakra/Dumba Dum Pukh (Rs 35,000) for celebratory gatherings.
              </p>
            </div>
            <span className="font-urdu text-xs text-[#d49c6b] text-right block pt-2 border-t border-[#261a12]">
              لامحدود شاہی فیملی ڈیلز
            </span>
          </div>

          {/* Pillar 2: Vegan & Diet Friendly */}
          <div className="p-6 rounded-xl bg-[#19130f] border border-[#2e2017] space-y-3 flex flex-col justify-between hover:border-[#a3e635]/40 transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#a3e635]/10 text-[#a3e635] flex items-center justify-center border border-[#a3e635]/20">
                <Leaf className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#faf7f2]">
                Vegan & Veg Options
              </h3>
              <p className="text-xs text-[#a99c8f] leading-relaxed">
                Vegetarian and plant-based diners enjoy full Kabuli plain pulao, hot Afghani & Roghni naans, crisp salads, cold-pressed fruit juices, mint slushes, and green kehwa.
              </p>
            </div>
            <span className="font-urdu text-xs text-[#a3e635] text-right block pt-2 border-t border-[#261a12]">
              سبزی خور اور ویگن حضرات کے لیے
            </span>
          </div>

          {/* Pillar 3: Authentic Charcoal Fire */}
          <div className="p-6 rounded-xl bg-[#19130f] border border-[#2e2017] space-y-3 flex flex-col justify-between hover:border-[#e07a38]/40 transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#e07a38]/10 text-[#e07a38] flex items-center justify-center border border-[#e07a38]/20">
                <Flame className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#faf7f2]">
                Pure Angeethi Embers
              </h3>
              <p className="text-xs text-[#a99c8f] leading-relaxed">
                No gas grills or electric heat. Our skewers and Angara BBQ sear slowly over real natural wood coals for genuine smoky flavor and tender juiciness.
              </p>
            </div>
            <span className="font-urdu text-xs text-[#d49c6b] text-right block pt-2 border-t border-[#261a12]">
              خالص دہکتے ہوئے کوئلوں کی انگیٹھی
            </span>
          </div>

          {/* Pillar 4: Family Seating & Midnight Dining */}
          <div className="p-6 rounded-xl bg-[#19130f] border border-[#2e2017] space-y-3 flex flex-col justify-between hover:border-[#e07a38]/40 transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#e07a38]/10 text-[#e07a38] flex items-center justify-center border border-[#e07a38]/20">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#faf7f2]">
                Late Night Till 11:30 PM
              </h3>
              <p className="text-xs text-[#a99c8f] leading-relaxed">
                Open every day with late night hours, dedicated family halls, takeaway counters, and swift WhatsApp order processing for home delivery.
              </p>
            </div>
            <span className="font-urdu text-xs text-[#d49c6b] text-right block pt-2 border-t border-[#261a12]">
              پُرسکون فیملی ماحول اور دیر تک سروس
            </span>
          </div>
        </div>

        {/* Group Dining Callout */}
        <div className="mt-14 rounded-2xl bg-gradient-to-br from-[#1a130e] via-[#261a12] to-[#140e0a] border border-[#3d2a1d] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <span className="text-xs font-semibold text-[#e07a38] uppercase tracking-widest">
              Planning a Dawat, Birthday or Family Reunion?
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#faf7f2]">
              Reserve Your Family Hall & Pre-Order Platters
            </h3>
            <p className="text-xs sm:text-sm text-[#b5a697]">
              Pre-ordering your platters ensures sizzling, piping hot food the moment you arrive. Call us or send details directly on WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={onOpenReservation}
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-[#e07a38] hover:bg-[#c96628] text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-[#e07a38]/20 text-center"
            >
              Book Table / Family Hall
            </button>
            <a
              href="tel:03320981411"
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-[#19120c] hover:bg-[#211810] border border-[#3b2719] text-[#f4efe8] text-xs font-semibold transition-colors text-center"
            >
              Call 0332 0981411
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
