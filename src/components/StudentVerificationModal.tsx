import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Clock, Sparkles, UserCheck, Calendar, Info, AlertTriangle } from 'lucide-react';
import { StudentVerificationState, University } from '../types';

interface StudentVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentState: StudentVerificationState;
  onUpdateStudentState: (newState: StudentVerificationState) => void;
  currentUniversity: University;
}

export const StudentVerificationModal: React.FC<StudentVerificationModalProps> = ({
  isOpen,
  onClose,
  studentState,
  onUpdateStudentState,
  currentUniversity
}) => {
  const [studentIdInput, setStudentIdInput] = useState(studentState.studentIdNumber || 'UG-2026-88492');
  const [studentEmailInput, setStudentEmailInput] = useState(studentState.studentEmail || 'student@st.ug.edu.gh');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0B]/85 backdrop-blur-md p-4">
      <div className="bg-[#0F0F12] border border-white/10 text-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-xl bg-white/5 border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <ShieldCheck className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              Student Verification Portal
            </h2>
            <p className="text-xs text-slate-400">
              Campus ID Verification & 20% Student Discount Perk
            </p>
          </div>
        </div>

        {/* Rule Explanation Box */}
        <div className="bg-gradient-to-br from-indigo-950/60 to-purple-950/40 border border-indigo-500/30 p-4 rounded-2xl mb-5 space-y-2">
          <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>20% Student Discount Policy</span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">
            All verified students automatically receive an instant <strong className="text-emerald-300">20% Student Discount</strong> across all food vendors, e-commerce stores, textbook rentals, and dorm grocery listings at <strong className="text-indigo-300">{currentUniversity.name}</strong>.
          </p>
        </div>

        {/* Status Card */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between p-4 bg-[#141418] rounded-2xl border border-white/5">
            <div className="flex items-center gap-3">
              <UserCheck className={`w-6 h-6 ${studentState.isVerifiedStudent ? 'text-emerald-400' : 'text-slate-500'}`} />
              <div>
                <p className="text-xs font-bold text-white">Student Verification Status</p>
                <p className="text-xs text-slate-400">
                  {studentState.isVerifiedStudent ? 'Verified Student (.edu linked)' : 'Unverified Guest'}
                </p>
              </div>
            </div>
            <button
              onClick={() =>
                onUpdateStudentState({
                  ...studentState,
                  isVerifiedStudent: !studentState.isVerifiedStudent
                })
              }
              className={`text-xs px-3.5 py-2 rounded-xl font-bold transition-all ${
                studentState.isVerifiedStudent
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30'
                  : 'bg-indigo-500 text-white hover:bg-indigo-600'
              }`}
            >
              {studentState.isVerifiedStudent ? 'Verified' : 'Verify Now'}
            </button>
          </div>

          {/* Current Pricing Mode Summary Indicator */}
          <div className={`p-3.5 rounded-2xl border text-xs flex items-center gap-3 ${
            studentState.isVerifiedStudent
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
              : 'bg-amber-500/10 border-amber-500/20 text-amber-300'
          }`}>
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
            <div>
              <p className="font-bold">20% Student Discount Active</p>
              <p className="text-[11px] text-slate-300">Enjoy discounted student prices on all vendor listings, menu items, and services.</p>
            </div>
          </div>

          {/* Verification Details Form */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 block">University Email / Student ID</label>
            <input
              type="email"
              value={studentEmailInput}
              onChange={(e) => setStudentEmailInput(e.target.value)}
              placeholder="student@university.edu"
              className="w-full bg-[#141418] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-indigo-400" />
            Verified via {currentUniversity.name} Portal
          </span>
          <button
            onClick={onClose}
            className="bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-[0_0_12px_rgba(99,102,241,0.3)]"
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
};
