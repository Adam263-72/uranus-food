import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, Send, CreditCard, ChevronRight, AlertCircle, Plus, Minus } from 'lucide-react';
import { MenuItem } from '../menuData';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface CartDrawerProps {
  cartItems: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (itemId: number, newQty: number) => void;
  onRemoveItem: (itemId: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  cartItems,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [notes, setNotes] = useState('');
  const [orderSent, setOrderSent] = useState(false);

  const subtotal = cartItems.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
  const deliveryFee = subtotal > 0 ? 2.5 : 0;
  const grandTotal = subtotal + deliveryFee;

  // Checkout via WhatsApp flow
  const handleWhatsAppCheckout = () => {
    if (cartItems.length === 0) return;

    // Formatting the WhatsApp message beautifully
    let message = `🌌 *URANUS FOOD — NEW CELESTIAL ORDER* 🌌\n`;
    message += `==================================\n\n`;

    cartItems.forEach((cart, idx) => {
      const lineCost = (cart.item.price * cart.quantity).toFixed(2);
      message += `☄️ *${cart.quantity}x*  _${cart.item.name}_  —  *$${lineCost}*\n`;
      if (cart.item.description) {
        message += `   _${cart.item.description.substring(0, 45)}..._\n`;
      }
      message += `\n`;
    });

    message += `==================================\n`;
    message += `💰 *Subtotal:* $${subtotal.toFixed(2)}\n`;
    message += `🚀 *Estimated Speed Delivery:* $${deliveryFee.toFixed(2)}\n`;
    message += `⭐ *Grand Celestial Total:* *$${grandTotal.toFixed(2)}*\n\n`;

    if (notes.trim()) {
      message += `📝 *Planetary Dispatch Instructions:* "${notes.trim()}"\n\n`;
    }

    message += `🛰️ _Sent from Uranus Web Companion Client._\n`;
    message += `📍 _Please coordinate dispatch coordinates on connect._`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/96171910833?text=${encodedText}`;

    // Standard iframe-safe window redirection URL
    window.open(whatsappUrl, '_blank');
    setOrderSent(true);
  };

  return (
    <>
      {/* Dark Overlay backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
      />

      {/* Cart side panel sliding in */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        className="fixed inset-y-0 right-0 w-full max-w-md bg-[#090b10] border-l border-neutral-900 z-50 shadow-2xl flex flex-col justify-between"
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-neutral-900 flex items-center justify-between bg-[#0e1017]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center border border-brand-primary/20">
              <ShoppingBag className="w-4 h-4 text-brand-primary" />
            </div>
            <div>
              <h3 className="font-display font-medium text-white text-base">Your Space Base Order</h3>
              <p className="text-[10px] font-mono text-neutral-400">
                {cartItems.length} line record{cartItems.length !== 1 ? 's' : ''} active
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-850 flex items-center justify-center transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Item List drawer (middle flex-1) */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <AnimatePresence mode="popLayout">
            {cartItems.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3"
              >
                <div className="w-12 h-12 rounded-full border border-dashed border-neutral-800 flex items-center justify-center text-neutral-600">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display text-white text-sm font-medium">Space payload is empty</h4>
                  <p className="text-xs text-neutral-400 mt-1 max-w-[200px] mx-auto leading-relaxed">
                    Check out our celestial categories and smash items to add fuel!
                  </p>
                </div>
              </motion.div>
            ) : (
              cartItems.map((cart) => {
                const imageUrl = cart.item.image && cart.item.image !== 'default-item.jpg' && cart.item.image !== 'default.jpg'
                  ? `https://menu.trendiaagency.com/images/${cart.item.image}`
                  : 'https://menu.trendiaagency.com/images/default-item.jpg';

                return (
                  <motion.div
                    key={cart.item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex bg-neutral-950 p-3.5 border border-neutral-900 rounded-xl justify-between gap-3 relative group"
                  >
                    {/* Item Thumbnail */}
                    <div className="w-16 h-16 rounded-lg bg-neutral-900 overflow-hidden shrink-0 border border-neutral-850">
                      <img
                        src={imageUrl}
                        alt={cart.item.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const ent = e.currentTarget;
                          if (ent.src !== 'https://menu.trendiaagency.com/images/default-item.jpg') {
                            ent.src = 'https://menu.trendiaagency.com/images/default-item.jpg';
                          }
                        }}
                      />
                    </div>

                    {/* Meta info details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h5 className="font-display font-medium text-white text-xs leading-snug group-hover:text-brand-primary transition-colors">
                          {cart.item.name}
                        </h5>
                        <p className="text-[10px] font-mono font-medium text-brand-primary mt-0.5">
                          ${cart.item.price.toFixed(2)} ea
                        </p>
                      </div>

                      {/* Micro Stepper Actions */}
                      <div className="flex items-center gap-2 mt-2 w-max bg-[#07080c] border border-neutral-900 rounded p-1">
                        <button
                          onClick={() => onUpdateQuantity(cart.item.id, cart.quantity - 1)}
                          className="w-5 h-5 rounded hover:bg-neutral-900 flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-[11px] font-mono font-semibold text-white">
                          {cart.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(cart.item.id, cart.quantity + 1)}
                          className="w-5 h-5 rounded hover:bg-neutral-900 flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Cost line & delete btn */}
                    <div className="flex flex-col items-end justify-between text-right shrink-0">
                      <span className="font-mono text-xs font-semibold text-white">
                        ${(cart.item.price * cart.quantity).toFixed(2)}
                      </span>

                      <button
                        onClick={() => onRemoveItem(cart.item.id)}
                        className="p-1.5 rounded-md hover:bg-red-500/10 text-neutral-500 hover:text-red-500 transition-all shrink-0 active:scale-95"
                        title="Remove dispatch line"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>

        {/* Draw Checkout panel (bottom checkout actions) */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-neutral-900 bg-[#0e1017] space-y-4">
            {/* Delivery Instructions notes */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-mono tracking-widest text-neutral-500 flex items-center gap-1">
                Planetary Dispatch Instructions (e.g. Extra Sauce, No Onions)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Type preparation or shipment requests..."
                rows={2}
                className="w-full text-xs bg-[#07080c] border border-neutral-900 rounded-xl p-3 outline-none focus:border-brand-primary placeholder:text-neutral-600 text-neutral-300 resize-none transition-all font-sans"
              />
            </div>

            {/* Price breakdown board */}
            <div className="space-y-2 py-3 border-t border-b border-neutral-900/60 font-mono text-xs">
              <div className="flex justify-between text-neutral-500">
                <span>Payload subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>Astronomical Speed Delivery</span>
                <span>+${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white text-sm font-semibold pt-1">
                <span className="font-display">Total payload cost</span>
                <span className="text-brand-primary">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Trigger buttons */}
            <div className="flex flex-col gap-2">
              <button
                onClick={handleWhatsAppCheckout}
                className="w-full h-12 rounded-xl bg-brand-primary hover:bg-brand-secondary text-black text-xs font-mono font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
              >
                <Send className="w-4 h-4 text-black" />
                <span>Transmit Order via WhatsApp</span>
              </button>

              <button
                onClick={onClearCart}
                className="w-full h-10 rounded-xl bg-transparent hover:bg-neutral-900 text-neutral-500 hover:text-neutral-300 text-xs font-mono uppercase tracking-wide transition-colors"
              >
                Clear Dispatch Queue
              </button>
            </div>

            {/* Informational warning */}
            <div className="flex items-center gap-2 p-2.5 bg-neutral-950 border border-neutral-900 rounded-xl">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
              <p className="text-[10px] text-neutral-400 font-sans leading-tight">
                Order dispatch will direct you to coordinate delivery via our direct Uranus WhatsApp terminal.
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </>
  );
}
