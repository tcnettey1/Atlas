import React, { useState } from 'react';
import {
  MapPin,
  Star,
  Clock,
  Phone,
  Navigation,
  UtensilsCrossed,
  Filter,
  Search,
  CheckCircle2,
  Sparkles,
  ShoppingBag,
  MessageSquare,
  Plus,
  Send,
  SlidersHorizontal,
  ChevronRight,
  Flame,
  ShieldCheck,
  Building2,
  Store,
  Layers,
  Compass,
  X
} from 'lucide-react';
import { FoodVendorLocation, University, StudentVerificationState, Product, FoodReview } from '../types';
import { FOOD_VENDOR_LOCATIONS } from '../data/mockData';
import { formatPrice, formatPriceDetails } from '../utils/formatters';

interface FoodVendorMapViewProps {
  currentUniversity: University;
  studentState: StudentVerificationState;
  onAddToCart: (product: Product) => void;
}

export const FoodVendorMapView: React.FC<FoodVendorMapViewProps> = ({
  currentUniversity,
  studentState,
  onAddToCart
}) => {
  const [selectedScale, setSelectedScale] = useState<'all' | 'small' | 'medium' | 'big'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVendor, setSelectedVendor] = useState<FoodVendorLocation>(FOOD_VENDOR_LOCATIONS[0]);
  const [mapStyle, setMapStyle] = useState<'radar' | 'satellite'>('radar');
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  // New review form state
  const [newReviewerName, setNewReviewerName] = useState('Student User');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newDishOrdered, setNewDishOrdered] = useState('');
  const [vendorList, setVendorList] = useState<FoodVendorLocation[]>(FOOD_VENDOR_LOCATIONS);

  // Filter vendors
  const filteredVendors = vendorList.filter((v) => {
    const matchesScale = selectedScale === 'all' || v.scale === selectedScale;
    const matchesQuery =
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      v.popularDishes.some((d) => d.name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesScale && matchesQuery;
  });

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !newDishOrdered.trim()) return;

    const newRev: FoodReview = {
      id: `rev_${Date.now()}`,
      reviewerName: `${newReviewerName} (${currentUniversity.name.split(' ')[0]})`,
      rating: newRating,
      date: 'Just now',
      comment: newComment,
      foodOrdered: newDishOrdered,
      verifiedStudent: studentState.isVerifiedStudent
    };

    const updatedVendors = vendorList.map((v) => {
      if (v.id === selectedVendor.id) {
        return {
          ...v,
          reviewCount: v.reviewCount + 1,
          reviews: [newRev, ...v.reviews]
        };
      }
      return v;
    });

    setVendorList(updatedVendors);
    const updatedSelected = updatedVendors.find((v) => v.id === selectedVendor.id);
    if (updatedSelected) setSelectedVendor(updatedSelected);

    setNewComment('');
    setNewDishOrdered('');
    setIsReviewModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-[#12121A] to-purple-950 p-6 rounded-3xl border border-indigo-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 translate-x-8 -translate-y-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Compass className="w-3 h-3 text-indigo-400" />
                Campus Food Radar
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                Live Food Map
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
              Nearest Food Vendors Map
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mt-1">
              Explore nearest food spots around <strong className="text-white">{currentUniversity.name}</strong> — from small scale street waakye & night market suya to medium scale hall canteens and big scale fine dining restaurants.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-[#141418] p-3 rounded-2xl border border-white/10 text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase">Campus Hub</p>
              <p className="text-xs font-black text-amber-300">{currentUniversity.localHubName || 'Night Market'}</p>
            </div>
            <button
              onClick={() => setIsReviewModalOpen(true)}
              className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-xs px-4 py-3 rounded-2xl flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Write Food Review</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scale & Search Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#141418] p-3 rounded-2xl border border-white/10">
        {/* Scale Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedScale('all')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              selectedScale === 'all'
                ? 'bg-indigo-500 text-white shadow-md'
                : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>All Scale ({vendorList.length})</span>
          </button>

          <button
            onClick={() => setSelectedScale('small')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              selectedScale === 'small'
                ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                : 'bg-amber-500/10 text-amber-300 border border-amber-500/20 hover:bg-amber-500/20'
            }`}
          >
            <Store className="w-3.5 h-3.5" />
            <span>Small Scale (Street & Night Market)</span>
          </button>

          <button
            onClick={() => setSelectedScale('medium')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              selectedScale === 'medium'
                ? 'bg-indigo-500 text-white shadow-md'
                : 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20'
            }`}
          >
            <UtensilsCrossed className="w-3.5 h-3.5" />
            <span>Medium Scale (Campus Canteens)</span>
          </button>

          <button
            onClick={() => setSelectedScale('big')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              selectedScale === 'big'
                ? 'bg-purple-500 text-white shadow-md'
                : 'bg-purple-500/10 text-purple-300 border border-purple-500/20 hover:bg-purple-500/20'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Big Scale (Restaurants & Lounges)</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search Waakye, Suya, Fufu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0F0F12] text-xs text-white pl-9 pr-3 py-2 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Main Grid: Interactive Map Radar + Vendor Detail Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Interactive Visual Map (8 Cols) */}
        <div className="lg:col-span-7 bg-[#141418] rounded-3xl border border-white/10 p-4 space-y-4 shadow-xl relative overflow-hidden">
          {/* Map Controls Header */}
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-indigo-400" />
              <h2 className="text-xs font-bold text-white uppercase tracking-wider">
                {currentUniversity.name} Food Map
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMapStyle('radar')}
                className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg transition-all ${
                  mapStyle === 'radar' ? 'bg-indigo-500 text-white' : 'bg-white/5 text-slate-400'
                }`}
              >
                Campus Radar
              </button>
              <button
                onClick={() => setMapStyle('satellite')}
                className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg transition-all ${
                  mapStyle === 'satellite' ? 'bg-indigo-500 text-white' : 'bg-white/5 text-slate-400'
                }`}
              >
                Satellite Grid
              </button>
            </div>
          </div>

          {/* Interactive Visual Map Screen */}
          <div className={`relative w-full h-[420px] rounded-2xl overflow-hidden border border-white/10 ${
            mapStyle === 'satellite'
              ? 'bg-[#090C15] bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:16px_16px]'
              : 'bg-[#0C0D12] bg-[radial-gradient(#27272A_1px,transparent_1px)] [background-size:20px_20px]'
          }`}>
            {/* Campus Hub Center Marker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10 pointer-events-none">
              <div className="w-8 h-8 rounded-full bg-indigo-500/20 border-2 border-indigo-400 flex items-center justify-center animate-ping absolute" />
              <div className="w-8 h-8 rounded-full bg-indigo-600 text-white border-2 border-white flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.6)] z-10">
                <Compass className="w-4 h-4" />
              </div>
              <span className="bg-[#0F0F12] text-indigo-300 text-[10px] font-black px-2 py-0.5 rounded-full border border-indigo-500/40 mt-1.5 shadow-md">
                {currentUniversity.name.split(' ')[0]} Central Hub
              </span>
            </div>

            {/* Radar Sweep Animation Effect */}
            <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,rgba(99,102,241,0.08)_0deg,transparent_60deg)] animate-[spin_10s_linear_infinite] pointer-events-none" />

            {/* Vendor Pins Scattered across Map */}
            {filteredVendors.map((vendor, idx) => {
              const isSelected = selectedVendor.id === vendor.id;

              // Scatter positions based on index for clean map simulation
              const positions = [
                { top: '22%', left: '32%' }, // Auntie Muni Waakye
                { top: '30%', left: '72%' }, // Bush Canteen
                { top: '65%', left: '25%' }, // Unity Hall Canteen
                { top: '78%', left: '68%' }, // Papaye
                { top: '48%', left: '28%' }, // Aboki Suya
                { top: '82%', left: '38%' }  // Buka
              ];

              const pos = positions[idx % positions.length];

              const scaleColor =
                vendor.scale === 'small'
                  ? 'bg-amber-500 border-amber-300 text-slate-950'
                  : vendor.scale === 'medium'
                  ? 'bg-indigo-500 border-indigo-300 text-white'
                  : 'bg-purple-500 border-purple-300 text-white';

              return (
                <button
                  key={vendor.id}
                  style={{ top: pos.top, left: pos.left }}
                  onClick={() => setSelectedVendor(vendor)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 group z-20 flex flex-col items-center ${
                    isSelected ? 'scale-125 z-30' : 'hover:scale-110'
                  }`}
                >
                  {/* Pin Callout Box */}
                  <div className={`px-2 py-1 rounded-xl text-[10px] font-black shadow-xl border flex items-center gap-1.5 whitespace-nowrap mb-1 transition-all ${
                    isSelected
                      ? 'bg-white text-slate-950 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]'
                      : 'bg-[#0F0F12]/90 text-white border-white/20 group-hover:border-indigo-400'
                  }`}>
                    <span>{vendor.name.split(' ')[0]}</span>
                    <span className="text-[9px] text-amber-400 font-extrabold">★{vendor.rating}</span>
                  </div>

                  {/* Marker Pin Icon */}
                  <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shadow-lg transition-transform ${scaleColor} ${
                    isSelected ? 'ring-4 ring-indigo-500/40 animate-bounce' : ''
                  }`}>
                    {vendor.scale === 'small' ? (
                      <Store className="w-3.5 h-3.5" />
                    ) : vendor.scale === 'medium' ? (
                      <UtensilsCrossed className="w-3.5 h-3.5" />
                    ) : (
                      <Building2 className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Vendors Horizontal List Below Map */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
              <span>Nearest Spots ({filteredVendors.length})</span>
              <span className="text-[10px] text-indigo-400">Click marker or card to inspect</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filteredVendors.map((v) => {
                const isSelected = selectedVendor.id === v.id;
                return (
                  <div
                    key={v.id}
                    onClick={() => setSelectedVendor(v)}
                    className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                      isSelected
                        ? 'bg-indigo-500/10 border-indigo-500 text-white shadow-lg'
                        : 'bg-[#0F0F12] border-white/5 hover:border-white/20 text-slate-300'
                    }`}
                  >
                    <img
                      src={v.image}
                      alt={v.name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                          v.scale === 'small'
                            ? 'bg-amber-500/20 text-amber-300'
                            : v.scale === 'medium'
                            ? 'bg-indigo-500/20 text-indigo-300'
                            : 'bg-purple-500/20 text-purple-300'
                        }`}>
                          {v.scale === 'small' ? 'SMALL' : v.scale === 'medium' ? 'MEDIUM' : 'BIG'}
                        </span>
                        <span className="text-[10px] text-amber-400 font-bold flex items-center gap-0.5">
                          <Star className="w-3 h-3 fill-amber-400" />
                          {v.rating}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white truncate mt-0.5">{v.name}</h4>
                      <p className="text-[10px] text-slate-400 truncate">{v.category} • {v.distanceKm}km away</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Selected Vendor Deep-Dive & Food Reviews Drawer (5 Cols) */}
        <div className="lg:col-span-5 bg-[#141418] rounded-3xl border border-white/10 p-5 space-y-5 shadow-2xl">
          {/* Selected Vendor Banner & Header */}
          <div className="relative rounded-2xl overflow-hidden h-40 border border-white/10 group">
            <img
              src={selectedVendor.image}
              alt={selectedVendor.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F12] via-[#0F0F12]/40 to-transparent" />

            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className={`text-[10px] font-black px-2.5 py-1 rounded-xl shadow-md ${
                selectedVendor.scale === 'small'
                  ? 'bg-amber-500 text-slate-950'
                  : selectedVendor.scale === 'medium'
                  ? 'bg-indigo-500 text-white'
                  : 'bg-purple-500 text-white'
              }`}>
                {selectedVendor.scaleLabel}
              </span>
            </div>

            <div className="absolute bottom-3 left-3 right-3">
              <h3 className="text-lg font-black text-white leading-tight">
                {selectedVendor.name}
              </h3>
              <p className="text-xs text-slate-300 flex items-center gap-2 mt-0.5">
                <span>{selectedVendor.category}</span>
                <span>•</span>
                <span className="text-emerald-400 font-bold">{selectedVendor.priceRangeUSD}</span>
              </p>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-[#0F0F12] p-2.5 rounded-xl border border-white/5">
              <span className="text-[10px] text-slate-400 block font-medium">Distance</span>
              <span className="text-xs font-black text-white">{selectedVendor.distanceKm} km</span>
            </div>

            <div className="bg-[#0F0F12] p-2.5 rounded-xl border border-white/5">
              <span className="text-[10px] text-slate-400 block font-medium">Walking Time</span>
              <span className="text-xs font-black text-indigo-300">{selectedVendor.walkingMinutes} mins</span>
            </div>

            <div className="bg-[#0F0F12] p-2.5 rounded-xl border border-white/5">
              <span className="text-[10px] text-slate-400 block font-medium">Delivery</span>
              <span className="text-xs font-black text-emerald-400">{selectedVendor.deliveryTime}</span>
            </div>
          </div>

          {/* Location & Contact Info */}
          <div className="bg-[#0F0F12] p-3.5 rounded-2xl border border-white/5 space-y-2 text-xs">
            <div className="flex items-start gap-2 text-slate-300">
              <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <span>{selectedVendor.address}</span>
            </div>
            <div className="flex items-center justify-between text-slate-400 pt-1 border-t border-white/5">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                {selectedVendor.openingHours}
              </span>
              {selectedVendor.phone && (
                <span className="flex items-center gap-1 text-slate-200 font-bold">
                  <Phone className="w-3.5 h-3.5 text-indigo-400" />
                  {selectedVendor.phone}
                </span>
              )}
            </div>
          </div>

          {/* Popular Food Items / Order Directly */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-400" />
                Popular Menu Items
              </h4>
              <span className="text-[10px] text-emerald-400 font-medium">
                20% Student Discount Applied
              </span>
            </div>

            <div className="space-y-2">
              {selectedVendor.popularDishes.map((dish, i) => {
                const priceInfo = formatPriceDetails(dish.priceUsd, currentUniversity, studentState);

                // Convert dish into product object for cart
                const productToCart: Product = {
                  id: `prod_map_${selectedVendor.id}_${i}`,
                  vendorId: selectedVendor.id,
                  vendorName: selectedVendor.name,
                  title: dish.name,
                  description: `${dish.name} from ${selectedVendor.name}. Freshly prepared campus favorite.`,
                  category: 'food',
                  price: dish.priceUsd,
                  rating: dish.rating,
                  reviewsCount: 45,
                  image: dish.image,
                  tags: [selectedVendor.scaleLabel, 'Campus Radar'],
                  inStock: true,
                  condition: 'new',
                  isStudentDiscount: true
                };

                return (
                  <div
                    key={i}
                    className="bg-[#0F0F12] p-3 rounded-2xl border border-white/5 flex items-center justify-between gap-3 hover:border-indigo-500/30 transition-all"
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-12 h-12 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h5 className="text-xs font-bold text-white truncate">{dish.name}</h5>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs font-black text-emerald-400">
                          {priceInfo.formattedFinal}
                        </span>
                        {!priceInfo.isGracePeriod && (
                          <span className="text-[10px] text-slate-500 line-through">
                            {priceInfo.formattedOriginal}
                          </span>
                        )}
                        <span className="text-[10px] text-slate-400">★ {dish.rating}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onAddToCart(productToCart)}
                      className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-xs px-3 py-2 rounded-xl flex items-center gap-1.5 shrink-0 transition-all shadow-md"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Food Reviews & Student Feedback Section */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-indigo-400" />
                Verified Student Reviews ({selectedVendor.reviews.length})
              </h4>

              <button
                onClick={() => setIsReviewModalOpen(true)}
                className="text-[11px] font-bold text-indigo-300 hover:text-white flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Review</span>
              </button>
            </div>

            {/* Reviews List */}
            <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
              {selectedVendor.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-[#0F0F12] p-3 rounded-2xl border border-white/5 space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{rev.reviewerName}</span>
                      {rev.verifiedStudent && (
                        <span className="bg-emerald-500/20 text-emerald-300 text-[9px] font-extrabold px-1.5 py-0.2 rounded border border-emerald-500/30 flex items-center gap-0.5">
                          <ShieldCheck className="w-2.5 h-2.5" />
                          VERIFIED
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-500">{rev.date}</span>
                  </div>

                  <div className="flex items-center gap-1 text-amber-400 text-[10px]">
                    {[...Array(5)].map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-3 h-3 ${
                          starIdx < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'
                        }`}
                      />
                    ))}
                    <span className="text-slate-300 font-semibold ml-1">
                      Ordered: {rev.foodOrdered}
                    </span>
                  </div>

                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Write Review Modal */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0B]/85 backdrop-blur-md p-4">
          <div className="bg-[#0F0F12] border border-white/10 text-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setIsReviewModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-xl bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Review {selectedVendor.name}</h3>
                <p className="text-xs text-slate-400">Share your honest campus food experience</p>
              </div>
            </div>

            <form onSubmit={handleAddReview} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Your Name & Campus</label>
                <input
                  type="text"
                  value={newReviewerName}
                  onChange={(e) => setNewReviewerName(e.target.value)}
                  className="w-full bg-[#141418] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Food Item Ordered</label>
                <input
                  type="text"
                  placeholder="e.g. Special Waakye with Extra Wele"
                  value={newDishOrdered}
                  onChange={(e) => setNewDishOrdered(e.target.value)}
                  className="w-full bg-[#141418] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Rating Stars</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewRating(star)}
                      className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                        newRating >= star
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                          : 'bg-white/5 border-white/10 text-slate-500'
                      }`}
                    >
                      ★ {star}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Review Comment</label>
                <textarea
                  rows={3}
                  placeholder="How was the food quality, speed, and portion size?"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full bg-[#141418] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500 resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Student Review</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
