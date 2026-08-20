import React, { useState } from 'react';
import { Repeat, Camera, PlusCircle, User, ShieldCheck, Tag, ShoppingCart, Clock } from 'lucide-react';
import { SecondHandListing, University, Product, StudentVerificationState } from '../types';
import { SECONDHAND_LISTINGS } from '../data/mockData';
import { formatPrice } from '../utils/formatters';

interface SecondHandAndRentalsViewProps {
  currency: University;
  studentState?: StudentVerificationState;
  onAddToCart: (product: Product) => void;
  onOpenPostModal: () => void;
}

export const SecondHandAndRentalsView: React.FC<SecondHandAndRentalsViewProps> = ({
  currency,
  studentState,
  onAddToCart,
  onOpenPostModal
}) => {
  const [filterType, setFilterType] = useState<'all' | 'sell' | 'rent'>('all');

  const filtered = SECONDHAND_LISTINGS.filter((item) => {
    if (filterType === 'all') return true;
    return item.listingType === filterType;
  });

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="bg-[#0F0F12] p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-semibold mb-3">
            <Repeat className="w-4 h-4 text-indigo-400" />
            <span>Campus Student Peer-to-Peer</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
            Buy Second-Hand & Rent Gear from Verified Classmates
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Trade used textbooks, monitors, lab equipment, or rent cameras and electric scooters per day directly inside your university network.
          </p>
        </div>

        <button
          onClick={onOpenPostModal}
          className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold px-5 py-3 rounded-2xl text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)] shrink-0"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Post New Listing / Rent Gear</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setFilterType('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
            filterType === 'all'
              ? 'bg-indigo-500 text-white border-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.35)]'
              : 'bg-[#141418] text-slate-300 border-white/5 hover:bg-white/5'
          }`}
        >
          All Postings ({SECONDHAND_LISTINGS.length})
        </button>
        <button
          onClick={() => setFilterType('sell')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
            filterType === 'sell'
              ? 'bg-indigo-500 text-white border-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.35)]'
              : 'bg-[#141418] text-slate-300 border-white/5 hover:bg-white/5'
          }`}
        >
          🛒 Buy Second-Hand
        </button>
        <button
          onClick={() => setFilterType('rent')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
            filterType === 'rent'
              ? 'bg-indigo-500 text-white border-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.35)]'
              : 'bg-[#141418] text-slate-300 border-white/5 hover:bg-white/5'
          }`}
        >
          📅 Daily Gear Rentals
        </button>
      </div>

      {/* Grid of Listings */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-[#141418] border border-white/5 hover:border-indigo-500/40 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-2xl group"
          >
            <div>
              <div className="relative aspect-video overflow-hidden bg-[#0A0A0B]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <span className="absolute top-2.5 left-2.5 bg-indigo-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-md">
                  {item.listingType === 'rent' ? `RENTAL / ${item.rentalPeriod?.toUpperCase()}` : 'FOR SALE'}
                </span>
                <span className="absolute bottom-2.5 right-2.5 bg-[#0F0F12]/90 backdrop-blur-md text-slate-300 text-[11px] px-2 py-0.5 rounded-md border border-white/10 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-indigo-400" />
                  {item.createdAt}
                </span>
              </div>

              <div className="p-4">
                {/* Seller info */}
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/5">
                  <img src={item.sellerAvatar} alt={item.sellerName} className="w-7 h-7 rounded-full object-cover border border-indigo-500/40" />
                  <div>
                    <h4 className="text-xs font-bold text-white flex items-center gap-1">
                      {item.sellerName}
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    </h4>
                    <span className="text-[10px] text-slate-400">Verified Campus ID</span>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 mb-3">{item.description}</p>

                <div className="bg-[#0A0A0B] p-2.5 rounded-xl border border-white/5 text-xs text-slate-300 flex items-center justify-between">
                  <span>Condition: <strong className="text-indigo-300">{item.condition}</strong></span>
                  <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-slate-400">{item.category}</span>
                </div>
              </div>
            </div>

            <div className="p-4 pt-0 flex items-center justify-between border-t border-white/5 mt-2">
              <div>
                <span className="text-lg font-black text-white">
                  {formatPrice(item.price, currency, studentState)}
                </span>
                {item.listingType === 'rent' && (
                  <span className="text-xs text-slate-400 font-normal"> / {item.rentalPeriod}</span>
                )}
              </div>

              <button
                onClick={() => onAddToCart({
                  id: item.id,
                  vendorId: 'p2p_seller',
                  vendorName: item.sellerName,
                  title: item.title,
                  description: item.description,
                  category: item.listingType === 'rent' ? 'rentals' : 'secondhand',
                  price: item.price,
                  rating: 5.0,
                  reviewsCount: 12,
                  image: item.image,
                  tags: [item.condition, item.listingType],
                  inStock: true,
                  condition: item.listingType === 'rent' ? 'rental_daily' : 'like_new',
                  isStudentDiscount: false
                })}
                className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all shadow-[0_0_10px_rgba(99,102,241,0.25)]"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>{item.listingType === 'rent' ? 'Request Rental' : 'Buy Now'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
