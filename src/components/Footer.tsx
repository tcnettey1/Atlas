import React from 'react';
import { Globe, ShieldCheck, Heart, Sparkles, Smartphone, Monitor, Cpu } from 'lucide-react';
import { University } from '../types';

interface FooterProps {
  currentUniversity: University;
  onOpenUniversityModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ currentUniversity, onOpenUniversityModal }) => {
  return (
    <footer className="bg-[#0A0A0B] border-t border-white/5 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        {/* Col 1: Brand & Philosophy */}
        <div className="space-y-3 md:col-span-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 border border-indigo-400/30 flex items-center justify-center shadow-[0_0_10px_rgba(99,102,241,0.3)]">
              <span className="font-black text-white text-sm">
                A
              </span>
            </div>
            <span className="font-extrabold text-white text-lg tracking-tight">PROJECT ATLAS</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-400">
            The world's most comprehensive AI-powered global university multi-vendor commerce operating system. Integrating e-commerce, food delivery, equipment rentals, second-hand trading, and intelligent price comparison.
          </p>
          <div className="flex items-center gap-2 text-xs text-indigo-400 font-semibold pt-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Verified Student Network</span>
          </div>
        </div>

        {/* Col 2: Multi-Platform Availability */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Cross-Platform Apps</h4>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center gap-2 text-slate-300">
              <Smartphone className="w-4 h-4 text-indigo-400" />
              <span>Android App (Google Play)</span>
            </li>
            <li className="flex items-center gap-2 text-slate-300">
              <Smartphone className="w-4 h-4 text-indigo-400" />
              <span>iOS & iPadOS (App Store)</span>
            </li>
            <li className="flex items-center gap-2 text-slate-300">
              <Monitor className="w-4 h-4 text-indigo-400" />
              <span>macOS Desktop & Windows</span>
            </li>
            <li className="flex items-center gap-2 text-slate-300">
              <Cpu className="w-4 h-4 text-indigo-400" />
              <span>Linux & Web Super App</span>
            </li>
          </ul>
        </div>

        {/* Col 3: Global Universities */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Active University Networks</h4>
          <p className="text-xs text-slate-400">Currently serving:</p>
          <button
            onClick={onOpenUniversityModal}
            className="text-xs font-bold text-indigo-300 hover:text-white bg-[#141418] px-3 py-2 rounded-xl border border-white/5 flex items-center gap-2 transition-colors"
          >
            <Globe className="w-4 h-4 text-indigo-400" />
            <span>{currentUniversity.name} ({currentUniversity.country})</span>
          </button>
          <span className="text-[11px] text-slate-500 block">Switching campus updates currency & local vendors automatically.</span>
        </div>

        {/* Col 4: Vision & Guiding Principles */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Core Philosophy</h4>
          <ul className="space-y-1.5 text-xs text-slate-400">
            <li>• Customer & Student First</li>
            <li>• Multi-Vendor Success</li>
            <li>• AI as a Transparent Assistant</li>
            <li>• Global Multi-Currency Architecture</li>
            <li>• Default End-to-End Security</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© 2026 Project Atlas Ecosystem. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for university communities worldwide.
        </p>
      </div>
    </footer>
  );
};
