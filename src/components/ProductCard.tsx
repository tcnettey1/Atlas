import React from 'react';
import { Star, ShieldCheck, Tag, ShoppingCart, GitCompare, Clock, MapPin, Sparkles } from 'lucide-react';
import { Product, University, StudentVerificationState } from '../types';
import { formatPriceDetails } from '../utils/formatters';

interface ProductCardProps {
  product: Product;
  currency: University;
  studentState?: StudentVerificationState;
  onAddToCart: (product: Product) => void;
  onComparePrice?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  studentState,
  onAddToCart,
  onComparePrice
}) => {
  const priceDetails = formatPriceDetails(product.price, currency, studentState);

  return (
    <div className="bg-[#141418] rounded-2xl border border-white/5 hover:border-indigo-500/40 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 group">
      {/* Top Image Container */}
      <div className="relative aspect-video sm:aspect-square overflow-hidden bg-[#0A0A0B]">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
        />
        
        {/* Student Discount Badge */}
        {priceDetails.isGracePeriod ? (
          <div className="absolute top-2.5 left-2.5 bg-emerald-500 text-slate-950 text-[10px] font-extrabold px-2 py-1 rounded-lg flex items-center gap-1 shadow-md">
            <Sparkles className="w-3 h-3 text-slate-950" />
            <span>20% STUDENT DISCOUNT</span>
          </div>
        ) : (
          <div className="absolute top-2.5 left-2.5 bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2 py-1 rounded-lg flex items-center gap-1 shadow-md">
            <Tag className="w-3 h-3" />
            <span>STANDARD RATE</span>
          </div>
        )}

        {/* Condition / Rental Tag */}
        <div className="absolute top-2.5 right-2.5 bg-[#0F0F12]/90 text-slate-200 text-[10px] font-semibold px-2 py-1 rounded-lg border border-white/10 backdrop-blur-md">
          {product.condition === 'rental_daily' ? '📅 Rental / Day' : product.condition === 'rental_weekly' ? '📅 Rental / Week' : product.condition.toUpperCase().replace('_', ' ')}
        </div>

        {/* Vendor Name Badge */}
        <div className="absolute bottom-2.5 left-2.5 bg-[#0A0A0B]/80 backdrop-blur-md text-slate-300 text-xs px-2.5 py-1 rounded-md border border-white/10 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-medium text-[11px] truncate max-w-[140px]">{product.vendorName}</span>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating & Reviews */}
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
            <div className="flex items-center gap-1 text-amber-400 font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{product.rating}</span>
              <span className="text-slate-500 font-normal">({product.reviewsCount})</span>
            </div>
            {product.location && (
              <span className="text-[11px] text-slate-400 flex items-center gap-0.5">
                <MapPin className="w-3 h-3 text-indigo-400" />
                {product.location}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-2 mb-1.5">
            {product.title}
          </h3>

          {/* Description */}
          <p className="text-xs text-slate-400 line-clamp-2 mb-3">
            {product.description}
          </p>

          {/* Tag Pills */}
          <div className="flex flex-wrap gap-1 mb-3">
            {product.tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="text-[10px] bg-white/5 text-indigo-300 px-2 py-0.5 rounded-md border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing & Actions */}
        <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-black text-white">
                {priceDetails.formattedFinal}
              </span>
              {!priceDetails.isGracePeriod && (
                <span className="text-xs text-slate-500 line-through" title="Original Base Price">
                  {priceDetails.formattedOriginal}
                </span>
              )}
            </div>
            <span className={`text-[10px] font-medium block ${priceDetails.isGracePeriod ? 'text-emerald-400' : 'text-amber-400'}`}>
              {priceDetails.badgeText}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {onComparePrice && (
              <button
                onClick={() => onComparePrice(product)}
                title="Compare Vendor Prices"
                className="bg-white/5 hover:bg-white/10 text-slate-300 p-2 rounded-xl border border-white/10 transition-colors"
              >
                <GitCompare className="w-4 h-4 text-indigo-400" />
              </button>
            )}

            <button
              onClick={() => onAddToCart(product)}
              className="bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white font-semibold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(99,102,241,0.25)]"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{product.category === 'rentals' ? 'Rent' : 'Add'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
