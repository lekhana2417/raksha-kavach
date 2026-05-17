import React, { useState, useEffect } from 'react';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { Incident } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, FileText, Send, Clock, User, ShieldAlert, Camera, X, ImageIcon } from 'lucide-react';
import { cn } from '../lib/utils';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: any;
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  return new Error(JSON.stringify(errInfo));
}

export function IncidentLog() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ taskType: '', description: '', severity: 'Low' as const });
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [concernDescription, setConcernDescription] = useState('');
  const [isSubmittingConcern, setIsSubmittingConcern] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    if (!auth.currentUser) {
      setLoading(false);
      return;
    }
    const q = query(collection(db, 'incidents'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate() || new Date()
      })) as Incident[];
      setIncidents(data);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'incidents');
    });

    return () => unsubscribe();
  }, [auth.currentUser]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) {
      setStatusMsg({ type: 'error', text: 'Authentication error. Please wait a moment.' });
      return;
    }
    
    setIsSubmitting(true);
    setStatusMsg(null);

    try {
      const path = 'incidents';
      await addDoc(collection(db, path), {
        reporterId: auth.currentUser.uid,
        reporterName: auth.currentUser.displayName || 'Worker',
        taskType: form.taskType,
        description: form.description,
        severity: form.severity,
        imageUrl: capturedImage,
        timestamp: serverTimestamp()
      });
      
      setForm({ taskType: '', description: '', severity: 'Low' });
      setCapturedImage(null);
      setStatusMsg({ type: 'success', text: 'Incident logged successfully with attachment.' });
      
      // Clear success message after 3 seconds
      setTimeout(() => setStatusMsg(null), 3000);
    } catch (error) {
      const wrappedError = handleFirestoreError(error, OperationType.CREATE, 'incidents');
      setStatusMsg({ type: 'error', text: 'Permission Denied. Security rules blocked this submission.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConcernSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) {
      setStatusMsg({ type: 'error', text: 'Authentication error.' });
      return;
    }
    
    setIsSubmittingConcern(true);
    setStatusMsg(null);

    try {
      await addDoc(collection(db, 'concerns'), {
        reporterId: auth.currentUser.uid,
        description: concernDescription,
        timestamp: serverTimestamp()
      });
      
      setConcernDescription('');
      setStatusMsg({ type: 'success', text: 'Safety Concern logged successfully.' });
      setTimeout(() => setStatusMsg(null), 3000);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'concerns');
      setStatusMsg({ type: 'error', text: 'Failed to submit concern.' });
    } finally {
      setIsSubmittingConcern(false);
    }
  };

  const handleCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCapturedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
      {/* Report Form */}
      <div className="bg-zinc-900 border-2 border-zinc-800 rounded-lg p-6 flex flex-col gap-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-yellow-500/10 p-2 rounded">
            <AlertCircle className="text-yellow-500" size={20} />
          </div>
          <div>
            <h2 className="font-black uppercase tracking-tight text-white leading-none">Report Near Miss</h2>
            <p className="text-[10px] uppercase font-bold text-zinc-500 mt-1">Incident Audit Log</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-zinc-500 ml-1">Task Category</label>
            <input 
              required
              type="text"
              placeholder="e.g. Scaffolding, Electrical"
              className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-sm text-white focus:outline-none focus:border-yellow-500 transition-colors"
              value={form.taskType}
              onChange={e => setForm(prev => ({ ...prev, taskType: e.target.value }))}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-zinc-500 ml-1">Severity Level</label>
            <div className="grid grid-cols-3 gap-2">
              {['Low', 'Medium', 'High'].map(s => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setForm(prev => ({ ...prev, severity: s as any }))}
                  className={cn(
                    "p-2 text-[10px] font-black uppercase rounded border transition-all",
                    form.severity === s 
                      ? "bg-yellow-500 border-yellow-500 text-black" 
                      : "bg-zinc-950 border-zinc-800 text-zinc-500 hover:border-zinc-700"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center mb-1">
              <label className="text-[10px] font-black uppercase text-zinc-500 ml-1">Incident Details</label>
              <label 
                htmlFor="photo-capture" 
                className="cursor-pointer bg-zinc-800 hover:bg-zinc-700 p-1.5 rounded-sm transition-colors flex items-center gap-1.5"
              >
                <Camera size={14} className="text-yellow-500" />
                <span className="text-[8px] font-black uppercase text-zinc-400">Snapshot</span>
                <input 
                  id="photo-capture"
                  type="file" 
                  accept="image/*" 
                  capture="environment" 
                  className="hidden" 
                  onChange={handleCapture}
                />
              </label>
            </div>
            <textarea 
              required
              rows={4}
              placeholder="Describe the hazard or near-miss event..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-sm text-white focus:outline-none focus:border-yellow-500 transition-colors resize-none"
              value={form.description}
              onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>

          <AnimatePresence>
            {capturedImage && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative group rounded overflow-hidden aspect-video border-2 border-yellow-500/30"
              >
                <img src={capturedImage} className="w-full h-full object-cover" alt="Captured hazard" />
                <button 
                  onClick={() => setCapturedImage(null)}
                  className="absolute top-2 right-2 bg-black/80 p-1.5 rounded-full hover:bg-red-500 transition-all"
                >
                  <X size={14} />
                </button>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                  <p className="text-[8px] font-black uppercase text-yellow-500 tracking-widest">Hazard Proof Attached</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-yellow-500 hover:bg-yellow-400 disabled:opacity-50 text-black font-black uppercase py-4 rounded flex items-center justify-center gap-2 transition-all mt-2"
          >
            {isSubmitting ? "Logging..." : (
              <>
                <Send size={18} />
                Submit Report
              </>
            )}
          </button>

          <AnimatePresence>
            {statusMsg && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={cn(
                  "p-3 rounded text-[10px] font-black uppercase flex items-center gap-2",
                  statusMsg.type === 'success' ? "bg-green-500/10 text-green-500 border border-green-500/30" : "bg-red-500/10 text-red-500 border border-red-500/30"
                )}
              >
                <ShieldAlert size={14} />
                {statusMsg.text}
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        <div className="h-[1px] bg-zinc-800 my-2" />

        <div className="flex items-center gap-3 mb-2">
          <div className="bg-blue-500/10 p-2 rounded">
            <ShieldAlert className="text-blue-500" size={20} />
          </div>
          <div>
            <h2 className="font-black uppercase tracking-tight text-white leading-none">General Concern</h2>
            <p className="text-[10px] uppercase font-bold text-zinc-500 mt-1">Non-Task Feedback</p>
          </div>
        </div>

        <form onSubmit={handleConcernSubmit} className="flex flex-col gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-zinc-500 ml-1">Describe Concern</label>
            <textarea 
              required
              rows={3}
              placeholder="Report unsafe conditions or suggestions..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
              value={concernDescription}
              onChange={e => setConcernDescription(e.target.value)}
            />
          </div>
          <button 
            type="submit"
            disabled={isSubmittingConcern}
            className="w-full bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 text-white font-black uppercase py-3 rounded flex items-center justify-center gap-2 transition-all"
          >
            {isSubmittingConcern ? "Sending..." : (
              <>
                <Send size={16} />
                Log Concern
              </>
            )}
          </button>
        </form>
      </div>

      {/* Incident List */}
      <div className="md:col-span-2 bg-zinc-900 border-2 border-zinc-800 rounded-lg flex flex-col">
        <div className="bg-zinc-800 p-4 flex items-center justify-between border-b border-zinc-700">
          <div className="flex items-center gap-2">
            <FileText size={16} className="text-zinc-400" />
            <h3 className="text-xs font-black uppercase text-zinc-200">Site Log</h3>
          </div>
          <span className="text-[10px] font-black text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded">
            {incidents.length} Reports
          </span>
        </div>

        <div className="flex-grow overflow-y-auto p-4 custom-scrollbar">
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {incidents.map((incident) => (
                <motion.div
                  key={incident.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className={cn(
                    "bg-zinc-950 border-l-4 p-4 rounded-lg flex flex-col gap-3 shadow-lg",
                    incident.severity === 'High' ? "border-red-500 shadow-red-500/5" :
                    incident.severity === 'Medium' ? "border-orange-500 shadow-orange-500/5" :
                    "border-blue-500 shadow-blue-500/5"
                  )}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-yellow-500 uppercase tracking-tighter">
                          {incident.taskType}
                        </span>
                        <span className={cn(
                          "text-[9px] font-black px-1.5 py-0.5 rounded uppercase border",
                          incident.severity === 'High' ? "bg-red-500/20 text-red-500 border-red-500/50" :
                          incident.severity === 'Medium' ? "bg-orange-500/20 text-orange-500 border-orange-500/50" :
                          "bg-blue-500/20 text-blue-500 border-blue-500/50"
                        )}>
                          {incident.severity}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1 text-[10px] text-zinc-300 font-black uppercase">
                          <User size={10} className="text-yellow-500" />
                          {incident.reporterName || 'Anonymous'}
                        </div>
                        <div className="w-1 h-1 bg-zinc-800 rounded-full" />
                        <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-bold uppercase">
                          <Clock size={10} />
                          {incident.timestamp.toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-sm text-zinc-300 leading-relaxed font-medium">
                    {incident.description}
                  </p>

                  {incident.imageUrl && (
                    <div className="mt-2 rounded-lg overflow-hidden border border-zinc-800 aspect-video group relative">
                      <img src={incident.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" alt="Incident attachment" />
                      <div className="absolute top-2 right-2 bg-black/60 p-1 rounded backdrop-blur-sm">
                        <ImageIcon size={14} className="text-yellow-500" />
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {incidents.length === 0 && !loading && (
              <div className="h-64 flex flex-col items-center justify-center text-center opacity-30 grayscale">
                <FileText size={48} className="mb-4" />
                <p className="font-black uppercase text-sm">No incidents reported</p>
                <p className="text-[10px] font-bold mt-1">A safe site is a productive site</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
