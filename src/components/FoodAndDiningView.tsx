import React, { useState } from 'react';
import { UtensilsCrossed, Clock, Flame, ShieldCheck, Plus, Sparkles, Filter } from 'lucide-react';
import { FoodItem, University, Product, StudentVerificationState } from '../types';
import { FOOD_ITEMS } from '../data/mockData';
import { formatPrice } from '../utils/formatters';

interface FoodAndDiningViewProps {
  currency: University;
  studentState?: StudentVerificationState;
  onAddToCart: (product: Product) => void;
}

export const FoodAndDiningView: React.FC<FoodAndDiningViewProps> = ({
  currency,
  studentState,
  onAddToCart
}) => {
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const tags = ['all', 'Vegan', 'Gluten-Free', 'Student Deal', 'Dairy-Free', 'Vegetarian', 'Late Night'];

  const filteredItems = FOOD_ITEMS.filter((item) => {
    if (selectedTag === 'all') return true;
    return item.dietaryTags.includes(selectedTag);
  });

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="bg-[#0F0F12] p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold mb-3">
            <UtensilsCrossed className="w-4 h-4 text-emerald-400" />
            <span>Campus Express Food Delivery</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
            15-Minute Dorm Doorstep & Quad Pickup
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Order fresh meals from top campus cafés, student dining halls, and organic food trucks with express dorm delivery.
          </p>
        </div>
      </div>

      {/* Tag Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 mr-2 shrink-0">
          <Filter className="w-3.5 h-3.5" /> Dietary:
        </span>
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border shrink-0 ${
              selectedTag === tag
                ? 'bg-emerald-500 text-white border-emerald-400 font-bold'
                : 'bg-[#141418] text-slate-300 border-white/5 hover:bg-white/5'
            }`}
          >
            {tag === 'all' ? 'All Dietary Tags' : tag}
          </button>
        ))}
      </div>

      {/* Grid of Food Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-[#141418] border border-white/5 hover:border-emerald-500/40 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-2xl group"
          >
            <div>
              <div className="relative aspect-video overflow-hidden bg-[#0A0A0B]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                {item.isPopular && (
                  <span className="absolute top-2.5 left-2.5 bg-amber-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-md flex items-center gap-1">
                    <Flame className="w-3 h-3 text-slate-950 fill-slate-950" />
                    CAMPUS FAVORITE
                  </span>
                )}
                <span className="absolute bottom-2.5 right-2.5 bg-[#0F0F12]/90 backdrop-blur-md text-slate-300 text-[11px] font-medium px-2 py-0.5 rounded-md border border-white/10 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-emerald-400" />
                  {item.prepTime}
                </span>
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span className="text-emerald-400 font-medium">{item.vendorName}</span>
                  <span>⭐ {item.rating}</span>
                </div>

                <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors mb-1">
                  {item.name}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 mb-3">{item.description}</p>

                <div className="flex flex-wrap gap-1 mb-3">
                  {item.dietaryTags.map((d, i) => (
                    <span key={i} className="text-[10px] bg-white/5 text-emerald-300 px-2 py-0.5 rounded-md border border-white/10">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 pt-0 flex items-center justify-between border-t border-white/5 mt-2">
              <div>
                <span className="text-base font-black text-white">
                  {formatPrice(item.price, currency, studentState)}
                </span>
                {item.calories && (
                  <span className="text-[10px] text-slate-500 block">{item.calories} kcal</span>
                )}
              </div>

              <button
                onClick={() => onAddToCart({
                  id: item.id,
                  vendorId: item.vendorId,
                  vendorName: item.vendorName,
                  title: item.name,
                  description: item.description,
                  category: 'food',
                  price: item.price,
                  rating: item.rating,
                  reviewsCount: 88,
                  image: item.image,
                  tags: item.dietaryTags,
                  inStock: true,
                  condition: 'new',
                  isStudentDiscount: true
                })}
                className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1 transition-all shadow-[0_0_10px_rgba(16,185,129,0.3)]"
              >
                <Plus className="w-4 h-4" />
                <span>Order Food</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
