/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SignatureHighlights } from './components/SignatureHighlights';
import { MenuExplorer } from './components/MenuExplorer';
import { DiningExperience } from './components/DiningExperience';
import { LocationHours } from './components/LocationHours';
import { Footer } from './components/Footer';
import { TrayDrawer, CartItem } from './components/TrayDrawer';
import { ReservationModal } from './components/ReservationModal';
import { MenuItem } from './data/menuData';
import { Phone, MessageSquare, ShoppingBag } from 'lucide-react';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  // Derived state
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartItemIds = new Set(cart.map((c) => c.item.id));
  const cartQuantities = cart.reduce((map, curr) => {
    map[curr.item.id] = curr.quantity;
    return map;
  }, {} as Record<string, number>);

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((c) => c.item.id !== itemId));
    } else {
      setCart((prev) =>
        prev.map((c) => (c.item.id === itemId ? { ...c, quantity: newQty } : c))
      );
    }
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0a08] text-[#f4efe8] flex flex-col font-sans selection:bg-[#e07a38] selection:text-white">
      {/* Navigation */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenReservation={() => setIsReservationOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero
          onExploreMenu={scrollToMenu}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        <SignatureHighlights
          onAddToCart={handleAddToCart}
          cartItemIds={cartItemIds}
        />

        <MenuExplorer
          onAddToCart={handleAddToCart}
          cartQuantities={cartQuantities}
        />

        <DiningExperience
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        <LocationHours
          onOpenReservation={() => setIsReservationOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer onOpenReservation={() => setIsReservationOpen(true)} />

      {/* Floating Action Dock for Mobile/Desktop Quick Contacts */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 pointer-events-none">
        {totalCartCount > 0 && (
          <button
            onClick={() => setIsCartOpen(true)}
            className="pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#e07a38] hover:bg-[#c96628] text-white shadow-xl shadow-[#e07a38]/30 font-bold text-xs tracking-wide transition-all duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="View Order Tray"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Tray ({totalCartCount})</span>
          </button>
        )}

        <div className="pointer-events-auto flex items-center gap-2">
          <a
            href="https://wa.me/923320981411?text=Hello%20Johar%20Atta%20Angeethi%20Restaurant,%20I%20would%20like%20to%20place%20an%20order%20or%20inquire."
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-[#25d366] hover:bg-[#20ba5a] text-white flex items-center justify-center shadow-lg shadow-[#25d366]/30 transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp: 0332 0981411"
          >
            <MessageSquare className="w-5 h-5 fill-current" />
          </a>

          <a
            href="tel:03320981411"
            className="w-12 h-12 rounded-full bg-[#e07a38] hover:bg-[#c96628] text-white flex items-center justify-center shadow-lg shadow-[#e07a38]/30 transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Call Johar Atta Angeethi Restaurant"
            title="Call 0332 0981411"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Cart Tray Slide-over */}
      <TrayDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
      />

      {/* Table Reservation & Event Inquiry Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
}
