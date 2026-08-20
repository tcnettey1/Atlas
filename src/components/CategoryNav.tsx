import React from 'react';
import { 
  Store, 
  UtensilsCrossed, 
  ShoppingBasket, 
  Repeat, 
  Camera, 
  GitCompare, 
  Gift, 
  LayoutGrid,
  MapPin
} from 'lucide-react';
import { CategoryType } from '../types';

interface CategoryNavProps {
  activeCategory: CategoryType;
  setActiveCategory: (cat: CategoryType) => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  activeCategory,
  setActiveCategory
}) => {
  const categories = [
    { id: 'all' as CategoryType, label: 'All Ecosystem', icon: LayoutGrid, count: 'Hub' },
    { id: 'map' as CategoryType, label: 'Nearest Food Map', icon: MapPin, count: 'Radar' },
    { id: 'ecommerce' as CategoryType, label: 'Campus E-Commerce', icon: Store, count: 'Multi-Vendor' },
    { id: 'food' as CategoryType, label: 'Food & Cafés', icon: UtensilsCrossed, count: '15-min' },
    { id: 'groceries' as CategoryType, label: 'Dorm Groceries', icon: ShoppingBasket, count: 'Fresh' },
    { id: 'secondhand' as CategoryType, label: 'Second-Hand Trade', icon: Repeat, count: 'P2P' },
    { id: 'rentals' as CategoryType, label: 'Gear & Book Rentals', icon: Camera, count: 'Per-Day' },
    { id: 'comparison' as CategoryType, label: 'AI Price Engine', icon: GitCompare, count: 'Compare' },
    { id: 'gifts' as CategoryType, label: 'Gift & Express', icon: Gift, count: 'Custom' }
  ];

  return (
    <div className="bg-[#0F0F12]/90 border-b border-white/10 backdrop-blur-md sticky top-[69px] z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto py-2.5 no-scrollbar">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border shrink-0 ${
                  isActive
                    ? 'bg-indigo-500 text-white border-indigo-400/80 shadow-[0_0_12px_rgba(99,102,241,0.35)]'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 border-white/5 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                    isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-400'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
