import React from 'react';
import { Plus, Users, Flame, Sparkles, Check } from 'lucide-react';
import { MenuItem } from '../data/menuData';

import pulaoImg from '../assets/images/pulao_platter_showcase_1791566644995.jpg';
import bbqPlatterImg from '../assets/images/bbq_platter_feast_1791566657472.jpg';
import shinwariImg from '../assets/images/shinwari_karahi_wok_1791566670902.jpg';

interface SignatureHighlightsProps {
  onAddToCart: (item: MenuItem) => void;
  cartItemIds: Set<string>;
}

export const SignatureHighlights: React.FC<SignatureHighlightsProps> = ({
  onAddToCart,
  cartItemIds,
}) => {
  const highlights = [
    {
      item: {
        id: 'pulao-1',
        name: 'Angeethi Full Pulao (Beef)',
        nameUrdu: 'فل پلاؤ (بیف) 2 پرسن',
        category: 'pulao',
        categoryUrdu: 'انگیٹھی پلاؤ',
        price: 1000,
        serving: '2 Persons',
        dietary: 'meat' as const,
        description: 'Fragrant aged basmati rice cooked in slow-reduced beef bone stock, succulent beef shank, caramelized carrots, plump black raisins and almonds.',
        descriptionUrdu: 'خوشبودار کابلی پلاؤ، رسیلا بیف اور کٹی ہوئی کشمش و گاجر',
      },
      image: pulaoImg,
      badge: 'Chef Signature',
      servingTag: '2 Persons',
    },
    {
      item: {
        id: 'platter-1',
        name: 'Full BBQ Platter (5 Person)',
        nameUrdu: 'فل پلیٹر 5 پرسن',
        category: 'platters',
        categoryUrdu: 'انگیٹھی پلیٹرز',
        price: 4800,
        serving: '5 Persons',
        dietary: 'meat' as const,
        description: '2 Full Kabuli Pulao, 8 pcs Malai Boti, 8 pcs Chicken Boti, 5 Bateer (Quail), 5 Seekh Kebab, 5 Finger Fish, 1 Beef Champ / Chicken Tikka.',
        descriptionUrdu: '2 فل کابلی پلاؤ، 8 ملائی بوٹی، 8 چکن بوٹی، 5 بٹیر، 5 سیخ کباب، 5 فنگرفش، 1 بیف چانپ',
      },
      image: bbqPlatterImg,
      badge: 'Royal Feast',
      servingTag: '5 Persons',
    },
    {
      item: {
        id: 'sm-1',
        name: 'Mutton Karahi Shinwari (Per KG)',
        nameUrdu: 'مٹن کڑاہی شینواری فی کلو',
        category: 'shinwari_mutton',
        categoryUrdu: 'شینواری مٹن کڑاہی',
        price: 3400,
        serving: 'Per KG',
        dietary: 'meat' as const,
        description: 'Prime mutton cuts tossed at high heat in a cast-iron wok with pure fat, fresh red tomatoes, ginger slivers and rock salt.',
        descriptionUrdu: 'خالص شینواری انداز میں تیار مٹن کڑاہی، تازہ ٹماٹر اور نمک میں',
      },
      image: shinwariImg,
      badge: 'Traditional Wok',
      servingTag: 'Per KG',
    },
  ];

  return (
    <section id="highlights" className="py-20 bg-[#120e0b] border-t border-b border-[#241a14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#e07a38] uppercase tracking-widest mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Crowd Favorites</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#faf7f2] tracking-tight">
              Signature Royal Dishes
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#a99c8f] max-w-xl">
              Hand-selected delicacies prepared fresh on glowing charcoal and roaring woks according to authentic recipes.
            </p>
          </div>

          <div className="text-right hidden md:block">
            <span className="text-xs text-[#a99c8f] block">Need help choosing?</span>
            <span className="font-urdu text-sm text-[#e07a38]">
              ہمارے سب سے مقبول لذیذ پکوان
            </span>
          </div>
        </div>

        {/* 3 Featured Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map(({ item, image, badge, servingTag }) => {
            const isInCart = cartItemIds.has(item.id);

            return (
              <div
                key={item.id}
                className="group flex flex-col bg-[#19130f] rounded-xl border border-[#302218] overflow-hidden hover:border-[#e07a38]/60 transition-all duration-300 hover:shadow-xl hover:shadow-[#e07a38]/5"
              >
                {/* Visual Image container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#241a14]">
                  <img
                    src={image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#19130f] via-transparent to-transparent opacity-80" />

                  {/* Badge & Serving */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0d0a08]/85 backdrop-blur-sm text-xs font-semibold text-[#e07a38] border border-[#3d2b1f]">
                    <Flame className="w-3 h-3 fill-current" />
                    <span>{badge}</span>
                  </div>

                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0d0a08]/85 backdrop-blur-sm text-xs font-medium text-[#f4efe8] border border-[#3d2b1f]">
                    <Users className="w-3 h-3 text-[#a99c8f]" />
                    <span>{servingTag}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif font-bold text-xl text-[#faf7f2] group-hover:text-[#e07a38] transition-colors">
                        {item.name}
                      </h3>
                    </div>
                    <p className="font-urdu text-sm text-[#d49c6b] mt-1 text-right">
                      {item.nameUrdu}
                    </p>
                    <p className="text-xs text-[#a99c8f] leading-relaxed mt-2.5 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Price & Action Row */}
                  <div className="pt-4 border-t border-[#291c13] flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-[#8e8174] uppercase tracking-wider block">Price</span>
                      <span className="font-serif text-2xl font-bold text-[#faf7f2] tabular-nums">
                        Rs {item.price.toLocaleString()}
                      </span>
                    </div>

                    <button
                      onClick={() => onAddToCart(item)}
                      className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07a38] ${
                        isInCart
                          ? 'bg-[#22c55e]/20 border border-[#22c55e]/40 text-[#4ade80] hover:bg-[#22c55e]/30'
                          : 'bg-[#e07a38] text-white hover:bg-[#c96628] shadow-sm shadow-[#e07a38]/20'
                      }`}
                    >
                      {isInCart ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added in Tray</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to Tray</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlight Banner for Chicken Angara BBQ and Deigi Chargha Deal */}
        <div className="mt-12 p-6 sm:p-8 rounded-xl bg-gradient-to-r from-[#1c140e] via-[#241810] to-[#1c140e] border border-[#3b2719] flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <span className="text-xs font-bold text-[#e07a38] uppercase tracking-wider">
              Special House Feature
            </span>
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Deigi Chargha & Chicken Angara BBQ
            </h4>
            <p className="text-xs sm:text-sm text-[#b8aba0] max-w-2xl">
              Looking for spice perfection? Try our Chicken Angara BBQ (Rs 1,800) or the Deigi Chargha Special Deal with plain pulao, 3 margaritas, raita & salad (Rs 2,500).
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#menu"
              className="px-5 py-2.5 rounded-lg bg-[#e07a38] hover:bg-[#c96628] text-white text-xs font-bold transition-colors"
            >
              Order from Menu
            </a>
            <a
              href="tel:03320981411"
              className="px-5 py-2.5 rounded-lg bg-[#140e0a] hover:bg-[#1a130d] border border-[#3d291b] text-[#f4efe8] text-xs font-medium transition-colors"
            >
              Call for Fresh Prep
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
