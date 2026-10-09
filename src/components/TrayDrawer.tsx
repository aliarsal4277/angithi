import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, Phone, MessageSquare, ShoppingBag, ArrowRight } from 'lucide-react';
import { MenuItem } from '../data/menuData';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface TrayDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (itemId: string, newQty: number) => void;
  onClearCart: () => void;
}

export const TrayDrawer: React.FC<TrayDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onClearCart,
}) => {
  const [orderType, setOrderType] = useState<'dine_in' | 'takeaway' | 'delivery'>('dine_in');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, current) => acc + current.item.price * current.quantity, 0);

  const handleSendWhatsApp = () => {
    if (cart.length === 0) return;

    let orderTypeText = 'Dine-In (Table)';
    if (orderType === 'takeaway') orderTypeText = 'Takeaway (Pick-up)';
    if (orderType === 'delivery') orderTypeText = 'Home Delivery';

    const itemsSummary = cart
      .map(
        (c) =>
          `• ${c.quantity}x ${c.item.name} (${c.item.nameUrdu}) - Rs ${(c.item.price * c.quantity).toLocaleString()}`
      )
      .join('\n');

    const message = `*NEW ORDER - JOHAR ATTA ANGEETHI RESTAURANT*
----------------------------------------
*Order Type:* ${orderTypeText}
*Customer Name:* ${customerName.trim() || 'Guest'}
*Phone:* ${customerPhone.trim() || 'Not specified'}
${notes.trim() ? `*Special Notes:* ${notes.trim()}\n` : ''}
----------------------------------------
*ITEMS:*
${itemsSummary}
----------------------------------------
*TOTAL AMOUNT:* Rs ${subtotal.toLocaleString()}

Please confirm this order and let me know the preparation time. Thank you!`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/923320981411?text=${encoded}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-[#140f0c] text-[#faf7f2] h-full shadow-2xl border-l border-[#2e2017] flex flex-col justify-between">
        {/* Header */}
        <div className="p-5 border-b border-[#291e16] flex items-center justify-between bg-[#19130f]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#e07a38]/15 border border-[#e07a38]/30 flex items-center justify-center text-[#e07a38]">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">Your Order Tray</h3>
              <p className="text-xs text-[#a99c8f]">
                {cart.length} {cart.length === 1 ? 'item' : 'items'} selected
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[#a99c8f] hover:text-white hover:bg-[#261a12] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07a38]"
            aria-label="Close tray"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {cart.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-12 h-12 text-[#4a3a2e] mx-auto" />
              <h4 className="font-serif font-bold text-lg text-[#f4efe8]">Your Tray is Empty</h4>
              <p className="text-xs text-[#8f7d6f] max-w-xs mx-auto">
                Explore our pulao, BBQ platters, or karahis and tap &quot;Add&quot; to build your feast.
              </p>
            </div>
          ) : (
            <>
              {/* Itemized list */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#8f7d6f]">
                  <span>Items</span>
                  <button
                    onClick={onClearCart}
                    className="text-[#ef4444] hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear all</span>
                  </button>
                </div>

                <div className="divide-y divide-[#261a12] rounded-xl border border-[#2b1f16] bg-[#19130f] overflow-hidden">
                  {cart.map(({ item, quantity }) => (
                    <div key={item.id} className="p-3.5 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h5 className="font-medium text-sm text-[#faf7f2] leading-tight">
                            {item.name}
                          </h5>
                          <span className="font-urdu text-xs text-[#d49c6b] block mt-0.5">
                            {item.nameUrdu}
                          </span>
                        </div>
                        <span className="font-mono text-sm font-bold text-[#faf7f2] tabular-nums whitespace-nowrap">
                          Rs {(item.price * quantity).toLocaleString()}
                        </span>
                      </div>

                      {/* Stepper control */}
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs text-[#8f7d6f]">
                          Rs {item.price.toLocaleString()} each
                        </span>

                        <div className="flex items-center gap-2 border border-[#3b2b20] rounded-lg bg-[#140f0c] p-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.id, quantity - 1)}
                            className="p-1 text-[#a99c8f] hover:text-white hover:bg-[#261a12] rounded transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold w-6 text-center tabular-nums">
                            {quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, quantity + 1)}
                            className="p-1 text-[#a99c8f] hover:text-white hover:bg-[#261a12] rounded transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Details Form */}
              <div className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#c4b5a7] uppercase tracking-wider block">
                    Order Preference
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setOrderType('dine_in')}
                      className={`py-2 px-2 text-xs font-semibold rounded-lg border transition-colors ${
                        orderType === 'dine_in'
                          ? 'bg-[#e07a38] text-white border-[#e07a38]'
                          : 'bg-[#19130f] text-[#a99c8f] border-[#2e2017] hover:text-white'
                      }`}
                    >
                      Dine-In
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderType('takeaway')}
                      className={`py-2 px-2 text-xs font-semibold rounded-lg border transition-colors ${
                        orderType === 'takeaway'
                          ? 'bg-[#e07a38] text-white border-[#e07a38]'
                          : 'bg-[#19130f] text-[#a99c8f] border-[#2e2017] hover:text-white'
                      }`}
                    >
                      Takeaway
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderType('delivery')}
                      className={`py-2 px-2 text-xs font-semibold rounded-lg border transition-colors ${
                        orderType === 'delivery'
                          ? 'bg-[#e07a38] text-white border-[#e07a38]'
                          : 'bg-[#19130f] text-[#a99c8f] border-[#2e2017] hover:text-white'
                      }`}
                    >
                      Delivery
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-[#a99c8f] block mb-1">Your Name</label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Tariq Khan"
                      className="w-full px-3 py-2 rounded-lg bg-[#19130f] border border-[#2e2017] text-xs text-[#faf7f2] placeholder-[#6b5a4d] focus:outline-none focus:border-[#e07a38]"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-[#a99c8f] block mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="03XX-XXXXXXX"
                      className="w-full px-3 py-2 rounded-lg bg-[#19130f] border border-[#2e2017] text-xs text-[#faf7f2] placeholder-[#6b5a4d] focus:outline-none focus:border-[#e07a38]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-[#a99c8f] block mb-1">
                    Special Instructions (Table # or Spice Level)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Table #4 in family hall, mild spice, extra green salad..."
                    className="w-full px-3 py-2 rounded-lg bg-[#19130f] border border-[#2e2017] text-xs text-[#faf7f2] placeholder-[#6b5a4d] focus:outline-none focus:border-[#e07a38] resize-none"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer with Totals & WhatsApp Send Button */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-[#291e16] bg-[#19130f] space-y-4">
            <div className="space-y-1.5 text-xs text-[#a99c8f]">
              <div className="flex justify-between">
                <span>Estimated Subtotal</span>
                <span className="font-mono text-sm font-bold text-[#faf7f2] tabular-nums">
                  Rs {subtotal.toLocaleString()}
                </span>
              </div>
              <p className="text-[11px] text-[#78695d]">
                No hidden charges. Final bill confirmed upon order receipt.
              </p>
            </div>

            <div className="space-y-2">
              <button
                onClick={handleSendWhatsApp}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#25d366] hover:bg-[#20ba5a] text-[#0a1e0f] font-bold text-xs tracking-wide transition-all duration-200 shadow-lg shadow-[#25d366]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366]"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Send Order via WhatsApp (0332 0981411)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href="tel:03320981411"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#140f0c] hover:bg-[#211812] border border-[#3b2b20] text-[#f4efe8] font-medium text-xs transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#22c55e]" />
                <span>Or Call to Order: 0332 0981411</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
