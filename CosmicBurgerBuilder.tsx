import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, HelpCircle, Flame, Layers } from 'lucide-react';

interface IngredientLayer {
  id: string;
  name: string;
  description: string;
  color: string;
  height: string;
  glow: string;
  emoji: string;
  specs: string;
}

const INGREDIENTS: IngredientLayer[] = [
  {
    id: 'top-bun',
    name: 'Cosmic Sesame Crown',
    description: 'Golden stellar brioche encrusted with toasted white sesame, baked in lunar convection.',
    color: 'bg-[#e59e46] border-amber-600',
    height: 'h-14 sm:h-16 rounded-t-full rounded-b-md',
    glow: 'shadow-[0_-8px_30px_rgba(229,158,70,0.35)]',
    emoji: '☀️',
    specs: 'Lunar Convection Brioche'
  },
  {
    id: 'sauce-1',
    name: 'Supernova Secret Glaze',
    description: 'A tangy, creamy vortex of smoked paprika, minced sweet pickles, and celestial syrup.',
    color: 'bg-brand-primary',
    height: 'h-4 rounded-full opacity-90 mx-6',
    glow: 'shadow-[0_0_15px_rgba(255,138,0,0.5)]',
    emoji: '☄️',
    specs: 'Smeared Uranus Dressing'
  },
  {
    id: 'lettuce',
    name: 'Nebula Organic Greens',
    description: 'Crisp, hand-shredded hydroponic romaine leaves providing an earthly organic bite.',
    color: 'bg-emerald-500 border-emerald-600',
    height: 'h-6 sm:h-8 rounded-lg wavy-borders mx-2',
    glow: 'shadow-[0_4px_20px_rgba(16,185,129,0.3)]',
    emoji: '🥬',
    specs: 'Hydroponic Iceberg Crisp'
  },
  {
    id: 'onion',
    name: 'Solar Ring Onions',
    description: 'Sweet, paper-thin white rings caramelized under asteroid flares.',
    color: 'bg-amber-100 border-amber-200 opacity-80',
    height: 'h-3 rounded-full mx-8 border',
    glow: 'shadow-lg',
    emoji: '🧅',
    specs: 'Flash-Caramelized Rings'
  },
  {
    id: 'cheese',
    name: 'Melted Asteroid Cheddar',
    description: 'Double-thick Wisconsin cheddar melted over open flame, dripping down the galaxy.',
    color: 'bg-yellow-400 border-yellow-500',
    height: 'h-5 rounded-md mx-3',
    glow: 'shadow-[0_8px_25px_rgba(250,204,21,0.5)] border-t border-b',
    emoji: '🧀',
    specs: 'Double High-Melt Cheddar'
  },
  {
    id: 'patty',
    name: 'Sizzling Uranus Beef Slab',
    description: '200g of pure Angus beef, seasoned with black stardust. Hand-smashed with extreme gravity.',
    color: 'bg-[#402d24] border-[#291b14]',
    height: 'h-11 sm:h-12 rounded-xl mx-1 border-2',
    glow: 'shadow-[0_10px_35px_rgba(0,0,0,0.8)]',
    emoji: '🥩',
    specs: '200g Charcoal-Grilled Beef'
  },
  {
    id: 'bottom-bun',
    name: 'Astronomical Heel',
    description: 'The critical baseline. Soft-toasted bun foundation that absorbs every gravitational drip.',
    color: 'bg-[#c68331] border-amber-800',
    height: 'h-10 rounded-b-full rounded-t-sm',
    glow: 'shadow-[0_8px_20px_rgba(0,0,0,0.5)]',
    emoji: '🍔',
    specs: 'Sturdy Toasted Foundation'
  }
];

export default function CosmicBurgerBuilder() {
  const [activeLayer, setActiveLayer] = useState<IngredientLayer | null>(INGREDIENTS[0]);
  const [disassembled, setDisassembled] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0e1017] border border-neutral-900 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
      {/* Absolute space glow behind the builder */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-primary opacity-5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-600 opacity-5 blur-[120px] rounded-full pointer-events-none" />

      {/* Title block */}
      <div className="lg:col-span-12 flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-neutral-900 gap-4 z-10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-brand-primary/10 text-brand-primary text-xs tracking-widest uppercase font-mono font-bold rounded-full">
              Hero Experience
            </span>
            <span className="flex items-center gap-1 text-[10px] text-neutral-500 font-mono">
              <Sparkles className="w-3 h-3 text-brand-primary" /> Active Gravity Simulation
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-medium text-white tracking-tight">
            Anatomy of the <span className="text-brand-primary">Uranus Double</span>
          </h2>
        </div>

        {/* Assembly Slider Switcher */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-neutral-400">Assemble</span>
          <button
            onClick={() => setDisassembled(!disassembled)}
            className={`w-14 h-8 rounded-full p-1 transition-colors duration-350 outline-none ${
              disassembled ? 'bg-brand-primary' : 'bg-neutral-800'
            }`}
          >
            <motion.div
              layout
              className="w-6 h-6 rounded-full bg-white shadow-md"
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              animate={{ x: disassembled ? 24 : 0 }}
            />
          </button>
          <span className="text-xs font-mono text-neutral-400">Explode Layer View</span>
        </div>
      </div>

      {/* Visual Canvas Panel */}
      <div className="lg:col-span-7 flex flex-col items-center justify-center min-h-[460px] relative p-4 rounded-2xl bg-[#090b10] border border-neutral-950 z-10 select-none">
        {/* Floating dust and nebula */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,138,0,0.03),transparent_70%)] pointer-events-none" />
        
        {/* Stack items container */}
        <div className="w-full max-w-[280px] sm:max-w-[340px] flex flex-col justify-center relative py-12">
          {INGREDIENTS.map((layer, index) => {
            // Animation values based on disassembled state
            const separationFactor = disassembled ? 88 : 2;
            const yOffset = (index - INGREDIENTS.length / 2) * separationFactor;
            const isSelected = activeLayer?.id === layer.id;

            return (
              <motion.div
                key={layer.id}
                onClick={() => setActiveLayer(layer)}
                className="cursor-pointer relative group"
                style={{ zIndex: INGREDIENTS.length - index }}
                animate={{
                  y: yOffset,
                  scale: isSelected ? 1.05 : 1,
                  rotateX: 18,
                  rotateY: -8,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 160,
                  damping: 18,
                  mass: 0.8,
                  delay: index * 0.04
                }}
                whileHover={{ scale: isSelected ? 1.07 : 1.03 }}
              >
                {/* Embedded Ingredient Graphical Element */}
                <div
                  className={`w-full ${layer.height} ${layer.color} ${layer.glow} border transition-all duration-300 relative flex items-center justify-center overflow-hidden`}
                >
                  {/* Highlight bar inside Bun or patty */}
                  <div className="absolute top-0 inset-x-0 h-[30%] bg-white/10 rounded-t-full filter blur-[1px]" />
                  
                  {/* Toasted markings on Bun bottom / Sesame seeds */}
                  {layer.id === 'top-bun' && (
                    <div className="absolute inset-0 flex flex-wrap justify-around items-center p-2 opacity-80 pointer-events-none">
                      <span className="text-[7px] text-white rotate-12">▫️</span>
                      <span className="text-[7px] text-white -rotate-45">▫️</span>
                      <span className="text-[7px] text-white rotate-90">▫️</span>
                      <span className="text-[7px] text-white rotate-45">▫️</span>
                      <span className="text-[7px] text-white -rotate-12">▫️</span>
                      <span className="text-[7px] text-white">▫️</span>
                    </div>
                  )}

                  {/* Grill stripes on beef/patty */}
                  {layer.id === 'patty' && (
                    <div className="absolute inset-0 flex justify-around pointer-events-none opacity-25">
                      <div className="w-1.5 h-full bg-black -skew-x-12" />
                      <div className="w-1.5 h-full bg-black -skew-x-12" />
                      <div className="w-1.5 h-full bg-black -skew-x-12" />
                      <div className="w-1.5 h-full bg-black -skew-x-12" />
                      <div className="w-1.5 h-full bg-black -skew-x-12" />
                    </div>
                  )}

                  {/* Organic texture on lettuce */}
                  {layer.id === 'lettuce' && (
                    <div className="absolute inset-0 flex justify-between items-center opacity-35 px-4 pointer-events-none">
                      <span className="text-emerald-800 text-xs">🌿</span>
                      <span className="text-emerald-800 text-xs">🌿</span>
                    </div>
                  )}

                  {/* Display text tag showing active hover on visual bun */}
                  <span className={`text-[10px] font-mono tracking-widest font-black uppercase pointer-events-none select-none transition-opacity duration-300 ${
                    isSelected ? 'text-white opacity-100' : 'text-white/40 group-hover:text-white/80 opacity-60'
                  }`}>
                    {layer.name}
                  </span>
                </div>

                {/* Left side label lines */}
                {disassembled && (
                  <div className="absolute -left-12 top-1/2 -translate-y-1/2 flex items-center pointer-events-none">
                    <div className="w-8 h-[1px] bg-neutral-800 group-hover:bg-brand-primary transition-colors" />
                    <div className="w-1.5 h-1.5 rounded-full bg-neutral-800 group-hover:bg-brand-primary transition-colors -ml-1" />
                    <span className="text-[9px] font-mono text-neutral-500 group-hover:text-neutral-400 transition-colors ml-2 whitespace-nowrap hidden sm:inline">
                      {layer.emoji} Sec.{index+1}
                    </span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Info Panel block */}
      <div className="lg:col-span-5 h-full flex flex-col justify-center bg-[#090b10] border border-neutral-950 rounded-2xl p-6 z-10">
        <AnimatePresence mode="wait">
          {activeLayer && (
            <motion.div
              key={activeLayer.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.18 }}
              className="flex flex-col h-full justify-between"
            >
              <div>
                {/* Meta specification tags */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="p-1 px-2.5 bg-neutral-900 border border-neutral-850 rounded text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
                    Code Name: {activeLayer.id}
                  </span>
                  <span className="p-1 px-2 bg-brand-primary/10 rounded flex items-center gap-1 text-[10px] font-mono text-brand-primary uppercase font-bold tracking-wide">
                    <Flame className="w-3 h-3" /> Premium Spec
                  </span>
                </div>

                {/* Sub title */}
                <h3 className="text-xl font-display font-medium text-white mb-2 tracking-tight">
                  {activeLayer.emoji} {activeLayer.name}
                </h3>

                <p className="text-sm text-neutral-400 leading-relaxed font-sans mb-5">
                  {activeLayer.description}
                </p>

                {/* Specs metadata details block */}
                <div className="space-y-2 pb-6 border-b border-neutral-900">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-neutral-500">Ingredient Form</span>
                    <span className="text-neutral-300 font-medium">{activeLayer.specs}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-neutral-500">Sourced Locally</span>
                    <span className="text-emerald-500 font-medium font-sans">✓ Certified Fresh</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-neutral-500">Atmospheric Density</span>
                    <span className="text-neutral-300 font-medium">100% Gravity Balanced</span>
                  </div>
                </div>
              </div>

              {/* Selector Hint */}
              <div className="pt-4 flex items-center gap-2 text-xs text-neutral-500 font-mono">
                <HelpCircle className="w-3.5 h-3.5 text-neutral-600" />
                <span>Click visual layers on the left stack to inspect detailed planetary ingredients.</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
