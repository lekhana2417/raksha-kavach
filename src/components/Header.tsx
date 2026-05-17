import { motion } from 'framer-motion';
import { Shield, User, Trophy } from 'lucide-react';

interface HeaderProps {
  profile?: {
    safetyScore?: number;
    totalSafeDays?: number;
  } | null;
}

export default function Header({ profile }: HeaderProps) {

  return (
    <header className="bg-black text-yellow-500 p-4 border-b-4 border-yellow-500 flex justify-between items-center sticky top-0 z-50">

      <div className="flex items-center gap-2">

        <div className="bg-yellow-500 p-2 rounded-sm rotate-3">
          <Shield className="text-black w-6 h-6" />
        </div>

        <div>
          <h1 className="font-black text-xl tracking-tighter uppercase leading-none">
            Raksha Kavach
          </h1>

          <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">
            Worker Safety Auditor
          </p>
        </div>

      </div>

      <div className="flex items-center gap-4">

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 p-2 px-4 rounded-full"
        >

          <div className="flex flex-col items-end">

            <span className="text-[10px] font-black text-zinc-500 uppercase">
              Safety Score
            </span>

            <span className="text-yellow-500 font-black text-sm">
              {profile?.safetyScore ?? 100} pts
            </span>

          </div>

          <div className="h-8 w-[1px] bg-zinc-800 mx-1" />

          <div className="flex flex-col items-start px-2">

            <span className="text-[10px] font-black text-zinc-500 uppercase">
              Streak
            </span>

            <span className="text-white font-black text-sm flex items-center gap-1">
              <Trophy size={12} className="text-yellow-500" />
              {profile?.totalSafeDays ?? 1} Days
            </span>

          </div>

        </motion.div>

        <div className="bg-zinc-800 p-2 rounded-full border border-zinc-700">
          <User className="text-yellow-500 w-5 h-5" />
        </div>

      </div>

    </header>
  );
}