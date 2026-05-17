import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, ShieldX, BadgeAlert, FileWarning } from 'lucide-react';

export function SafetyAwareness() {
  return (
    <div className="space-y-4">
      <p className="text-[10px] font-black uppercase text-zinc-500 tracking-widest bg-zinc-800/50 py-1 px-3 rounded w-max">
        Safety Awareness Hub
      </p>

      {/* Incorrect Wearing Section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-zinc-950 border border-zinc-800 p-4 rounded-lg group hover:border-amber-500/50 transition-colors"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-amber-500/10 p-2 rounded text-amber-500">
            <AlertTriangle size={18} />
          </div>
          <h3 className="font-black uppercase text-[11px] tracking-tight text-white">Incomplete / Incorrect Wearing</h3>
        </div>
        <p className="text-[11px] text-zinc-400 leading-relaxed">
          Wearing PPE incorrectly is often more dangerous than not wearing it at all because it creates a <span className="text-amber-500 font-bold">false sense of security</span>.
          Unbuckled helmet straps or loose harnesses can cause secondary injuries during a fall.
        </p>
        <div className="mt-2 text-[9px] font-bold text-zinc-600 uppercase flex items-center gap-2">
          <BadgeAlert size={12} />
          Statistic: 40% of injuries occur with "Present but Loose" PPE
        </div>
      </motion.div>

      {/* Substandard Materials Section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-zinc-950 border border-zinc-800 p-4 rounded-lg group hover:border-red-500/50 transition-colors"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-red-500/10 p-2 rounded text-red-500">
            <ShieldX size={18} />
          </div>
          <h3 className="font-black uppercase text-[11px] tracking-tight text-white">Substandard / Cheap Materials</h3>
        </div>
        <p className="text-[11px] text-zinc-400 leading-relaxed">
          Cheap, uncertified materials often shatter or fail under load. Always verify <span className="text-red-500 font-bold">ANSI Z87.1</span> (Eyes), <span className="text-red-500 font-bold">OSHA</span>, or <span className="text-red-500 font-bold">CE</span> marks.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="bg-zinc-900 p-2 rounded border border-zinc-800 text-center">
            <p className="text-[9px] font-black text-red-400 uppercase">Avoid</p>
            <p className="text-[8px] text-zinc-500 uppercase font-bold">Generic Plastic</p>
          </div>
          <div className="bg-zinc-900 p-2 rounded border border-zinc-800 text-center">
            <p className="text-[9px] font-black text-green-400 uppercase">Prefer</p>
            <p className="text-[8px] text-zinc-500 uppercase font-bold">Impact Rated</p>
          </div>
        </div>
        <div className="mt-2 text-[9px] font-bold text-zinc-600 uppercase flex items-center gap-2">
          <FileWarning size={12} />
          Alert: Substandard boots offer 0% crush protection
        </div>
      </motion.div>
    </div>
  );
}
