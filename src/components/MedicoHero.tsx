import React from "react";
import { motion } from "motion/react";
import { Shield, Sparkles, Activity, Clock, Heart, PlusCircle, Award, CheckCircle2 } from "lucide-react";

interface MedicoHeroProps {
  onOpenIntake: () => void;
  onScrollToQueue: () => void;
}

export default function MedicoHero({ onOpenIntake, onScrollToQueue }: MedicoHeroProps) {
  return (
    <section id="hero" className="relative overflow-hidden pt-6 pb-16 lg:py-20 medico-gradient-hero">
      {/* Background organic decorative shapes matching Colorlib Medico */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-100/40 dark:bg-blue-900/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-0 -ml-20 w-80 h-80 rounded-full bg-cyan-100/30 dark:bg-cyan-900/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & CTA */}
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200/60 dark:border-blue-800/60 text-[#2083fe] text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#2083fe] animate-ping" />
              We Are Here For Your Care
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.12] font-serif-heading">
              Best Care &amp; <br />
              <span className="text-[#2083fe] italic font-serif">Better Doctor</span>
            </h1>

            {/* Description Paragraph */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              Intelligent emergency triage assistance powered by Gemini AI and Max-Heap priority queues. 
              Stratifying clinical risk, synchronizing live vital telemetry, and ensuring patients receive immediate, lifesaving care.
            </p>

            {/* CTA Button Group */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => {
                  const el = document.getElementById("patient-demographics");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  else if (onOpenIntake) onOpenIntake();
                }}
                className="medico-blue-btn px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider shadow-lg flex items-center gap-2 cursor-pointer"
              >
                <PlusCircle className="w-5 h-5" />
                <span>1. Patient Demographics</span>
              </button>

              <button
                onClick={onScrollToQueue}
                className="bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 px-6 py-4 rounded-full font-bold text-sm tracking-wide shadow-xs transition-all flex items-center gap-2 cursor-pointer"
              >
                <Activity className="w-4 h-4 text-emerald-500" />
                <span>View Live Triage Queue</span>
              </button>
            </div>

            {/* Key trust badges */}
            <div className="flex items-center gap-6 pt-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Real-Time EKG Sync</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Gemini 2.5 Clinical Engine</span>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Medico Hospital Bed & Doctor Vector Illustration */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6 relative flex justify-center items-center"
          >
            {/* Organic Sky Blue Cloud Shapes in Background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[110%] h-[110%] bg-radial from-blue-100/70 via-sky-50/40 to-transparent dark:from-blue-950/30 dark:via-sky-950/10 rounded-full blur-xl transform scale-110" />
            </div>

            {/* SVG Clinical Medical Art matching Colorlib Medico */}
            <div className="relative w-full max-w-lg aspect-4/3 flex items-center justify-center">
              <svg viewBox="0 0 600 450" className="w-full h-full drop-shadow-xl select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Soft backdrop blobs */}
                <path d="M 120 90 Q 220 20 400 60 Q 560 100 520 280 Q 480 420 280 410 Q 90 400 70 260 Z" fill="#EBF4FE" className="dark:fill-slate-800/60" />
                <circle cx="140" cy="80" r="14" fill="#60A5FA" opacity="0.3" />
                <circle cx="480" cy="70" r="8" fill="#3B82F6" opacity="0.4" />
                <circle cx="510" cy="360" r="18" fill="#93C5FD" opacity="0.3" />

                {/* Hospital Bed Frame */}
                <rect x="180" y="240" width="300" height="18" rx="9" fill="#94A3B8" />
                <rect x="200" y="258" width="16" height="85" fill="#64748B" />
                <rect x="440" y="258" width="16" height="85" fill="#64748B" />
                <rect x="190" y="340" width="280" height="12" rx="6" fill="#94A3B8" />

                {/* Bed Wheels */}
                <circle cx="208" cy="365" r="22" fill="#1E293B" stroke="#64748B" strokeWidth="4" />
                <circle cx="208" cy="365" r="8" fill="#F8FAFC" />
                <circle cx="448" cy="365" r="22" fill="#1E293B" stroke="#64748B" strokeWidth="4" />
                <circle cx="448" cy="365" r="8" fill="#F8FAFC" />

                {/* Mattress & Sheet */}
                <path d="M 170 238 C 170 220 185 210 205 210 L 480 210 C 492 210 500 218 500 230 L 500 240 L 170 240 Z" fill="#E2E8F0" />
                {/* Blanket */}
                <path d="M 230 205 Q 360 210 495 215 L 495 238 L 225 238 Z" fill="#BFDBFE" />

                {/* Patient In Bed */}
                <ellipse cx="215" cy="195" rx="18" ry="20" fill="#FED7AA" />
                {/* Hair */}
                <path d="M 198 190 Q 212 172 230 185 Q 224 175 204 182 Z" fill="#475569" />
                {/* Face details */}
                <path d="M 218 195 Q 224 197 228 196" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />
                {/* Pillow */}
                <path d="M 180 200 C 180 185 195 180 210 180 L 235 180 C 245 180 250 190 250 210 L 180 210 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

                {/* IV Drip Pole */}
                <rect x="470" y="70" width="6" height="280" fill="#94A3B8" />
                <path d="M 455 75 L 490 75" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
                <rect x="462" y="90" width="22" height="35" rx="4" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
                {/* Drip line */}
                <path d="M 473 125 Q 470 170 330 175 Q 270 180 250 210" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 3" fill="none" />

                {/* Caring Doctor Figure standing by bed */}
                <g transform="translate(320, 20)">
                  {/* Doctor Hair & Face */}
                  <ellipse cx="65" cy="70" rx="20" ry="24" fill="#FCD34D" opacity="0.3" />
                  <ellipse cx="65" cy="70" rx="18" ry="22" fill="#FDBA74" />
                  {/* Hair */}
                  <path d="M 46 68 C 45 42 75 38 84 55 C 88 64 85 85 85 85 C 80 75 75 75 65 75 C 55 75 50 82 46 68 Z" fill="#1E293B" />
                  {/* Eyes & smile */}
                  <circle cx="58" cy="70" r="2.5" fill="#0F172A" />
                  <circle cx="70" cy="70" r="2.5" fill="#0F172A" />
                  <path d="M 60 78 Q 65 82 70 78" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" fill="none" />

                  {/* Doctor Stethoscope */}
                  <path d="M 52 105 Q 65 135 78 105" stroke="#3B82F6" strokeWidth="3" fill="none" />
                  <circle cx="65" cy="138" r="6" fill="#94A3B8" stroke="#1D4ED8" strokeWidth="2" />

                  {/* Doctor Scrub/Labcoat */}
                  <path d="M 38 96 L 92 96 L 105 240 L 25 240 Z" fill="#2563EB" />
                  <path d="M 45 96 L 85 96 L 78 240 L 52 240 Z" fill="#3B82F6" />
                  <path d="M 58 96 L 72 96 L 68 150 L 62 150 Z" fill="#EFF6FF" />

                  {/* Doctor Arms reaching to comfort patient */}
                  <path d="M 38 105 Q -20 125 -40 160" stroke="#2563EB" strokeWidth="16" strokeLinecap="round" fill="none" />
                  <circle cx="-42" cy="162" r="8" fill="#FDBA74" />

                  <path d="M 92 105 Q 110 130 100 165" stroke="#2563EB" strokeWidth="16" strokeLinecap="round" fill="none" />
                  <circle cx="100" cy="168" r="8" fill="#FDBA74" />

                  {/* Legs */}
                  <rect x="42" y="240" width="18" height="95" fill="#1E293B" />
                  <rect x="70" y="240" width="18" height="95" fill="#1E293B" />
                  {/* Shoes */}
                  <ellipse cx="48" cy="335" rx="14" ry="7" fill="#0F172A" />
                  <ellipse cx="82" cy="335" rx="14" ry="7" fill="#0F172A" />
                </g>
              </svg>
            </div>
          </motion.div>

        </div>

        {/* 3 Quick Cards Row (Colorlib signature trio: Emergency, Appointment, Qualified) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-slate-200/60 dark:border-slate-800/80">
          
          <div 
            onClick={onScrollToQueue}
            className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-[#2083fe]/50 transition-all flex items-start gap-4 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900 flex items-center justify-center text-[#2083fe] shrink-0 group-hover:scale-105 transition-transform">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white font-serif-heading group-hover:text-[#2083fe] transition-colors">
                Emergency Protocol
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Max-heap priority queue instantly stratifies life-threatening trauma and acute cardiac events.
              </p>
            </div>
          </div>

          <div 
            onClick={() => {
              const el = document.getElementById("patient-demographics");
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              else if (onOpenIntake) onOpenIntake();
            }}
            className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-emerald-500/50 transition-all flex items-start gap-4 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-900 flex items-center justify-center text-emerald-600 shrink-0 group-hover:scale-105 transition-transform">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white font-serif-heading group-hover:text-emerald-600 transition-colors">
                Instant Intake
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Streamlined intake modal with preset clinical templates, automatic scoring, and rapid ER bed assignment.
              </p>
            </div>
          </div>

          <div 
            onClick={() => {
              const el = document.getElementById("available-doctors");
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-[#2083fe]/50 transition-all flex items-start gap-4 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900 flex items-center justify-center text-[#2083fe] shrink-0 group-hover:scale-105 transition-transform">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white font-serif-heading group-hover:text-[#2083fe] transition-colors">
                Qualified Specialists
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Direct on-call specialist routing with live paging and AI differential diagnosis summaries.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
