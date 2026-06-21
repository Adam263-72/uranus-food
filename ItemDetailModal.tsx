import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, ShoppingBag, Leaf, Sparkles, AlertCircle, Plus, Minus, Info } from 'lucide-react';
import { MenuItem } from '../menuData';

interface ItemDetailModalProps {
  item: MenuItem;
  onClose: () => void;
  onAddToCart: (quantity: number) => void;
}

export default function ItemDetailModal({ item, onClose, onAddToCart }: ItemDetailModalProps) {
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity((q) => q + 1);
  const decrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  // Build absolute image path
  const imageUrl = item.image && item.image !== 'default-item.jpg' && item.image !== 'default.jpg'
    ? `https://menu.trendiaagency.com/images/${item.image}`
    : 'https://menu.trendiaagency.com/images/default-item.jpg';

  // Specific allergens / facts based on category
  const isBurgers = item.created_at && (item.name.toLowerCase().includes('burger') || item.name.toLowerCase().includes('slab'));

  const handleAddToCart = () => {
    onAddToCart(quantity);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/85 backdrop-blur-xl z-50 flex items-center justify-center p-4 overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 15 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        className="w-full max-w-4xl bg-[#090b10] border border-neutral-850 rounded-3xl overflow-hidden shadow-2xl relative grid grid-cols-1 md:grid-cols-12 md:max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Absolute close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-40 w-10 h-10 rounded-full bg-black/45 hover:bg-black/80 hover:text-brand-primary border border-neutral-800 text-neutral-400 flex items-center justify-center transition-all shadow-md active:scale-90"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Column 1 - Graphical Bento Grid (6 cols) */}
        <div className="md:col-span-6 relative bg-neutral-950 flex flex-col justify-between overflow-hidden aspect-video md:aspect-auto">
          {/* Subtle star overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,138,0,0.06),transparent_80%)] pointer-events-none" />

          {/* Large display image */}
          <img
            src={imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              const ent = e.currentTarget;
              if (ent.src !== 'https://menu.trendiaagency.com/images/default-item.jpg') {
                ent.src = 'https://menu.trendiaagency.com/images/default-item.jpg';
              }
            }}
          />

          {/* Image gradient badge */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 flex items-end justify-between">
            <span className="px-3 py-1 bg-brand-primary/10 border border-brand-primary/25 rounded-md text-[10px] font-mono font-semibold text-brand-primary uppercase tracking-widest uppercase shadow">
              Original Asset
            </span>
            <div className="flex items-center gap-1.5 text-xs text-neutral-300 font-mono">
              <Sparkles className="w-4.5 h-4.5 text-brand-primary animate-pulse" />
              <span>Cosmic Taste</span>
            </div>
          </div>
        </div>

        {/* Column 2 - Core Specs Details Panel (6 cols) */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[60vh] md:max-h-none">
          <div>
            {/* Meta category indicators */}
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2.5 py-0.5 bg-neutral-900 text-neutral-400 font-mono text-[9px] uppercase tracking-widest rounded border border-neutral-800">
                Category Item
              </span>
              {item.is_best && (
                <span className="px-2.5 py-0.5 bg-yellow-400/10 border border-yellow-400/20 text-yellow-500 font-mono text-[9px] uppercase tracking-widest rounded font-semibold">
                  ★ High Demand
                </span>
              )}
            </div>

            {/* Title display */}
            <h3 className="font-display font-medium text-white text-2xl mb-1.5 tracking-tight leading-none">
              {item.name}
            </h3>

            {/* Display large pricing */}
            <div className="text-xl font-mono text-brand-primary font-bold mb-4 flex items-baseline">
              <span className="text-sm font-sans mr-0.5 font-semibold">$</span>
              {item.price.toFixed(2)}
            </div>

            {/* Description lines */}
            <p className="text-sm text-neutral-400 leading-relaxed font-sans mb-6">
              {item.description || 'Prepared using the highest quality locally-sourced celestial proteins, double-toasted butter brioche, and customized space recipes.'}
            </p>

            {/* Quick specifications / allergens */}
            <div className="space-y-3 mb-6 p-4 bg-[#090b10] border border-neutral-900 rounded-2xl">
              <h5 className="text-[10px] uppercase font-mono tracking-widest text-neutral-500">Allergen & Fact sheet</h5>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2 text-neutral-400">
                  <Leaf className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{isBurgers ? 'Beef (100% Angus)' : 'Fresh Ingredients'}</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-400">
                  <Info className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>Certified Halal</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-400">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>Contains Gluten</span>
                </div>
                {item.price > 8.0 && (
                  <div className="flex items-center gap-2 text-neutral-400">
                    <Sparkles className="w-3.5 h-3.5 text-brand-primary shrink-0" />
                    <span>Large Platter Size</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Stepper counter and adding action block */}
          <div className="border-t border-neutral-900 pt-6 mt-4">
            <div className="flex items-center justify-between gap-4">
              {/* Stepper container */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Qty</span>
                <div className="flex items-center bg-[#07080c] border border-neutral-900 rounded-xl p-1.5 w-max">
                  <button
                    onClick={decrement}
                    className="w-8 h-8 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center transition-colors active:scale-90 shadow-sm"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-mono font-semibold text-white select-none">
                    {quantity}
                  </span>
                  <button
                    onClick={increment}
                    className="w-8 h-8 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center transition-colors active:scale-90 shadow-sm"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Master add CTA */}
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2.5 h-14 bg-brand-primary hover:bg-brand-secondary text-black text-sm font-mono font-semibold uppercase tracking-wider rounded-xl transition-all duration-350 active:scale-[0.98] shadow-lg shadow-brand-primary/10 select-none cursor-pointer"
              >
                <ShoppingBag className="w-4.5 h-4.5" />
                <span>Add to Cart — ${(item.price * quantity).toFixed(2)}</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
