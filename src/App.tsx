import { useState, useEffect } from 'react';
import Header from './components/Header';
import { RiskMeter } from './components/RiskMeter';
import { IncidentLog } from './components/IncidentLog';
import { db, auth, googleProvider } from './lib/firebase';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { doc, onSnapshot, setDoc, updateDoc, increment } from 'firebase/firestore';
import { UserProfile, Task } from './types';
import { TASKS, ALL_GEAR } from './data/tasks';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  HardHat,
  Hand,
  Footprints,
  Glasses,
  Shirt,
  UtilityPole,
  Activity,
  Ear,
  ClipboardCheck,
  Zap,
  LayoutDashboard,
  Bell,
  LogIn,
  LogOut,
  ShieldCheck,
  Mountain,
  Zap as ZapIcon,
  Bomb,
  ExternalLink,
  Grid,
  Feather,
  Hammer as HammerIcon,
  Waves,
  Truck,
  FlaskConical,
  Paintbrush,
  Home
} from 'lucide-react';
import { cn } from './lib/utils';

const ICON_MAP: Record<string, any> = {
  HardHat, Hand, Footprints, Glasses, Shirt, UtilityPole, Activity, Ear,
  Mountain, Zap: ZapIcon, Bomb, ExternalLink, Grid, Feather, Hammer: HammerIcon,
  Waves, Truck, FlaskConical, Paintbrush, Home
};

import { SafetyAwareness } from './components/SafetyAwareness';
import { SafetyComplianceChart } from './components/SafetyComplianceChart';
import { SafetyAIAssistant } from './components/SafetyAIAssistant';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [checkedGear, setCheckedGear] = useState<Set<string>>(new Set());
  const [checkedProcedural, setCheckedProcedural] = useState<Set<string>>(new Set());
  const [view, setView] = useState<'audit' | 'log'>('audit');
  const [showQuiz, setShowQuiz] = useState(false);
  const [notif, setNotif] = useState<string | null>("Morning Reminder: High winds predicted. Secure loose materials!");

  const [selectedGearId, setSelectedGearId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const userRef = doc(db, 'users', firebaseUser.uid);
        const unsubUser = onSnapshot(userRef, (snap) => {
          if (snap.exists()) {
            setUser(snap.data() as UserProfile);
          } else {
            const newUser: UserProfile = {
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName || 'Worker',
              safetyScore: 100,
              totalSafeDays: 1,
              lastSafeDay: new Date().toISOString()
            };
            setDoc(userRef, newUser);
          }
          setLoadingProfile(false);
        });
        return () => unsubUser();
      } else {
        setUser(null);
        setLoadingProfile(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  const handleLogout = () => signOut(auth);

  if (loadingProfile) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="bg-yellow-500 p-4 rounded text-black font-black"
        >
          <ShieldCheck size={48} />
        </motion.div>
      </div>
    );
  }

  if (!auth.currentUser) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md w-full space-y-8 bg-zinc-900 p-8 rounded-lg border-4 border-yellow-500 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <HardHat size={120} />
          </div>
          <div className="relative z-10">
            <div className="bg-yellow-500 w-16 h-16 rounded flex items-center justify-center mx-auto mb-6 text-black rotate-3">
              <ShieldCheck size={32} />
            </div>
            <h1 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-2">Raksha Kavach</h1>
            <p className="text-zinc-500 font-bold text-xs uppercase tracking-widest mb-8">Worker Safety Portal</p>

            <p className="text-sm text-zinc-400 mb-8 leading-relaxed">
              Log in with your authorized site credentials to access the Safety Auditor, Risk Meter, and Incident Logs.
            </p>

            <button
              onClick={handleLogin}
              className="w-full bg-white text-black font-black uppercase py-4 rounded flex items-center justify-center gap-3 hover:bg-yellow-500 transition-all border-b-4 border-zinc-300 active:border-b-0 active:translate-y-1"
            >
              <LogIn size={20} />
              Login with Google
            </button>
          </div>
        </div>
        <p className="mt-8 text-[10px] text-zinc-600 font-bold uppercase tracking-[0.3em]">Authorized Site Use Only</p>
      </div>
    );
  }

  const handleGearToggle = (gearId: string) => {
    const next = new Set(checkedGear);
    if (next.has(gearId)) next.delete(gearId);
    else next.add(gearId);
    setCheckedGear(next);
  };

  const handleProceduralToggle = (check: string) => {
    const next = new Set(checkedProcedural);
    if (next.has(check)) next.delete(check);
    else next.add(check);
    setCheckedProcedural(next);
  };

  const handleTaskSelect = (task: Task) => {
    setSelectedTask(task);
    setCheckedGear(new Set());
    setCheckedProcedural(new Set());
  };

  const getMissingGearNames = () => {
    if (!selectedTask) return [];
    return selectedTask.mandatoryGear
      .filter(id => !checkedGear.has(id))
      .map(id => ALL_GEAR[id].name);
  };

  const getMissingCheckNames = () => {
    if (!selectedTask) return [];
    return selectedTask.proceduralChecks
      .filter(check => !checkedProcedural.has(check));
  };

  const completeAudit = async () => {
    if (!auth.currentUser || !selectedTask) return;
    const gearMatch = selectedTask.mandatoryGear.every(id => checkedGear.has(id));
    const checksMatch = selectedTask.proceduralChecks.every(check => checkedProcedural.has(check));

    if (gearMatch && checksMatch) {
      await updateDoc(doc(db, 'users', auth.currentUser.uid), {
        safetyScore: increment(10),
        totalSafeDays: increment(1)
      });
      alert("Safety Audit Passed! +10 Points added to your profile.");
      setSelectedTask(null);
    } else {
      alert("Safety Audit Incomplete. Please ensure all gear is checked and procedural steps are verified.");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-yellow-500 selection:text-black">
      <Header profile={user} />

      <AnimatePresence>
        {notif && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-yellow-500 text-black px-4 py-2 flex items-center justify-between text-xs font-black uppercase tracking-tight"
          >
            <div className="flex items-center gap-2">
              <Bell size={14} className="animate-bounce" />
              <span>{notif}</span>
            </div>
            <button onClick={() => setNotif(null)} className="hover:scale-110 transition-transform">✕</button>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">

        <div className="flex justify-between items-end gap-2">
          <div className="flex gap-2">
            <button
              onClick={() => setView('audit')}
              className={cn(
                "flex items-center gap-2 px-6 py-3 text-xs font-black uppercase tracking-widest rounded-t-lg transition-all border-x-2 border-t-2",
                view === 'audit' ? "bg-zinc-900 border-yellow-500 text-yellow-500" : "bg-black border-zinc-800 text-zinc-500 grayscale opacity-50"
              )}
            >
              <LayoutDashboard size={16} />
              Safety Audit
            </button>
            <button
              onClick={() => setView('log')}
              className={cn(
                "flex items-center gap-2 px-6 py-3 text-xs font-black uppercase tracking-widest rounded-t-lg transition-all border-x-2 border-t-2",
                view === 'log' ? "bg-zinc-900 border-yellow-500 text-yellow-500" : "bg-black border-zinc-800 text-zinc-500 grayscale opacity-50"
              )}
            >
              <ClipboardCheck size={16} />
              Incident Log
            </button>
          </div>
          <button
            onClick={handleLogout}
            className="mb-2 flex items-center gap-2 px-3 py-1.5 text-[9px] font-black uppercase tracking-widest text-zinc-600 hover:text-red-500 transition-colors"
          >
            <LogOut size={12} />
            Logout
          </button>
        </div>

        <div className="bg-zinc-900 rounded-lg rounded-tl-none border-2 border-yellow-500/20 p-6 md:p-10 shadow-2xl shadow-black relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fbbf24 1px, transparent 0)', backgroundSize: '24px 24px' }} />

          <AnimatePresence mode="wait">
            {view === 'audit' ? (
              <motion.div
                key="audit"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10"
              >
                <div className="lg:col-span-4 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="bg-yellow-500 text-black h-6 w-6 flex items-center justify-center font-black text-xs rounded-sm skew-x-12">01</span>
                    <h2 className="text-xl font-black uppercase tracking-tighter">Choose Your Task</h2>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {TASKS.map((task) => (
                      <button
                        key={task.id}
                        onClick={() => handleTaskSelect(task)}
                        className={cn(
                          "group p-4 text-left rounded border-2 transition-all flex justify-between items-center gap-4",
                          selectedTask?.id === task.id
                            ? "bg-yellow-500 border-yellow-500 text-black"
                            : "bg-black border-zinc-800 hover:border-zinc-700 text-zinc-300"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "p-2 rounded flex items-center justify-center",
                            selectedTask?.id === task.id ? "bg-black text-yellow-500" : "bg-zinc-900 text-zinc-600 group-hover:text-yellow-500"
                          )}>
                            {(() => {
                              const TaskIcon = ICON_MAP[task.icon || 'ClipboardCheck'] || ClipboardCheck;
                              return <TaskIcon size={20} />;
                            })()}
                          </div>
                          <div>
                            <p className="font-black uppercase tracking-tight text-sm">{task.name}</p>
                            <p className={cn(
                              "text-[10px] font-bold uppercase mt-1",
                              selectedTask?.id === task.id ? "text-black/60" : "text-zinc-500"
                            )}>Risk: {task.riskLevel}</p>
                          </div>
                        </div>
                        <ArrowRight size={18} className={cn(
                          "transition-transform group-hover:translate-x-1",
                          selectedTask?.id === task.id ? "text-black" : "text-zinc-700"
                        )} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="bg-yellow-500 text-black h-6 w-6 flex items-center justify-center font-black text-xs rounded-sm skew-x-12">02</span>
                    <h2 className="text-xl font-black uppercase tracking-tighter">Safety Checklist</h2>
                  </div>

                  {!selectedTask ? (
                    <div className="h-64 border-2 border-dashed border-zinc-800 rounded flex flex-col items-center justify-center text-center opacity-30">
                      <HardHat size={48} className="mb-4" />
                      <p className="text-xs font-black uppercase">Select a task to start</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <p className="text-[10px] font-black uppercase text-zinc-500 tracking-widest bg-zinc-800/50 py-1 px-3 rounded w-max">Personal Protective Equipment</p>
                        {selectedTask.mandatoryGear.map(gearId => {
                          const gear = ALL_GEAR[gearId];
                          const Icon = ICON_MAP[gear.icon] || HardHat;
                          const isChecked = checkedGear.has(gearId);

                          return (
                            <button
                              key={gearId}
                              onClick={() => {
                                handleGearToggle(gearId);
                                setSelectedGearId(gearId);
                              }}
                              className={cn(
                                "w-full flex items-center gap-4 p-4 rounded border transition-all text-left",
                                isChecked ? "bg-zinc-800 border-green-500/50" : "bg-black border-zinc-800 hover:border-zinc-700",
                                selectedGearId === gearId && "ring-2 ring-yellow-500 ring-offset-2 ring-offset-black"
                              )}
                            >
                              <div className={cn(
                                "p-2 rounded bg-opacity-20",
                                isChecked ? "bg-green-500 text-green-500" : "bg-zinc-800 text-zinc-500"
                              )}>
                                <Icon size={20} />
                              </div>
                              <div className="flex-grow">
                                <p className={cn("font-black uppercase text-xs tracking-tight", isChecked ? "text-white" : "text-zinc-400")}>
                                  {gear.name}
                                </p>
                              </div>
                              {isChecked ? (
                                <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                              ) : (
                                <Circle className="text-zinc-800 shrink-0" size={20} />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <div className="space-y-3">
                        <p className="text-[10px] font-black uppercase text-zinc-500 tracking-widest bg-zinc-800/50 py-1 px-3 rounded w-max">Procedural Safety Checks</p>
                        {selectedTask.proceduralChecks.map(check => {
                          const isChecked = checkedProcedural.has(check);
                          return (
                            <button
                              key={check}
                              onClick={() => handleProceduralToggle(check)}
                              className={cn(
                                "w-full flex items-center gap-4 p-4 rounded border transition-all text-left group",
                                isChecked ? "bg-zinc-800 border-blue-500/50" : "bg-black border-zinc-800 hover:border-zinc-700"
                              )}
                            >
                              <div className={cn(
                                "p-2 rounded bg-opacity-20 flex-shrink-0",
                                isChecked ? "bg-blue-500 text-blue-500" : "bg-zinc-800 text-zinc-500 group-hover:text-amber-500 transition-colors"
                              )}>
                                <ShieldCheck size={20} />
                              </div>
                              <div className="flex-grow">
                                <p className={cn("font-black uppercase text-[10px] leading-tight tracking-tight", isChecked ? "text-white" : "text-zinc-400")}>
                                  {check}
                                </p>
                              </div>
                              {isChecked ? (
                                <CheckCircle2 className="text-blue-500 shrink-0" size={20} />
                              ) : (
                                <Circle className="text-zinc-800 shrink-0" size={20} />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        onClick={completeAudit}
                        className="w-full mt-4 bg-white text-black font-black uppercase py-4 rounded hover:bg-yellow-500 transition-colors flex items-center justify-center gap-2"
                      >
                        <Zap size={18} />
                        Submit Audit Report
                      </button>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-4 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="bg-yellow-500 text-black h-6 w-6 flex items-center justify-center font-black text-xs rounded-sm skew-x-12">03</span>
                    <h2 className="text-xl font-black uppercase tracking-tighter">Live Analysis</h2>
                  </div>

                  {selectedTask ? (
                    <div className="space-y-6">
                      <SafetyComplianceChart
                        totalGear={selectedTask.mandatoryGear.length}
                        selectedGear={selectedTask.mandatoryGear.filter(id => checkedGear.has(id)).length}
                        totalProcedures={selectedTask.proceduralChecks.length}
                        selectedProcedures={selectedTask.proceduralChecks.filter(check => checkedProcedural.has(check)).length}
                      />

                      <RiskMeter
                        task={selectedTask}
                        missingGearNames={getMissingGearNames()}
                        missingCheckNames={getMissingCheckNames()}
                      />

                      <AnimatePresence mode="wait">
                        {selectedGearId && (
                          <motion.div
                            key={selectedGearId}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="bg-yellow-500 text-black p-5 rounded-lg border-b-4 border-black/20"
                          >
                            <div className="flex items-center gap-2 mb-3">
                              <ShieldCheck size={20} />
                              <h3 className="font-black uppercase text-xs tracking-widest">Safety Impact Report</h3>
                            </div>
                            <p className="text-sm font-bold uppercase mb-2 leading-tight">
                              {ALL_GEAR[selectedGearId].name}
                            </p>
                            <p className="text-xs font-medium leading-relaxed italic">
                              "{ALL_GEAR[selectedGearId].safetyReport}"
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="h-[1px] bg-zinc-800 my-2" />

                      <SafetyAwareness />
                    </div>
                  ) : (
                    <div className="h-full min-h-[300px] bg-zinc-950 border-2 border-zinc-800 rounded-lg p-8 flex flex-col items-center justify-center text-center">
                      <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mb-4 border border-zinc-800">
                        <Zap size={32} className="text-zinc-700" />
                      </div>
                      <p className="text-xs font-black uppercase text-zinc-600">Awaiting Input Data...</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="log"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="relative z-10"
              >
                <IncidentLog />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Occupational Health", desc: "Reducing workplace fatalities in the unorganized sector through education.", icon: "🏥" },
            { title: "Worker Dignity", desc: "Ensuring and validating the safety for the backbone of our economy.", icon: "👷" },
            { title: "Safety Culture", desc: "Building a mindset where safety is first, never second.", icon: "📈" }
          ].map((item, i) => (
            <div key={i} className="bg-zinc-900/50 p-6 rounded border border-zinc-800 backdrop-blur-sm">
              <span className="text-2xl mb-4 block">{item.icon}</span>
              <h4 className="font-black uppercase text-xs text-yellow-500 mb-2">{item.title}</h4>
              <p className="text-xs text-zinc-400 font-medium leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <AnimatePresence>
        {showQuiz && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-zinc-900 border-2 border-yellow-500 p-8 rounded-lg max-w-md w-full"
            >
              <h2 className="text-2xl font-black uppercase italic mb-4">Safety Quiz</h2>
              <p className="text-zinc-400 text-sm mb-6">What is the first thing you should do if you spot a trip hazard?</p>
              <div className="space-y-4">
                <button onClick={() => setShowQuiz(false)} className="w-full text-left p-4 rounded bg-zinc-950 border border-zinc-800 hover:border-yellow-500 transition-colors uppercase font-black text-xs">A. Ignore it and keep working</button>
                <button onClick={() => setShowQuiz(false)} className="w-full text-left p-4 rounded bg-zinc-950 border border-zinc-800 hover:border-yellow-500 transition-colors uppercase font-black text-xs">B. Clear it or mark the area</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setShowQuiz(true)}
        className="fixed bottom-6 right-6 h-14 w-14 bg-yellow-500 rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-transform z-40 group"
      >
        <ClipboardCheck className="text-black" />
        <span className="absolute right-16 bg-black text-yellow-500 text-[10px] font-black uppercase py-1 px-3 whitespace-nowrap rounded skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity">Daily Quiz</span>
      </button>

      <SafetyAIAssistant />

      <footer className="p-8 border-t border-zinc-900 text-center text-[10px] font-black uppercase text-zinc-700 tracking-[0.2em]">
        Design & Logic by Gen-AI for Worker Safety
      </footer>
    </div>
  );
}
