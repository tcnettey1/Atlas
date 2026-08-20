import React from 'react';
import { ShieldCheck, Sparkles, Clock, AlertTriangle, ChevronRight, Info } from 'lucide-react';
import { StudentVerificationState, University } from '../types';

interface StudentGracePeriodBannerProps {
  studentState: StudentVerificationState;
  currentUniversity: University;
  onOpenModal: () => void;
}

export const StudentGracePeriodBanner: React.FC<StudentGracePeriodBannerProps> = ({
  studentState,
  currentUniversity,
  onOpenModal
}) => {
  const isVerified = studentState.isVerifiedStudent;

  return (
    <div className={`border-b text-xs py-2 px-4 transition-all ${
      isVerified
        ? 'bg-gradient-to-r from-emerald-950/70 via-[#0F0F12] to-indigo-950/70 border-emerald-500/20 text-emerald-200'
        : 'bg-gradient-to-r from-amber-950/70 via-[#0F0F12] to-purple-950/70 border-amber-500/20 text-amber-200'
    }`}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 flex-wrap justify-center sm:justify-start">
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1 shrink-0 ${
            isVerified
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
          }`}>
            <ShieldCheck className="w-3 h-3" />
            {isVerified ? '20% Student Discount Active' : 'Standard Guest Rate'}
          </span>

          <p className="text-xs text-slate-200 font-medium">
            {isVerified ? (
              <span>
                🎉 Verified Student Perk: Enjoying <strong className="text-emerald-300">20% Student Discount</strong> across all campus vendors at <strong className="text-indigo-300">{currentUniversity.name}</strong>
              </span>
            ) : (
              <span>
                ⚠️ Unverified Guest: Verify your student ID to unlock an instant <strong className="text-amber-300">20% Student Discount</strong> on all vendors.
              </span>
            )}
          </p>
        </div>

        <button
          onClick={onOpenModal}
          className="text-[11px] font-bold text-white hover:underline flex items-center gap-1 shrink-0 bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-lg border border-white/10 transition-all"
        >
          <span>{isVerified ? 'Student Verification Active' : 'Verify Student ID'}</span>
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
