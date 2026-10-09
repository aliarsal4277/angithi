import React, { useState, useMemo } from 'react';
import { Search, Plus, Check, Utensils, X, Leaf, Sparkles } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, MenuItem } from '../data/menuData';

interface MenuExplorerProps {
  onAddToCart: (item: MenuItem) => void;
  cartQuantities: Record<string, number>;
}

export const MenuExplorer: React.FC<MenuExplorerProps> = ({
  onAddToCart,
  cartQuantities,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dietFilter, setDietFilter] = useState<'all' | 'veg_only'>('all');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // Dietary filter
      if (dietFilter === 'veg_only' && item.dietary === 'meat') {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesUrdu = item.nameUrdu.includes(query);
        const matchesCat = item.categoryUrdu.includes(query) || item.category.toLowerCase().includes(query);
        const matchesDesc = (item.description || '').toLowerCase().includes(query);
        const matchesPrice = item.price.toString().includes(query);

        if (!matchesName && !matchesUrdu && !matchesCat && !matchesDesc && !matchesPrice) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, searchQuery, dietFilter]);

  return (
    <section id="menu" className="py-20 bg-[#0d0a08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#e07a38] uppercase tracking-widest mb-3">
            <Utensils className="w-3.5 h-3.5" />
            <span>Complete Restaurant Menu</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#faf7f2] tracking-tight">
            Johar Atta Angeethi Kitchen
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#a99c8f]">
            Browse our full 100+ menu offerings with transparent prices in Pakistani Rupees (PKR). 
            Select items to assemble your custom dine-in or takeaway tray.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[#140f0c] rounded-2xl border border-[#2b1f16] p-4 sm:p-6 mb-10 space-y-5 shadow-lg">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-[#8f7d6f] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pulao, mutton karahi, bateer, fish, chai, قلفہ..."
                className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-[#1c1510] border border-[#38281d] text-[#faf7f2] placeholder-[#8f7d6f] text-sm focus:outline-none focus:border-[#e07a38] focus:ring-1 focus:ring-[#e07a38] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8f7d6f] hover:text-[#faf7f2] p-0.5"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Diet Filter Switch */}
            <div className="flex items-center gap-1.5 p-1 bg-[#1c1510] border border-[#38281d] rounded-lg shrink-0 w-full sm:w-auto">
              <button
                onClick={() => setDietFilter('all')}
                className={`flex-1 sm:flex-initial px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  dietFilter === 'all'
                    ? 'bg-[#e07a38] text-white shadow-sm'
                    : 'text-[#a99c8f] hover:text-[#faf7f2]'
                }`}
              >
                All Dishes
              </button>
              <button
                onClick={() => setDietFilter('veg_only')}
                className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  dietFilter === 'veg_only'
                    ? 'bg-[#a3e635] text-[#122806] shadow-sm font-bold'
                    : 'text-[#a3e635]/80 hover:text-[#a3e635]'
                }`}
              >
                <Leaf className="w-3.5 h-3.5" />
                <span>Vegan & Veg</span>
              </button>
            </div>
          </div>

          {/* Category Tabs Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none pt-1">
            {MENU_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e07a38] ${
                    isActive
                      ? 'bg-[#e07a38] text-white font-bold shadow-md shadow-[#e07a38]/20'
                      : 'bg-[#1c1510] text-[#a99c8f] hover:text-[#faf7f2] hover:bg-[#241a14] border border-[#2b1f16]'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className="font-urdu text-[11px] opacity-80">{cat.nameUrdu}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Counter of matching items */}
        <div className="flex items-center justify-between text-xs text-[#8f7d6f] mb-6 px-1">
          <span>
            Showing <strong className="text-[#faf7f2]">{filteredItems.length}</strong> items
            {dietFilter === 'veg_only' ? ' (Vegetarian / Vegan friendly)' : ''}
          </span>
          {searchQuery && (
            <span>
              Search for &quot;<strong className="text-[#e07a38]">{searchQuery}</strong>&quot;
            </span>
          )}
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item) => {
              const qty = cartQuantities[item.id] || 0;

              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between p-5 rounded-xl bg-[#140f0c] border transition-all duration-200 hover:border-[#e07a38]/50 ${
                    item.isHighlight ? 'border-[#e07a38]/30 bg-[#16100d]' : 'border-[#261b13]'
                  }`}
                >
                  <div className="space-y-2">
                    {/* Header line with tag & diet */}
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#e07a38] font-semibold uppercase tracking-wider">
                        {item.categoryUrdu}
                      </span>
                      <div className="flex items-center gap-2">
                        {item.serving && (
                          <span className="text-[#9e9083] bg-[#1f1610] px-2 py-0.5 rounded text-[10px]">
                            {item.serving}
                          </span>
                        )}
                        {item.dietary === 'vegan' && (
                          <span className="text-[#a3e635] text-[10px] font-semibold flex items-center gap-0.5">
                            <Leaf className="w-2.5 h-2.5" /> Vegan
                          </span>
                        )}
                        {item.dietary === 'vegetarian' && (
                          <span className="text-[#65a30d] text-[10px] font-semibold flex items-center gap-0.5">
                            <Leaf className="w-2.5 h-2.5" /> Veg
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Titles: English + Urdu */}
                    <div>
                      <h3 className="font-serif font-bold text-base sm:text-lg text-[#faf7f2] leading-snug">
                        {item.name}
                      </h3>
                      <p className="font-urdu text-sm text-[#d49c6b] mt-0.5 text-right">
                        {item.nameUrdu}
                      </p>
                    </div>

                    {/* Description if present */}
                    {item.description && (
                      <p className="text-xs text-[#9d8f82] leading-relaxed line-clamp-2 pt-1">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {/* Price & Add to tray button */}
                  <div className="mt-5 pt-3 border-t border-[#241a13] flex items-center justify-between gap-3">
                    <div>
                      <span className="text-xs text-[#8f7d6f] block -mb-0.5">Price</span>
                      <span className="font-serif text-xl font-bold text-[#faf7f2] tabular-nums">
                        Rs {item.price.toLocaleString()}
                      </span>
                    </div>

                    <button
                      onClick={() => onAddToCart(item)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07a38] ${
                        qty > 0
                          ? 'bg-[#22c55e]/20 text-[#4ade80] border border-[#22c55e]/40 hover:bg-[#22c55e]/30'
                          : 'bg-[#1f1711] hover:bg-[#e07a38] text-[#f4efe8] hover:text-white border border-[#382a1e]'
                      }`}
                      aria-label={`Add ${item.name} to order tray`}
                    >
                      {qty > 0 ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>In Tray ({qty})</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5 text-[#e07a38]" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="py-16 text-center bg-[#140f0c] rounded-2xl border border-[#261b13] p-8 space-y-4">
            <Utensils className="w-10 h-10 text-[#8f7d6f] mx-auto opacity-50" />
            <h3 className="font-serif text-xl font-bold text-[#faf7f2]">
              No dishes found matching your query
            </h3>
            <p className="text-sm text-[#8f7d6f] max-w-md mx-auto">
              We couldn&apos;t find any item matching &quot;{searchQuery}&quot;. Try resetting your filters or browsing all categories.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setDietFilter('all');
              }}
              className="px-4 py-2 rounded-lg bg-[#e07a38] text-white text-xs font-bold hover:bg-[#c96628] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
