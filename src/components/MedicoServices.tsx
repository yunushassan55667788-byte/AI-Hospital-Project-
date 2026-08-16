import React from "react";
import { Eye, Heart, Activity, Stethoscope, Sparkles, Brain, ShieldPlus } from "lucide-react";

export default function MedicoServices() {
  return (
    <section id="services" className="py-20 bg-slate-50/50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white font-serif-heading">
            Our services
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">
            Comprehensive clinical capabilities delivering precision triage, AI risk stratification, and continuous telemetry monitoring.
          </p>
        </div>

        {/* Services Grid with Centered Doctor Graphic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left 2 Services */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Service 1 */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-md transition-all text-left">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center text-[#2083fe]">
                  <Activity className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif-heading">
                  AI Stratification
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Algorithmic Max-Heap weighting evaluates vital anomalies, pain severity, and clinical risk in real time.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-md transition-all text-left">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center text-[#2083fe]">
                  <Heart className="w-5 h-5 text-rose-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif-heading">
                  Live Telemetry EKG
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Real-time CRT oscilloscopes visualize cardiac waveforms, arrhythmias, pulse ox, and respiratory rates.
              </p>
            </div>

          </div>

          {/* Center Column: Doctor Vector in Radiant Dotted Ring */}
          <div className="lg:col-span-4 flex justify-center py-6">
            <div className="relative w-64 h-64 flex items-center justify-center">
              
              {/* Outer Radiant Dotted Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-blue-300 dark:border-blue-700 animate-spin-slow" style={{ animationDuration: '60s' }} />
              
              {/* Orbiting Blue Dots */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#2083fe]" />
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-cyan-400" />
              <div className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-400" />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-indigo-500" />

              {/* Inner Circle with Doctor Illustration */}
              <div className="w-52 h-52 rounded-full bg-blue-50 dark:bg-slate-800/80 border-4 border-white dark:border-slate-700 shadow-xl overflow-hidden flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-sm select-none" fill="none">
                  {/* Doctor Head */}
                  <circle cx="100" cy="80" r="32" fill="#FED7AA" />
                  {/* Hair & Glasses */}
                  <path d="M 68 76 C 65 42 135 42 132 76 C 125 55 75 55 68 76 Z" fill="#475569" />
                  {/* Glasses */}
                  <circle cx="88" cy="80" r="10" stroke="#0F172A" strokeWidth="2.5" fill="none" />
                  <circle cx="112" cy="80" r="10" stroke="#0F172A" strokeWidth="2.5" fill="none" />
                  <line x1="98" y1="80" x2="102" y2="80" stroke="#0F172A" strokeWidth="2.5" />
                  {/* Smile */}
                  <path d="M 94 96 Q 100 102 106 96" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" fill="none" />

                  {/* Doctor White Coat & Shirt */}
                  <path d="M 60 120 L 140 120 L 155 200 L 45 200 Z" fill="#FFFFFF" />
                  <path d="M 85 120 L 115 120 L 108 200 L 92 200 Z" fill="#0284C7" />
                  <polygon points="100,120 95,135 105,135" fill="#DC2626" />

                  {/* Stethoscope */}
                  <path d="M 75 130 Q 100 160 125 130" stroke="#1E293B" strokeWidth="3.5" fill="none" />
                  <circle cx="100" cy="164" r="5" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
                </svg>
              </div>

            </div>
          </div>

          {/* Right 2 Services */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Service 3 */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-md transition-all text-left">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center text-[#2083fe]">
                  <Brain className="w-5 h-5 text-purple-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif-heading">
                  Differential Insights
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Gemini clinical models extract potential conditions, suggested red-flag labs, and immediate medication alerts.
              </p>
            </div>

            {/* Service 4 */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-md transition-all text-left">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center text-[#2083fe]">
                  <ShieldPlus className="w-5 h-5 text-emerald-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif-heading">
                  Bed &amp; Routing Load
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Smart department routing prevents bottlenecks across Emergency Trauma, Cardiology, ICU, and Pediatrics.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
