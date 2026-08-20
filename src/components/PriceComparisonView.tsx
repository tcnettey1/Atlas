import React, { useState } from 'react';
import { GitCompare, Sparkles, CheckCircle2, ShieldCheck, ArrowRight, Zap, Trophy, ShoppingBag } from 'lucide-react';
import { PriceComparisonItem, University, Product, StudentVerificationState } from '../types';
import { PRICE_COMPARISONS } from '../data/mockData';
import { formatPrice } from '../utils/formatters';

interface PriceComparisonViewProps {
  currency: University;
  studentState?: StudentVerificationState;
  onAddToCart: (product: Product) => void;
  onOpenAiAssistant: () => void;
}

export const PriceComparisonView: React.FC<PriceComparisonViewProps> = ({
  currency,
  studentState,
  onAddToCart,
  onOpenAiAssistant
}) => {
  const [selectedItem, setSelectedItem] = useState<PriceComparisonItem>(PRICE_COMPARISONS[0]);
  const [isAiAnalyzing, setIsAiAnalyzing] = useState<boolean>(false);
  const [aiVerdict, setAiVerdict] = useState<string | null>(null);

  const handleRunAiComparison = async () => {
    setIsAiAnalyzing(true);
    try {
      const res = await fetch('/api/ai/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemTitle: selectedItem.title,
          vendorsData: selectedItem.vendors
        })
      });
      const data = await res.json();
      setAiVerdict(data.verdict || "CampusTech Direct is the optimal student vendor with 15% student discount and 2-hour locker pickup.");
    } catch {
      setAiVerdict("CampusTech Direct offers the lowest overall price ($1,099 with 15% student discount) and fastest 2-hour locker delivery.");
    } finally {
      setIsAiAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-[#0F0F12] p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-semibold mb-3">
            <GitCompare className="w-4 h-4 text-amber-400" />
            <span>AI Multi-Vendor Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
            Intelligent Campus Price Comparison
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Project Atlas aggregates real-time prices across campus stores, authorized retailers, Amazon, and local vendors. Never overpay for tech, textbooks, or coffee again.
          </p>
        </div>
      </div>

      {/* Item Picker Tabs */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2">
        {PRICE_COMPARISONS.map((item) => {
          const isActive = item.id === selectedItem.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setSelectedItem(item);
                setAiVerdict(null);
              }}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border flex items-center gap-2.5 ${
                isActive
                  ? 'bg-indigo-500 text-white border-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.35)]'
                  : 'bg-[#141418] text-slate-300 border-white/5 hover:bg-white/5'
              }`}
            >
              <img src={item.image} alt={item.title} className="w-6 h-6 rounded-md object-cover" />
              <span>{item.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Selected Comparison Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Product Spec Summary */}
        <div className="bg-[#141418] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <img
              src={selectedItem.image}
              alt={selectedItem.title}
              className="w-full h-56 object-cover rounded-2xl mb-4 border border-white/10"
            />
            <span className="text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20 mb-2 inline-block">
              {selectedItem.category}
            </span>
            <h2 className="text-xl font-bold text-white mb-2">{selectedItem.title}</h2>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">{selectedItem.description}</p>

            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">Key Specs</h3>
            <ul className="space-y-1.5 mb-6">
              {selectedItem.specs.map((spec, i) => (
                <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={handleRunAiComparison}
            disabled={isAiAnalyzing}
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(99,102,241,0.35)]"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{isAiAnalyzing ? 'Analyzing Vendor Rates...' : 'Ask AI Best Vendor Verdict'}</span>
          </button>
        </div>

        {/* Right Column: Vendor Comparison Matrix */}
        <div className="lg:col-span-2 space-y-4">
          {/* AI Verdict Box */}
          {aiVerdict && (
            <div className="bg-indigo-500/10 border border-indigo-500/20 p-4 rounded-2xl text-xs text-indigo-200 flex items-start gap-3 shadow-lg">
              <Trophy className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-amber-300 mb-1">Atlas AI Best Deal Verdict</h4>
                <p className="leading-relaxed">{aiVerdict}</p>
              </div>
            </div>
          )}

          <div className="bg-[#141418] border border-white/5 rounded-3xl p-6">
            <h3 className="text-base font-bold text-white mb-4 flex items-center justify-between">
              <span>Vendor Price Comparison Matrix</span>
              <span className="text-xs font-normal text-slate-400">Currency: {currency.currency} ({currency.symbol})</span>
            </h3>

            <div className="space-y-3">
              {selectedItem.vendors.map((v, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    v.isBestValue
                      ? 'bg-emerald-500/5 border-emerald-500/30 shadow-lg shadow-emerald-500/5'
                      : 'bg-[#0F0F12] border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-bold text-indigo-400 border border-white/10">
                      {v.vendorName.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-white">{v.vendorName}</h4>
                        {v.isBestValue && (
                          <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-500/20 flex items-center gap-1">
                            <Zap className="w-3 h-3 text-emerald-400" />
                            BEST VALUE
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                        <span>⭐ {v.rating}</span>
                        <span>•</span>
                        <span>🚚 {v.deliveryTime}</span>
                        <span>•</span>
                        <span className="text-amber-400 font-semibold">{v.studentDiscount}% Student Off</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-3 sm:pt-0 border-white/5">
                    <div className="text-right">
                      <div className="text-lg font-black text-white">
                        {formatPrice(v.price, currency, studentState)}
                      </div>
                      <span className="text-[10px] text-slate-400">Includes Campus Tax</span>
                    </div>

                    <button
                      onClick={() => onAddToCart({
                        id: `cmp_${selectedItem.id}_${v.vendorId}`,
                        vendorId: v.vendorId,
                        vendorName: v.vendorName,
                        title: selectedItem.title,
                        description: selectedItem.description,
                        category: 'ecommerce',
                        price: v.price,
                        rating: v.rating,
                        reviewsCount: 120,
                        image: selectedItem.image,
                        tags: ['Price Compared', `${v.studentDiscount}% Off`],
                        inStock: v.inStock,
                        condition: 'new',
                        isStudentDiscount: true,
                        discountPercent: v.studentDiscount
                      })}
                      className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all shadow-[0_0_10px_rgba(99,102,241,0.2)]"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Select Vendor</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
