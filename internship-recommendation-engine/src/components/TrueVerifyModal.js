'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
    X,
    ShieldCheck,
    AlertTriangle,
    XCircle,
    Target,
    Zap,
    CheckCircle2,
    Info,
    ArrowRight,
    Briefcase
} from 'lucide-react';

/**
 * TrueVerifyModal
 * A premium modal displaying AI-driven internship verification and skill matching analysis.
 */
export default function TrueVerifyModal({ isOpen, onClose, analysis, internship, language }) {
    if (!isOpen || !analysis) return null;

    const { verdict, matchScore, auditReason, redFlags, skillGap, recommendation } = analysis;

    const getVerdictStyles = () => {
        switch (verdict) {
            case 'Safe':
                return {
                    bg: 'bg-green-500/10',
                    border: 'border-green-500/30',
                    text: 'text-green-500',
                    icon: <ShieldCheck className="w-8 h-8 text-green-500" />,
                    header: 'bg-green-500/20'
                };
            case 'Warning':
                return {
                    bg: 'bg-amber-500/10',
                    border: 'border-amber-500/30',
                    text: 'text-amber-500',
                    icon: <AlertTriangle className="w-8 h-8 text-amber-500" />,
                    header: 'bg-amber-500/20'
                };
            case 'High Risk':
                return {
                    bg: 'bg-red-500/10',
                    border: 'border-red-500/30',
                    text: 'text-red-500',
                    icon: <XCircle className="w-8 h-8 text-red-500" />,
                    header: 'bg-red-500/20'
                };
            default:
                return {
                    bg: 'bg-blue-500/10',
                    border: 'border-blue-500/30',
                    text: 'text-blue-500',
                    icon: <Info className="w-8 h-8 text-blue-500" />,
                    header: 'bg-blue-500/20'
                };
        }
    };

    const styles = getVerdictStyles();

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
                />

                {/* Modal Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative w-full max-w-2xl bg-white dark:bg-[#0f1115] rounded-3xl border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden"
                >
                    {/* Header with Background Pattern */}
                    <div className={`p-8 relative ${styles.header} overflow-hidden`}>
                        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
                        </div>

                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                        >
                            <X className="w-6 h-6 text-slate-500" />
                        </button>

                        <div className="flex items-center gap-4 relative z-10">
                            <div className={`p-4 rounded-2xl bg-white dark:bg-slate-900 shadow-xl shadow-black/10`}>
                                {styles.icon}
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">
                                    Opportunity Audit
                                </h3>
                                <div className={`flex items-center gap-2 mt-1 font-bold ${styles.text}`}>
                                    <span className="w-2 h-2 rounded-full bg-current animate-pulse"></span>
                                    AI VERDICT: {verdict.toUpperCase()}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Scroll Area */}
                    <div className="p-8 max-h-[70vh] overflow-y-auto custom-scrollbar space-y-8">

                        {/* Audit Reason */}
                        <section>
                            <h4 className="flex items-center gap-2 text-sm font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-3">
                                <Info className="w-4 h-4" /> Why this Verdict?
                            </h4>
                            <p className="text-slate-700 dark:text-gray-300 leading-relaxed text-lg italic">
                                "{auditReason}"
                            </p>
                        </section>

                        {/* Match Score & Skill Gap */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Match Score Card */}
                            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5">
                                <h4 className="flex items-center gap-2 text-sm font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-6">
                                    <Target className="w-4 h-4" /> Personal Match
                                </h4>
                                <div className="flex flex-col items-center justify-center py-4">
                                    <div className="relative w-32 h-32 flex items-center justify-center">
                                        <svg className="w-full h-full transform -rotate-90">
                                            <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-200 dark:text-white/5" />
                                            <motion.circle
                                                initial={{ strokeDashoffset: 364 }}
                                                animate={{ strokeDashoffset: 364 - (364 * matchScore) / 100 }}
                                                transition={{ duration: 1.5, ease: "easeOut" }}
                                                cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="364"
                                                className="text-purple-600 dark:text-purple-400 stroke-linecap-round"
                                            />
                                        </svg>
                                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                                            <span className="text-3xl font-black text-slate-800 dark:text-white">{matchScore}%</span>
                                            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Similarity</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Red Flags / Highlights */}
                            <div className={`p-6 rounded-3xl ${styles.bg} border ${styles.border}`}>
                                <h4 className={`flex items-center gap-2 text-sm font-bold ${styles.text} uppercase tracking-widest mb-4`}>
                                    <Zap className="w-4 h-4" /> Audit Flags
                                </h4>
                                <ul className="space-y-3">
                                    {redFlags && redFlags.length > 0 ? redFlags.map((flag, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-gray-300">
                                            <div className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-current" />
                                            {flag}
                                        </li>
                                    )) : (
                                        <li className="flex items-center gap-2 text-sm text-green-500 font-medium">
                                            <CheckCircle2 className="w-4 h-4" /> No suspicious elements found
                                        </li>
                                    )}
                                </ul>
                            </div>
                        </div>

                        {/* Skill Gap Analysis */}
                        <section>
                            <h4 className="flex items-center gap-2 text-sm font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-4">
                                <Briefcase className="w-4 h-4" /> Skill Gap & Learning Path
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {skillGap && skillGap.map((skill, i) => (
                                    <span key={i} className="px-4 py-2 bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 rounded-full text-xs font-bold">
                                        Focus: {skill}
                                    </span>
                                ))}
                            </div>
                            <div className="mt-4 p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 flex gap-3 items-start">
                                <div className="p-2 rounded-lg bg-blue-500/10">
                                    <Zap className="w-4 h-4 text-blue-500" />
                                </div>
                                <div>
                                    <span className="text-xs font-bold text-blue-500 uppercase tracking-tight">AI Advice</span>
                                    <p className="text-sm text-slate-600 dark:text-gray-400 mt-1 leading-relaxed">
                                        {recommendation}
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Footer Actions */}
                    <div className="p-8 bg-slate-50 dark:bg-white/5 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row gap-4 items-center justify-between">
                        <div className="flex items-center gap-2 text-slate-500 dark:text-gray-500 text-xs">
                            Powered by Llama 3.1 TrueVerify Engine
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={onClose}
                                className="px-6 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 text-slate-600 dark:text-gray-400 font-bold text-sm hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
                            >
                                Close Audit
                            </button>
                            <button className="flex items-center gap-2 px-8 py-2.5 rounded-xl bg-purple-600 text-white font-bold text-sm hover:bg-purple-700 transition-all shadow-lg shadow-purple-500/20">
                                Proceed to Apply <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
