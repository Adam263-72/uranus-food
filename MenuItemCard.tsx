import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ShoppingBag, Eye, Star } from 'lucide-react';
import { MenuItem } from '../menuData';

interface MenuItemCardProps {
  key?: React.Key;
  item: MenuItem;
  onViewDetails: () => void;
  onAddToCart: () => void;
}

export default function MenuItemCard({ item, onViewDetails, onAddToCart }: MenuItemCardProps) {
  // Build absolute URL for the image
  const imageUrl = item.image && item.image !== 'default-item.jpg' && item.image !== 'default.jpg'
    ? `https://menu.trendiaagency.com/images/${item.image}`
    : 'https://menu.trendiaagency.com/images/default-item.jpg';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 220, damping: 25 }}
      className="group relative bg-[#0e1017] border border-neutral-900 rounded-2xl overflow-hidden hover:border-brand-primary/45 transition-colors duration-400 shadow-xl flex flex-col h-full"
    >
      {/* Visual glowing border overlay on hover */}
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-brand-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Top Banner Badges */}
      <div className="absolute top-3 left-3 z-20 flex flex-col gap-1">
        {item.is_new && (
          <span className="px-2.5 py-0.5 text-[9px] bg-brand-primary text-black font-semibold font-mono tracking-widest uppercase rounded">
            New
          </span>
        )}
        {item.is_best && (
          <span className="px-2.5 py-0.5 text-[9px] bg-yellow-400 text-black font-semibold font-mono tracking-widest uppercase rounded flex items-center gap-1">
            <Star className="w-2.5 h-2.5 fill-black" /> Best
          </span>
        )}
      </div>

      {/* Item Image Container */}
      <div className="relative aspect-video overflow-hidden bg-neutral-900 z-10 cursor-pointer" onClick={onViewDetails}>
        {/* Soft dark vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-15 group-hover:from-black/75 transition-all" />
        
        <motion.img
          src={imageUrl}
          alt={item.name}
          className="w-full h-full object-cover select-none"
          onError={(e) => {
            const ent = e.currentTarget;
            if (ent.src !== 'https://menu.trendiaagency.com/images/default-item.jpg') {
              ent.src = 'https://menu.trendiaagency.com/images/default-item.jpg';
            }
          }}
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />

        {/* Immersive quick-action overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 z-20">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails();
            }}
            className="w-10 h-10 rounded-full bg-white text-black hover:bg-brand-primary hover:text-black transition-all flex items-center justify-center shadow-lg hover:scale-110 active:scale-95"
            title="Inspect Space details"
          >
            <Eye className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Item Content Block */}
      <div className="p-5 flex-1 flex flex-col justify-between z-10">
        <div>
          {/* Core Name & Category Tag */}
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h4
              onClick={onViewDetails}
              className="font-display font-medium text-white text-base sm:text-lg group-hover:text-brand-primary transition-colors cursor-pointer leading-tight tracking-tight"
            >
              {item.name}
            </h4>
          </div>

          <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed mb-4">
            {item.description || 'Stellar chef recipe prepared with organic hand-rolled celestial ingredients and unique house-blended sauces.'}
          </p>
        </div>

        {/* Card Footer pricing and fast cart */}
        <div className="flex items-center justify-between border-t border-neutral-950 pt-3.5 mt-auto">
          {/* Pricing indicator */}
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest leading-none mb-1">Price</span>
            <span className="font-mono text-base md:text-lg font-semibold text-white tracking-tight flex items-baseline">
              <span className="text-brand-primary font-sans text-xs font-semibold mr-0.5">$</span>
              {item.price.toFixed(2)}
            </span>
          </div>

          {/* Quick add action btn */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart();
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-medium rounded-lg bg-neutral-900 text-neutral-300 border border-neutral-800 hover:bg-brand-primary hover:text-black hover:border-brand-primary transition-all duration-350 active:scale-95 shadow-md"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Fast Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
