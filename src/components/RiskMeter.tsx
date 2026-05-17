import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Info, Zap } from 'lucide-react';
import { Task } from '../types';

interface RiskMeterProps {
  task: Task;
  missingGearNames: string[];
  missingCheckNames: string[];
}

interface RiskAssessment {
  score: number;
  scenario: string;
  recommendation: string;
  reasoning: string;
}

export function RiskMeter({
  task,
  missingGearNames,
  missingCheckNames
}: RiskMeterProps) {

  const [assessment, setAssessment] =
    useState<RiskAssessment | null>(null);

  const [loading, setLoading] = useState(false);

  useEffect(() => {

    setLoading(true);

    setTimeout(() => {
      setAssessment({
        score: 25,

        scenario:
          'Basic safety monitoring active.',

        recommendation:
          'Wear all PPE equipment properly before starting work.',

        reasoning:
          'System running in offline safety mode. AI risk prediction temporarily disabled.'
      });

      setLoading(false);

    }, 1000);

  }, [task, missingGearNames, missingCheckNames]);

  return (
    <div className="bg-zinc-900 border-2 border-zinc-800 rounded-lg overflow-hidden flex flex-col h-full">

      <div className="bg-zinc-800 p-3 flex items-center justify-between border-b border-zinc-700">
        <h3 className="text-xs font-black uppercase text-zinc-400 flex items-center gap-2">

          <Zap
            size={14}
            className="text-yellow-500 fill-yellow-500"
          />

          Live Risk Analysis

        </h3>

        {loading && (
          <div className="h-2 w-2 bg-yellow-500 rounded-full animate-ping" />
        )}
      </div>

      <div className="p-6 flex flex-col items-center justify-center flex-grow text-center gap-6">

        <AnimatePresence mode="wait">

          {loading ? (

            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >

              <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin mb-4" />

              <p className="text-zinc-500 font-mono text-xs uppercase animate-pulse">
                Calculating Danger Matrix...
              </p>

            </motion.div>

          ) : (

            assessment && (

              <motion.div
                key="data"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full space-y-6"
              >

                <div className="relative flex justify-center items-center h-24">

                  <div className="absolute inset-0 flex flex-col items-center justify-center z-10">

                    <span
                      className={cn(
                        'text-4xl font-black italic',

                        assessment.score > 70
                          ? 'text-red-500'
                          : assessment.score > 40
                          ? 'text-orange-500'
                          : 'text-green-500'
                      )}
                    >
                      {assessment.score}%
                    </span>

                    <span className="text-[10px] font-black uppercase text-zinc-600">
                      Risk Factor
                    </span>

                  </div>

                  <svg className="w-32 h-32 -rotate-90">

                    <circle
                      cx="64"
                      cy="64"
                      r="58"
                      fill="none"
                      stroke="#27272a"
                      strokeWidth="12"
                    />

                    <motion.circle
                      initial={{
                        strokeDasharray: '0 365'
                      }}

                      animate={{
                        strokeDasharray: `${
                          (assessment.score / 100) * 365
                        } 365`
                      }}

                      transition={{
                        duration: 1,
                        ease: 'easeOut'
                      }}

                      cx="64"
                      cy="64"
                      r="58"
                      fill="none"

                      stroke={
                        assessment.score > 70
                          ? '#ef4444'
                          : assessment.score > 40
                          ? '#f97316'
                          : '#22c55e'
                      }

                      strokeWidth="12"
                      strokeLinecap="round"
                    />

                  </svg>

                </div>

                <div className="p-4 rounded border-l-4 bg-zinc-800 border-zinc-600 text-left">

                  <div className="flex gap-2 items-start mb-2">

                    <AlertTriangle
                      size={18}
                      className="text-zinc-400"
                    />

                    <span className="font-black text-[10px] uppercase text-zinc-300 mt-0.5">
                      Potential Danger
                    </span>

                  </div>

                  <p className="text-sm font-medium italic text-zinc-50 leading-tight">
                    "{assessment.scenario}"
                  </p>

                </div>

                <div className="space-y-2 text-left">

                  <p className="text-[11px] text-zinc-400 leading-relaxed font-medium bg-zinc-950 p-3 rounded border border-zinc-800">
                    {assessment.reasoning}
                  </p>

                </div>

                <div className="flex items-start gap-2 text-left bg-zinc-950 p-3 rounded text-[10px] text-zinc-400 border border-zinc-800">

                  <Info
                    size={14}
                    className="text-blue-400 shrink-0"
                  />

                  <p>
                    <span className="font-bold text-zinc-200">
                      Recommendation:
                    </span>{' '}
                    {assessment.recommendation}
                  </p>

                </div>

              </motion.div>

            )

          )}

        </AnimatePresence>

      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}