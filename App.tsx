import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  menuItems,
  menuCategories,
  MenuItem
} from './menuData';

// Component Imports
import Navbar from './components/Navbar';
import CosmicBurgerBuilder from './components/CosmicBurgerBuilder';
import MenuItemCard from './components/MenuItemCard';
import ItemDetailModal from './components/ItemDetailModal';
import CartDrawer, { CartItem } from './components/CartDrawer';

// Icons Import
import {
  Orbit,
  Sparkles,
  Rocket,
  ShieldCheck,
  Award,
  Flame,
  Check,
  Instagram,
  Facebook,
  MessageSquare,
  Clock,
  Phone,
  Mail,
  MapPin,
  FlameKindling,
  Search,
  SlidersHorizontal
} from 'lucide-react';

export default function App() {
  // Main states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('beef-burgers');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Scroll target ref for menu section
  const menuSectionRef = useRef<HTMLDivElement>(null);

  // Scroll scrollbar smoothly to menu
  const handleScrollToMenu = () => {
    menuSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Cart operations
  const handleAddToCart = (item: MenuItem, qty: number = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.item.id === item.id);
      if (existing) {
        return prevCart.map((ci) =>
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + qty } : ci
        );
      }
      return [...prevCart, { item, quantity: qty }];
    });
  };

  const handleUpdateQuantity = (itemId: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((ci) => (ci.item.id === itemId ? { ...ci, quantity: newQty } : ci))
    );
  };

  const handleRemoveItem = (itemId: number) => {
    setCart((prevCart) => prevCart.filter((ci) => ci.item.id !== itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Combine items to support search across all categories
  const allItemsList = Object.values(menuItems).flat();

  // Determine items to display in grid
  const displayedItems = searchQuery.trim()
    ? allItemsList.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : menuItems[activeCategory] || [];

  const totalCartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0d0e12] text-neutral-200 selection:bg-brand-primary selection:text-black relative">
      
      {/* Background stardust canvas ambient glow */}
      <div className="absolute top-0 inset-x-0 h-[800px] bg-[radial-gradient(ellipse_at_top,rgba(255,138,0,0.06),transparent_60%)] pointer-events-none" />
      <div className="absolute top-[400px] right-10 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[1200px] left-10 w-[500px] h-[500px] bg-[#ff8a00]/3 blur-[140px] rounded-full pointer-events-none" />

      {/* Floating starry dust background decor */}
      <div className="absolute inset-0 bg-neutral-950/0 opacity-25 pointer-events-none" />

      {/* Glassmorphic Navbar */}
      <Navbar
        cartCount={totalCartCount}
        onCartToggle={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={(q) => setSearchQuery(q)}
        onScrollToMenu={handleScrollToMenu}
      />

      {/* HERO HERO SECTION */}
      <section className="relative pt-8 sm:pt-14 pb-16 sm:pb-24 px-4 sm:px-6 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content block (5 columns) */}
          <div className="lg:col-span-5 flex flex-col space-y-6 z-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 p-1.5 px-3 bg-neutral-900 border border-neutral-850 rounded-full w-max mx-auto lg:mx-0">
              <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-brand-primary font-bold">
                <Rocket className="w-3.5 h-3.5 text-brand-primary animate-pulse" /> Rocket-Smashed Burgers
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-[9px] text-neutral-400 font-mono">Orbit Status: Online</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-medium text-white tracking-tight leading-none">
              Burgers Smashed with <span className="text-brand-primary italic">Extreme</span> Gravity
            </h1>

            <p className="text-sm sm:text-base text-neutral-400 max-w-md mx-auto lg:mx-0 leading-relaxed font-sans">
              Welcome to URANUS. We take hand-selected cuts of premium grain-fed Angus beef, season with black stardust, and smash them over real open volcano flares to launch your tastebuds beyond the stratosphere!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={handleScrollToMenu}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-brand-primary hover:bg-brand-secondary text-black font-mono font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-brand-primary/10 select-none cursor-pointer"
              >
                Launch Digital Menu
              </button>
              
              <a
                href="#builder-playground"
                className="w-full sm:w-auto text-center px-7 py-3.5 rounded-xl bg-neutral-950 border border-neutral-850 hover:bg-neutral-900 text-neutral-300 hover:text-white font-mono text-xs uppercase tracking-wide transition-all duration-300"
              >
                Inspect Assembly
              </a>
            </div>

            {/* Quick trust metrics panel */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-900/60 max-w-sm mx-auto lg:mx-0">
              <div>
                <div className="font-mono text-lg font-bold text-white">4.9/5</div>
                <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Star cadet score</div>
              </div>
              <div className="border-l border-neutral-900 pl-4">
                <div className="font-mono text-lg font-bold text-white">200g</div>
                <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Angus slab weight</div>
              </div>
              <div className="border-l border-neutral-900 pl-4">
                <div className="font-mono text-lg font-bold text-white">15 Min</div>
                <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Hypersonic Dispatch</div>
              </div>
            </div>
          </div>

          {/* Hero Right Canvas block (7 columns) */}
          <div className="lg:col-span-7 z-10" id="builder-playground">
            {/* Interactive Burger assembly simulation (Reference 1 style!) */}
            <CosmicBurgerBuilder />
          </div>
        </div>
      </section>

      {/* CORE MENU GRID SECTION */}
      <section
        ref={menuSectionRef}
        className="py-16 sm:py-24 border-t border-neutral-950 bg-[#090b10] px-4 sm:px-6 relative"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Block Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-neutral-900">
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-brand-primary animate-ping" />
                <span className="text-xs font-mono font-bold uppercase text-brand-primary tracking-widest">
                  Orbital Transmissions
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight leading-none">
                Uranus Celestial Menu
              </h2>
              <p className="text-xs text-neutral-500 mt-1 sm:mt-1.5 font-sans">
                Filter by planet class or search for individual stardust components.
              </p>
            </div>

            {/* Mobile Category Search fallback */}
            <div className="md:hidden flex items-center bg-[#07080c] border border-neutral-900 rounded-xl px-3.5 py-2.5 w-full focus-within:border-brand-primary transition-all">
              <Search className="w-4 h-4 text-neutral-500 mr-2 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search menu items..."
                className="w-full text-xs font-sans text-white bg-transparent outline-none placeholder:text-neutral-600"
              />
            </div>
          </div>

          {/* Horizontal category slider filter scroll list */}
          {!searchQuery && (
            <div className="overflow-x-auto pb-4 select-none scrollbar-none flex gap-2.5 -mx-4 px-4 sm:mx-0 sm:px-0">
              {Object.keys(menuCategories).map((catId) => {
                const isActive = activeCategory === catId;
                const catLabel = menuCategories[catId];

                // Map specific planet emojis matching category themes
                const emojiMap: { [key: string]: string } = {
                  'beef-burgers': '🥩',
                  'chicken-burgers': '🍗',
                  'double-burgers': '👑',
                  'sandwiches': '🥪',
                  'platters': '🍽️',
                  'appetizers': '🍟',
                  'kids-meals': '👶',
                  'drink': '🥤'
                };

                return (
                  <button
                    key={catId}
                    onClick={() => setActiveCategory(catId)}
                    className={`flex items-center gap-2.5 px-5 py-3 rounded-xl border text-xs font-mono font-medium tracking-wide transition-all shrink-0 uppercase active:scale-95 cursor-pointer ${
                      isActive
                        ? 'bg-brand-primary border-brand-primary text-black font-semibold shadow-md shadow-brand-primary/10'
                        : 'bg-neutral-950 border-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-800'
                    }`}
                  >
                    <span>{emojiMap[catId] || '☄️'}</span>
                    <span>{catLabel}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Search feedback lines */}
          {searchQuery && (
            <div className="flex items-center justify-between py-2 px-4 bg-neutral-950 border border-neutral-900 rounded-xl text-xs font-mono text-neutral-400">
              <span>
                Search results for: "<span className="text-brand-primary font-bold">{searchQuery}</span>"
              </span>
              <button
                onClick={() => setSearchQuery('')}
                className="text-neutral-500 hover:text-white underline transition-colors"
              >
                Clear Search
              </button>
            </div>
          )}

          {/* Core dynamic layout matrix grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={searchQuery ? 'search-grid' : activeCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {displayedItems.length > 0 ? (
                displayedItems.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    onViewDetails={() => setSelectedItem(item)}
                    onAddToCart={() => handleAddToCart(item, 1)}
                  />
                ))
              ) : (
                <div className="col-span-full py-16 flex flex-col items-center justify-center text-center p-6 bg-[#0e1017] border border-neutral-950 rounded-2xl">
                  <SlidersHorizontal className="w-10 h-10 text-neutral-700 mb-3" />
                  <h4 className="font-display font-medium text-white text-base">Uncharted menu sector</h4>
                  <p className="text-xs text-neutral-400 mt-1 max-w-[260px] leading-relaxed">
                    We couldn't track any celestial meals matching your query. Adjust your coordinates!
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SPACE BENEFITS SLIDER (Bento Showcase grid) */}
      <section className="py-16 sm:py-24 border-t border-neutral-950 px-4 sm:px-6 relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          
          {/* Card 1 */}
          <div className="bg-[#0e1017] border border-neutral-900 rounded-2xl p-6 flex flex-col justify-between hover:border-brand-primary/20 transition-all duration-350">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/10 flex items-center justify-center text-brand-primary">
                <FlameKindling className="w-5 h-5 animate-pulse" />
              </div>
              <h3 className="font-display font-medium text-lg text-white">Smashed by Hand</h3>
              <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                No frozen patties, no automated presses. Every single beef slab is hand-rolled and smashed flat with extreme gravity to maximize the crust.
              </p>
            </div>
            <div className="border-t border-neutral-900 pt-4 mt-6 flex items-center gap-2 text-[10px] font-mono text-neutral-500 tracking-wider uppercase">
              <Check className="w-3.5 h-3.5 text-brand-primary" /> Certified Smash Standard
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#0e1017] border border-neutral-900 rounded-2xl p-6 flex flex-col justify-between hover:border-brand-primary/20 transition-all duration-350">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/10 flex items-center justify-center text-purple-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-display font-medium text-lg text-white">100% Star-Grade Beef</h3>
              <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                Using premium grain-fed Angus cuts. We ensure complete transparency about our meat sourcing, certified halal, healthy, and ultra-fresh.
              </p>
            </div>
            <div className="border-t border-neutral-900 pt-4 mt-6 flex items-center gap-2 text-[10px] font-mono text-neutral-500 tracking-wider uppercase">
              <Check className="w-3.5 h-3.5 text-brand-primary" /> Premium Quality Assured
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-[#0e1017] border border-neutral-900 rounded-2xl p-6 flex flex-col justify-between hover:border-brand-primary/20 transition-all duration-350">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/10 flex items-center justify-center text-yellow-500">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-display font-medium text-lg text-white">Uranus Galactic Saucing</h3>
              <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                The astronomical magic lies in our secret house dressing. Acidic, creamy, slightly smoky, it ties the melted cheese and brioche with pure stardust.
              </p>
            </div>
            <div className="border-t border-neutral-900 pt-4 mt-6 flex items-center gap-2 text-[10px] font-mono text-neutral-500 tracking-wider uppercase">
              <Check className="w-3.5 h-3.5 text-brand-primary" /> House-Blended Formula
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER SECTION BRAND INTEGRATED */}
      <footer className="border-t border-neutral-950 bg-[#06080b] py-16 px-4 sm:px-6 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Col 1 - Logo & tag (5 cols) */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-2">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-[#ff8a00] p-1.5 shadow-md">
                <Orbit className="w-5 h-5 text-black" />
              </div>
              <span className="font-display font-bold text-white text-base uppercase tracking-wider">
                Uranus Food
              </span>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed font-sans max-w-sm">
              We started our spacecraft in Lebanon to craft delicious food using organic, hand-rolled proteins and stellar, top-tier formulas. Explore the cosmic taste and smash standard!
            </p>
            
            {/* Social handles buttons (Reference 2 Links!) */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/uranusfood"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-neutral-950 border border-neutral-900 text-neutral-500 hover:text-brand-primary hover:border-brand-primary/30 flex items-center justify-center transition-all shadow-md hover:scale-105"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61564033313037#"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-neutral-950 border border-neutral-900 text-neutral-500 hover:text-brand-primary hover:border-brand-primary/30 flex items-center justify-center transition-all shadow-md hover:scale-105"
              >
                <Facebook className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://www.tiktok.com/@uranusfood"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-neutral-950 border border-neutral-900 text-neutral-500 hover:text-brand-primary hover:border-brand-primary/30 flex items-center justify-center transition-all shadow-md hover:scale-105"
              >
                <MessageSquare className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Col 2 - Quick links (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white font-mono text-xs uppercase tracking-widest">Orbit Coordinates</h4>
            <ul className="space-y-2 text-xs font-mono text-neutral-400">
              <li className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#ff8a00] shrink-0" />
                <span>Daily: 12 PM - 12 AM</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#ff8a00] shrink-0" />
                <span>+961 71 910 833</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#ff8a00] shrink-0" />
                <span>nimedia728@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#ff8a00] shrink-0" />
                <span>Beirut, Lebanon</span>
              </li>
            </ul>
          </div>

          {/* Col 3 - Legal statement (4 cols) */}
          <div className="md:col-span-4 space-y-4 text-xs">
            <h4 className="text-white font-mono text-xs uppercase tracking-widest text-[#ff8a00]">Astronomical Cooking Notice</h4>
            <p className="text-neutral-500 leading-relaxed font-sans">
              All ingredients loaded into Uranus vessels comply with planetary standard wellness certifications. Consult your spacecraft's manual regarding any potential stardust sensitivities.
            </p>
            <p className="text-[10px] text-neutral-600 font-mono">
              © {new Date().getFullYear()} Uranus Food. Extracted from original digital template content.
            </p>
          </div>

        </div>
      </footer>

      {/* Cart Drawer state */}
      <AnimatePresence>
        {isCartOpen && (
          <CartDrawer
            cartItems={cart}
            onClose={() => setIsCartOpen(false)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />
        )}
      </AnimatePresence>

      {/* Item Detail Modal state */}
      <AnimatePresence>
        {selectedItem && (
          <ItemDetailModal
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
            onAddToCart={(qty) => handleAddToCart(selectedItem, qty)}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
