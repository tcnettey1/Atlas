import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, Truck, Gift, MapPin, CheckCircle2, ShieldCheck, ArrowRight, Tag, Clock, Sparkles } from 'lucide-react';
import { CartItem, University, Order, StudentVerificationState } from '../types';
import { formatPrice } from '../utils/formatters';

interface CartAndCheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  currency: University;
  studentState?: StudentVerificationState;
}

export const CartAndCheckoutDrawer: React.FC<CartAndCheckoutDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  currency,
  studentState
}) => {
  const [deliveryMethod, setDeliveryMethod] = useState<'doorstep' | 'express_courier' | 'dorm_locker' | 'campus_pickup'>('doorstep');
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [isGift, setIsGift] = useState(false);
  const [giftRecipient, setGiftRecipient] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [dormAddress, setDormAddress] = useState('Dorm Building B, Room 304');
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = discountApplied ? subtotal * 0.15 : 0;
  const deliveryFee = deliveryMethod === 'express_courier' ? 3.99 : deliveryMethod === 'doorstep' ? 1.99 : 0;
  const total = Math.max(0, subtotal - discountAmount + deliveryFee);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'ATLASUNI' || promoCode.trim().toUpperCase() === 'STUDENT10') {
      setDiscountApplied(true);
    } else {
      alert('Invalid code! Try "ATLASUNI" for 15% off.');
    }
  };

  const handleCheckout = () => {
    const newOrder: Order = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cartItems],
      totalAmount: total,
      currencySymbol: currency.symbol,
      currencyCode: currency.currency,
      universityName: currency.name,
      deliveryAddress: dormAddress,
      deliveryMethod: deliveryMethod.replace('_', ' ').toUpperCase(),
      status: 'placed',
      estimatedDelivery: deliveryMethod === 'express_courier' ? '15-20 mins' : '30-45 mins',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      giftNote: isGift ? giftNote : undefined
    };

    setPlacedOrder(newOrder);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0A0A0B]/80 backdrop-blur-sm">
      <div className="bg-[#0F0F12] border-l border-white/10 text-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl relative">
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between bg-[#0F0F12]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-white">Universal Campus Cart</h2>
              <p className="text-xs text-slate-400">{cartItems.length} Item(s) Selected</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-xl bg-white/5 border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Success View */}
        {placedOrder ? (
          <div className="p-6 flex-1 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-black text-white">Order Confirmed!</h3>
            <p className="text-xs text-slate-300 max-w-xs">
              Order <strong className="text-indigo-400 font-mono">{placedOrder.id}</strong> has been routed to campus vendors at <strong>{placedOrder.universityName}</strong>.
            </p>

            <div className="w-full bg-[#141418] p-4 rounded-2xl border border-white/5 text-left space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Delivery Method:</span>
                <span className="text-white font-semibold">{placedOrder.deliveryMethod}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Estimated Arrival:</span>
                <span className="text-emerald-400 font-bold">{placedOrder.estimatedDelivery}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Total Charged:</span>
                <span className="text-white font-black">{placedOrder.currencySymbol}{placedOrder.totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setPlacedOrder(null);
                onClose();
              }}
              className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 rounded-2xl text-xs transition-all shadow-[0_0_12px_rgba(99,102,241,0.3)]"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cartItems.length === 0 ? (
                <div className="py-20 text-center space-y-3 text-slate-400">
                  <ShoppingBag className="w-12 h-12 mx-auto text-slate-600" />
                  <p className="text-sm font-semibold text-slate-300">Your Atlas Cart is Empty</p>
                  <p className="text-xs">Explore products, campus food, textbooks, or equipment rentals to add items.</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 bg-[#141418] border border-white/5 rounded-2xl flex items-center justify-between gap-3"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.title}
                      className="w-14 h-14 rounded-xl object-cover shrink-0 border border-white/10"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-white truncate">{item.product.title}</h4>
                      <p className="text-[10px] text-indigo-400 font-medium truncate">{item.product.vendorName}</p>
                      <div className="text-xs font-black text-white mt-1">
                        {formatPrice(item.product.price * item.quantity, currency, studentState)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center bg-white/5 rounded-lg border border-white/10">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="px-2 py-1 text-slate-300 hover:text-white text-xs font-bold"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold px-1 text-white">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="px-2 py-1 text-slate-300 hover:text-white text-xs font-bold"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-slate-500 hover:text-rose-400 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}

              {/* Delivery Options & Address */}
              {cartItems.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Dorm Delivery Address:</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={dormAddress}
                        onChange={(e) => setDormAddress(e.target.value)}
                        className="w-full bg-[#141418] text-xs text-white p-2.5 pl-8 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500"
                      />
                      <MapPin className="w-3.5 h-3.5 text-indigo-400 absolute left-2.5 top-3" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Delivery Speed & Method:</label>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <button
                        onClick={() => setDeliveryMethod('doorstep')}
                        className={`p-2.5 rounded-xl border text-left transition-all ${
                          deliveryMethod === 'doorstep'
                            ? 'bg-indigo-500/20 border-indigo-500 text-white font-bold'
                            : 'bg-[#0A0A0B] border-white/5 text-slate-400'
                        }`}
                      >
                        <span className="block font-semibold">Standard Dorm</span>
                        <span className="text-[10px] text-slate-400">$1.99 • 30 mins</span>
                      </button>

                      <button
                        onClick={() => setDeliveryMethod('express_courier')}
                        className={`p-2.5 rounded-xl border text-left transition-all ${
                          deliveryMethod === 'express_courier'
                            ? 'bg-indigo-500/20 border-indigo-500 text-white font-bold'
                            : 'bg-[#0A0A0B] border-white/5 text-slate-400'
                        }`}
                      >
                        <span className="block font-semibold">⚡ 15-Min Express</span>
                        <span className="text-[10px] text-amber-300">$3.99 • Student Runner</span>
                      </button>

                      <button
                        onClick={() => setDeliveryMethod('dorm_locker')}
                        className={`p-2.5 rounded-xl border text-left transition-all ${
                          deliveryMethod === 'dorm_locker'
                            ? 'bg-indigo-500/20 border-indigo-500 text-white font-bold'
                            : 'bg-[#0A0A0B] border-white/5 text-slate-400'
                        }`}
                      >
                        <span className="block font-semibold">Campus Locker</span>
                        <span className="text-[10px] text-emerald-400">FREE • Pin Code</span>
                      </button>

                      <button
                        onClick={() => setDeliveryMethod('campus_pickup')}
                        className={`p-2.5 rounded-xl border text-left transition-all ${
                          deliveryMethod === 'campus_pickup'
                            ? 'bg-indigo-500/20 border-indigo-500 text-white font-bold'
                            : 'bg-[#0A0A0B] border-white/5 text-slate-400'
                        }`}
                      >
                        <span className="block font-semibold">Store Counter</span>
                        <span className="text-[10px] text-emerald-400">FREE • Immediate</span>
                      </button>
                    </div>
                  </div>

                  {/* Gift Wrap Toggle */}
                  <div className="bg-[#141418] p-3 rounded-xl border border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                        <Gift className="w-4 h-4 text-amber-400" />
                        <span>Send as a Gift to Classmate</span>
                      </span>
                      <input
                        type="checkbox"
                        checked={isGift}
                        onChange={(e) => setIsGift(e.target.checked)}
                        className="rounded bg-[#0A0A0B] border-white/10 text-indigo-500 focus:ring-0"
                      />
                    </div>
                    {isGift && (
                      <textarea
                        placeholder="Add custom greeting message or birthday note..."
                        value={giftNote}
                        onChange={(e) => setGiftNote(e.target.value)}
                        className="w-full bg-[#0A0A0B] text-xs text-white p-2 rounded-lg border border-white/10 mt-2 h-16 resize-none focus:outline-none focus:border-indigo-500"
                      />
                    )}
                  </div>

                  {/* Promo Code input */}
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Promo Code (Try ATLASUNI)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 bg-[#141418] text-xs text-white p-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="bg-white/5 hover:bg-white/10 text-amber-400 text-xs font-bold px-3 py-2.5 rounded-xl border border-white/10"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Total & Checkout Action */}
            {cartItems.length > 0 && (
              <div className="p-4 border-t border-white/10 bg-[#0F0F12] space-y-3">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal:</span>
                    <span className="text-white">{formatPrice(subtotal, currency, studentState)}</span>
                  </div>
                  {discountApplied && (
                    <div className="flex justify-between text-emerald-400 font-semibold">
                      <span>Student Promo Discount (15%):</span>
                      <span>-{formatPrice(discountAmount, currency, studentState)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-400">
                    <span>Campus Logistics Fee:</span>
                    <span className="text-white">{deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee, currency, studentState)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-white pt-2 border-t border-white/10">
                    <span>Total:</span>
                    <span className="text-white">{formatPrice(total, currency, studentState)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3.5 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                >
                  <ShieldCheck className="w-4 h-4 text-white" />
                  <span>Place Atlas Order</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
