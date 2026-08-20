import React from 'react';
import { 
  Globe, 
  Search, 
  ShoppingBag, 
  Sparkles, 
  Building2, 
  UserCheck, 
  ChevronDown,
  Tag,
  Gift,
  PlusCircle,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { University, StudentVerificationState } from '../types';

interface HeaderProps {
  currentUniversity: University;
  onOpenUniversityModal: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAiAssistant: () => void;
  isVendorView: boolean;
  setIsVendorView: (val: boolean) => void;
  onOpenPostModal: () => void;
  studentState?: StudentVerificationState;
  onOpenStudentModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUniversity,
  onOpenUniversityModal,
  searchQuery,
  setSearchQuery,
  cartCount,
  onOpenCart,
  onOpenAiAssistant,
  isVendorView,
  setIsVendorView,
  onOpenPostModal,
  studentState,
  onOpenStudentModal
}) => {
  const isVerified = studentState?.isVerifiedStudent ?? true;

  return (
    <header className="sticky top-0 z-40 bg-[#0F0F12]/95 backdrop-blur-md text-white border-b border-white/10 shadow-2xl">
      {/* Top Banner - Global Vision & Student Discount Status */}
      <div className="bg-gradient-to-r from-indigo-950/80 via-[#0F0F12] to-indigo-900/60 text-xs py-1.5 px-4 text-center font-medium flex items-center justify-between border-b border-white/5">
        <div className="hidden sm:flex items-center gap-2">
          <button 
            onClick={onOpenStudentModal}
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold flex items-center gap-1.5 transition-all cursor-pointer border ${
              isVerified
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/30'
                : 'bg-amber-500/20 text-amber-300 border-amber-500/30 hover:bg-amber-500/30'
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            <span>
              {isVerified 
                ? `VERIFIED STUDENT: 20% DISCOUNT ACTIVE`
                : `GUEST RATE: VERIFY FOR 20% DISCOUNT`}
            </span>
          </button>
          <span className="text-slate-300">Verified students get 20% discount across campus vendors!</span>
        </div>
        <div className="flex items-center justify-center w-full sm:w-auto gap-3 mx-auto sm:mx-0">
          <button 
            onClick={onOpenStudentModal}
            className="sm:hidden flex items-center gap-1 text-[10px] font-bold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20"
          >
            <ShieldCheck className="w-3 h-3 text-indigo-400" />
            <span>Student Rule</span>
          </button>

          <button 
            onClick={onOpenUniversityModal} 
            className="flex items-center gap-1.5 hover:text-white text-slate-300 font-semibold bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10 hover:border-indigo-500/40 transition-all text-xs"
          >
            <span>{currentUniversity.flag}</span>
            <span>{currentUniversity.name}</span>
            <span className="text-indigo-400">({currentUniversity.symbol} {currentUniversity.currency})</span>
            <ChevronDown className="w-3.5 h-3.5 ml-0.5 opacity-70" />
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setIsVendorView(false)}>
            <div className="w-9 h-9 rounded-lg bg-indigo-500 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.4)]">
              <span className="text-white font-black text-lg">A</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-white">
                  PROJECT <span className="text-indigo-400">ATLAS</span>
                </span>
                <span className="text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1.5 py-0.2 rounded-md uppercase tracking-wider">
                  OS
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium tracking-wide">University Multi-Vendor OS</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-xl mx-4">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search products, food, textbooks, rental gear, or ask Atlas AI..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 text-sm text-slate-100 placeholder-slate-400 pl-10 pr-24 py-2 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all shadow-inner"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <button
              onClick={onOpenAiAssistant}
              className="absolute right-1.5 top-1.5 bg-indigo-500 hover:bg-indigo-600 text-white text-xs px-2.5 py-1 rounded-lg font-bold flex items-center gap-1.5 transition-all shadow-[0_0_10px_rgba(99,102,241,0.3)]"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Ask AI</span>
            </button>
          </div>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Post SecondHand / Rental Modal trigger */}
          <button
            onClick={onOpenPostModal}
            className="hidden sm:flex items-center gap-1.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 px-3 py-2 rounded-xl text-xs font-semibold transition-all"
          >
            <PlusCircle className="w-4 h-4 text-indigo-400" />
            <span>Post Listing</span>
          </button>

          {/* AI Copilot Toggle Button */}
          <button
            onClick={onOpenAiAssistant}
            className="flex items-center gap-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 px-3 py-2 rounded-xl text-xs font-bold border border-indigo-500/30 transition-all shadow-[0_0_12px_rgba(99,102,241,0.2)]"
          >
            <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
            <span className="hidden sm:inline">AI Copilot</span>
          </button>

          {/* Mode Switcher: Shopper vs Vendor */}
          <button
            onClick={() => setIsVendorView(!isVendorView)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${
              isVendorView 
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
                : 'bg-white/5 text-slate-300 hover:bg-white/10 border-white/10'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span className="hidden md:inline">{isVendorView ? 'Vendor Hub' : 'Partner Portal'}</span>
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative bg-white/5 hover:bg-white/10 text-slate-100 p-2.5 rounded-xl border border-white/10 transition-all"
            aria-label="View Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5 text-slate-200" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-indigo-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(99,102,241,0.6)] animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search Input */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search products, food, rentals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 text-sm text-slate-100 placeholder-slate-400 pl-9 pr-20 py-2 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <button
            onClick={onOpenAiAssistant}
            className="absolute right-1 top-1 bg-indigo-500 text-white text-xs px-2 py-1 rounded-lg font-medium flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>AI</span>
          </button>
        </div>
      </div>
    </header>
  );
};
