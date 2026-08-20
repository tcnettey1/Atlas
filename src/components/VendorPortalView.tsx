import React, { useState } from 'react';
import { Building2, TrendingUp, Package, DollarSign, Sparkles, CheckCircle2, Clock, ShieldCheck, Plus } from 'lucide-react';
import { University } from '../types';

interface VendorPortalViewProps {
  currency: University;
}

export const VendorPortalView: React.FC<VendorPortalViewProps> = ({ currency }) => {
  const [vendorTab, setVendorTab] = useState<'analytics' | 'catalog' | 'orders'>('analytics');

  const incomingOrders = [
    { id: 'ORD-892120', item: 'MacBook Air M3', customer: 'Alex S. (Dorm A)', amount: 1099, status: 'Ready for Pickup', time: '5 mins ago' },
    { id: 'ORD-892118', item: 'Organic Quinoa Power Bowl x2', customer: 'Jordan P. (Quad)', amount: 25, status: 'Preparing Kitchen', time: '12 mins ago' },
    { id: 'ORD-892102', item: 'Sony A7 Camera Rental (2 Days)', customer: 'Maria C. (Tech Lab)', amount: 50, status: 'Locker Assigned', time: '30 mins ago' }
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-[#0F0F12] p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-semibold mb-3">
            <Building2 className="w-4 h-4 text-indigo-400" />
            <span>Campus Vendor Operating System</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
            CampusTech Direct Partner Portal
          </h1>
          <p className="text-sm text-slate-400">
            Manage student inventory, fulfill express dorm deliveries, and optimize prices using Atlas AI.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Verified Campus Merchant</span>
          </span>
        </div>
      </div>

      {/* Analytics KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#141418] border border-white/5 p-5 rounded-2xl">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Total Campus Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {currency.symbol}42,850.00
          </div>
          <span className="text-[10px] text-emerald-400 font-bold mt-1 block">↑ 18.4% from last semester</span>
        </div>

        <div className="bg-[#141418] border border-white/5 p-5 rounded-2xl">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Student Orders Fulfilled</span>
            <Package className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-white">1,248</div>
          <span className="text-[10px] text-indigo-300 font-bold mt-1 block">Average Fulfillment: 12 minutes</span>
        </div>

        <div className="bg-[#141418] border border-white/5 p-5 rounded-2xl">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>AI Price Optimization Score</span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-400">98 / 100</div>
          <span className="text-[10px] text-slate-400 mt-1 block">Maximum conversion rate achieved</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-white/10 pb-3">
        <button
          onClick={() => setVendorTab('analytics')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            vendorTab === 'analytics'
              ? 'bg-indigo-500 text-white shadow-[0_0_12px_rgba(99,102,241,0.35)]'
              : 'bg-[#141418] text-slate-300 border border-white/5 hover:bg-white/5'
          }`}
        >
          Orders Queue ({incomingOrders.length})
        </button>
        <button
          onClick={() => setVendorTab('catalog')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            vendorTab === 'catalog'
              ? 'bg-indigo-500 text-white shadow-[0_0_12px_rgba(99,102,241,0.35)]'
              : 'bg-[#141418] text-slate-300 border border-white/5 hover:bg-white/5'
          }`}
        >
          Catalog & Inventory
        </button>
      </div>

      {/* Incoming Orders Section */}
      <div className="bg-[#141418] border border-white/5 rounded-3xl p-6 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center justify-between">
          <span>Live Incoming Orders ({currency.name})</span>
          <span className="text-xs font-normal text-emerald-400 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Auto-Refreshing
          </span>
        </h3>

        <div className="space-y-3">
          {incomingOrders.map((ord) => (
            <div
              key={ord.id}
              className="p-4 bg-[#0A0A0B] border border-white/5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-indigo-400">{ord.id}</span>
                  <span className="text-xs text-slate-400">• {ord.time}</span>
                </div>
                <h4 className="font-bold text-sm text-white mt-1">{ord.item}</h4>
                <p className="text-xs text-slate-400">Recipient: {ord.customer}</p>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-0 pt-2 sm:pt-0 border-white/5">
                <div className="text-right">
                  <span className="text-sm font-black text-white">{currency.symbol}{ord.amount}</span>
                  <span className="text-[10px] text-emerald-400 block font-semibold">{ord.status}</span>
                </div>

                <button className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-[0_0_10px_rgba(99,102,241,0.25)]">
                  Mark Complete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
