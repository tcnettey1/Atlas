import React, { useState } from 'react';
import { X, Globe, MapPin, Check, GraduationCap, Search, Sparkles, Building2, Users } from 'lucide-react';
import { University } from '../types';
import { UNIVERSITIES } from '../data/mockData';

interface UniversitySelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUniversity: University;
  onSelectUniversity: (uni: University) => void;
}

export const UniversitySelectorModal: React.FC<UniversitySelectorModalProps> = ({
  isOpen,
  onClose,
  currentUniversity,
  onSelectUniversity
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRegion, setActiveRegion] = useState<string>('ghana');

  if (!isOpen) return null;

  const filteredUniversities = UNIVERSITIES.filter((uni) => {
    const matchesSearch =
      !searchQuery ||
      uni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      uni.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      uni.location.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeRegion === 'ghana') return uni.isGhanaTop10 === true;
    if (activeRegion === 'all') return true;
    return uni.region === activeRegion;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0B]/80 backdrop-blur-md p-4">
      <div className="bg-[#0F0F12] border border-white/10 text-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl relative flex flex-col max-h-[88vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-xl bg-white/5 border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white flex items-center gap-2">
              Select Campus Directory
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-mono font-bold">
                100 COUNTRIES + GHANA TOP 10
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Instantly localizes currency, campus vendor networks, dorm locker delivery, and local delicacies.
            </p>
          </div>
        </div>

        {/* Search Input Bar */}
        <div className="relative mb-4">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Search by University, Country (e.g. Ghana, UK, Japan, Nigeria)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#141418] text-sm text-white placeholder-slate-500 pl-10 pr-4 py-3 rounded-2xl border border-white/10 focus:outline-none focus:border-indigo-500/80 transition-all"
          />
        </div>

        {/* Region & Special Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-2 no-scrollbar text-xs font-semibold">
          <button
            onClick={() => setActiveRegion('ghana')}
            className={`px-3.5 py-2 rounded-xl shrink-0 flex items-center gap-1.5 transition-all ${
              activeRegion === 'ghana'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(245,158,11,0.35)]'
                : 'bg-[#141418] text-slate-300 border border-white/5 hover:bg-white/5'
            }`}
          >
            <span>🇬🇭 Ghana Top 10</span>
          </button>
          <button
            onClick={() => setActiveRegion('all')}
            className={`px-3.5 py-2 rounded-xl shrink-0 flex items-center gap-1.5 transition-all ${
              activeRegion === 'all'
                ? 'bg-indigo-500 text-white font-bold shadow-[0_0_12px_rgba(99,102,241,0.35)]'
                : 'bg-[#141418] text-slate-300 border border-white/5 hover:bg-white/5'
            }`}
          >
            <span>🌍 All 100 Countries ({UNIVERSITIES.length})</span>
          </button>
          <button
            onClick={() => setActiveRegion('Africa')}
            className={`px-3.5 py-2 rounded-xl shrink-0 transition-all ${
              activeRegion === 'Africa'
                ? 'bg-indigo-500 text-white font-bold'
                : 'bg-[#141418] text-slate-300 border border-white/5 hover:bg-white/5'
            }`}
          >
            <span>🌍 Africa</span>
          </button>
          <button
            onClick={() => setActiveRegion('Americas')}
            className={`px-3.5 py-2 rounded-xl shrink-0 transition-all ${
              activeRegion === 'Americas'
                ? 'bg-indigo-500 text-white font-bold'
                : 'bg-[#141418] text-slate-300 border border-white/5 hover:bg-white/5'
            }`}
          >
            <span>🌎 Americas</span>
          </button>
          <button
            onClick={() => setActiveRegion('Europe')}
            className={`px-3.5 py-2 rounded-xl shrink-0 transition-all ${
              activeRegion === 'Europe'
                ? 'bg-indigo-500 text-white font-bold'
                : 'bg-[#141418] text-slate-300 border border-white/5 hover:bg-white/5'
            }`}
          >
            <span>🌍 Europe</span>
          </button>
          <button
            onClick={() => setActiveRegion('Asia-Pacific')}
            className={`px-3.5 py-2 rounded-xl shrink-0 transition-all ${
              activeRegion === 'Asia-Pacific'
                ? 'bg-indigo-500 text-white font-bold'
                : 'bg-[#141418] text-slate-300 border border-white/5 hover:bg-white/5'
            }`}
          >
            <span>🌏 Asia-Pacific</span>
          </button>
          <button
            onClick={() => setActiveRegion('Middle East')}
            className={`px-3.5 py-2 rounded-xl shrink-0 transition-all ${
              activeRegion === 'Middle East'
                ? 'bg-indigo-500 text-white font-bold'
                : 'bg-[#141418] text-slate-300 border border-white/5 hover:bg-white/5'
            }`}
          >
            <span>🕌 Middle East</span>
          </button>
        </div>

        {/* University List Grid */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 my-2">
          {filteredUniversities.length === 0 ? (
            <div className="text-center py-12 text-slate-400 space-y-2">
              <Globe className="w-10 h-10 mx-auto text-slate-600 animate-pulse" />
              <p className="text-sm font-semibold">No universities found matching "{searchQuery}"</p>
              <p className="text-xs text-slate-500">Try searching by country or university abbreviation</p>
            </div>
          ) : (
            filteredUniversities.map((uni) => {
              const isSelected = uni.id === currentUniversity.id;
              return (
                <div
                  key={uni.id}
                  onClick={() => {
                    onSelectUniversity(uni);
                    onClose();
                  }}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-indigo-500/20 border-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                      : uni.isGhanaTop10
                      ? 'bg-[#141418] border-amber-500/20 hover:border-amber-500/50 hover:bg-white/5 text-slate-200'
                      : 'bg-[#141418] border-white/5 hover:bg-white/5 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="text-3xl shrink-0">{uni.flag}</span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-sm text-white truncate">{uni.name}</h3>
                        {uni.isGhanaTop10 && (
                          <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full font-extrabold flex items-center gap-1 shrink-0">
                            <Sparkles className="w-3 h-3 text-amber-400" />
                            Ghana Top 10
                          </span>
                        )}
                        <span className="text-xs font-mono font-bold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 shrink-0">
                          {uni.symbol} {uni.currency}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-slate-400 mt-1 flex-wrap">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-indigo-400" />
                          {uni.location}, {uni.country}
                        </span>
                        <span className="flex items-center gap-1 text-slate-500">
                          <Users className="w-3 h-3" />
                          {uni.activeStudents.toLocaleString()} Students
                        </span>
                      </div>

                      {uni.localHubName && (
                        <p className="text-[11px] text-emerald-400 font-medium mt-1 flex items-center gap-1">
                          <Building2 className="w-3 h-3" />
                          <span>Campus Hub: {uni.localHubName}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0">
                    {isSelected ? (
                      <div className="w-7 h-7 rounded-full bg-indigo-500 text-white flex items-center justify-center shadow-[0_0_10px_rgba(99,102,241,0.6)]">
                        <Check className="w-4 h-4" />
                      </div>
                    ) : (
                      <button className="text-xs bg-white/5 hover:bg-indigo-500 hover:text-white text-slate-300 px-3 py-1.5 rounded-xl border border-white/10 transition-colors">
                        Select
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="bg-[#141418] p-3 rounded-2xl border border-white/5 text-xs text-slate-400 flex items-center justify-between gap-2 mt-2">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>Serving 100 countries globally + Ghana's Premier Universities.</span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">100 COUNTRIES ACTIVE</span>
        </div>
      </div>
    </div>
  );
};
