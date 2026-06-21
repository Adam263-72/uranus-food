import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Orbit, Search, Sparkles, PhoneCall } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartToggle: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onScrollToMenu: () => void;
}

export default function Navbar({
  cartCount,
  onCartToggle,
  searchQuery,
  onSearchChange,
  onScrollToMenu,
}: NavbarProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-40 w-full bg-[#0a0c10]/80 backdrop-blur-md border-b border-neutral-950 px-4 sm:px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Logo block */}
        <div className="flex items-center gap-2 select-none">
          <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-brand-secondary to-brand-primary p-2 shadow-lg shadow-brand-primary/10">
            <Orbit className="w-5 h-5 sm:w-6 sm:h-6 text-black animate-spin" style={{ animationDuration: '30s' }} />
            <div className="absolute inset-0 border border-white/20 rounded-xl pointer-events-none" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-white text-base sm:text-lg uppercase tracking-wider leading-none">
              Uranus<span className="text-brand-primary">.</span>
            </span>
            <span className="text-[9px] font-mono tracking-widest text-[#ff8a00] uppercase font-bold leading-none mt-1 sm:mt-1.5">
              Food Laboratory
            </span>
          </div>
        </div>

        {/* Dynamic Search Box */}
        <div className="hidden md:flex items-center bg-[#07080c] border border-neutral-900 rounded-xl px-3.5 py-1.5 max-w-sm w-full focus-within:border-brand-primary transition-all">
          <Search className="w-4 h-4 text-neutral-500 mr-2 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search celestial burgers, platters, drinks..."
            className="w-full text-xs font-sans text-white bg-transparent outline-none placeholder:text-neutral-600"
          />
        </div>

        {/* Secondary controls navigation */}
        <div className="flex items-center gap-3">
          {/* Quick Call Action button */}
          <a
            href="tel:+96171910833"
            className="hidden sm:flex items-center gap-2 p-2.5 px-3 rounded-xl hover:bg-neutral-900 border border-transparent hover:border-neutral-850 text-neutral-400 hover:text-white text-xs font-mono transition-all"
            title="Uranus Hotline dispatch"
          >
            <PhoneCall className="w-4 h-4 text-brand-primary" />
            <span>Hotline: 71 910 833</span>
          </a>

          {/* Quick Menu anchor */}
          <button
            onClick={onScrollToMenu}
            className="hidden sm:inline-block px-4 py-2 text-xs font-mono text-neutral-400 hover:text-white hover:bg-neutral-950 rounded-xl transition-all"
          >
            Go to Menu
          </button>

          {/* Glowing Shopping Cart Trigger */}
          <motion.button
            onClick={onCartToggle}
            className="flex items-center justify-center gap-2 h-10 sm:h-11 px-4 rounded-xl bg-neutral-950 hover:bg-neutral-900 text-white border border-neutral-900 hover:border-brand-primary/40 relative transition-all duration-350 select-none active:scale-95 shadow cursor-pointer"
            whileHover={{ scale: 1.02 }}
          >
            <ShoppingBag className="w-4.5 h-4.5 text-brand-primary" />
            <span className="text-xs font-mono font-medium hidden sm:inline">Payload</span>
            
            {/* Heartbeat numeric element */}
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key="cart-badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1.5 rounded-full bg-[#ff8a00] text-black text-[10px] font-mono font-bold flex items-center justify-center shadow-md animate-pulse shrink-0"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
