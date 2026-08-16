import React, { useState } from "react";
import { Plus, ArrowRight, Check, ShieldCheck, Heart } from "lucide-react";

export default function MedicoFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      
      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Brand & Bio (4 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#2083fe] flex items-center justify-center text-white">
                <Plus className="w-5 h-5 stroke-[3]" />
              </div>
              <span className="text-2xl font-black text-white font-serif-heading tracking-tight">
                Medico
              </span>
            </div>
            
            <p className="text-xs leading-relaxed text-slate-400">
              Leading emergency triage and clinical telemetry intelligent management portal, engineered to optimize hospital wait times and elevate acute patient care.
            </p>

            {/* Social handles */}
            <div className="flex items-center gap-3 pt-2 text-slate-400">
              <a href="#hero" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#2083fe] hover:text-white transition-colors flex items-center justify-center text-xs font-bold">
                f
              </a>
              <a href="#hero" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#2083fe] hover:text-white transition-colors flex items-center justify-center text-xs font-bold">
                t
              </a>
              <a href="#hero" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#2083fe] hover:text-white transition-colors flex items-center justify-center text-xs font-bold">
                in
              </a>
              <a href="#hero" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#2083fe] hover:text-white transition-colors flex items-center justify-center text-xs font-bold">
                ig
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white font-serif-heading tracking-wide">
              Hospital Portal
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#triage-dashboard" className="hover:text-white transition-colors">Triage Queue</a></li>
              <li><a href="#available-doctors" className="hover:text-white transition-colors">Available Doctors</a></li>
              <li><a href="#patient-demographics" className="hover:text-white transition-colors">Patient Demographics</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Clinical Services</a></li>
              <li><a href="#triage-dashboard" className="hover:text-white transition-colors">Live Telemetry Monitor</a></li>
            </ul>
          </div>

          {/* Col 3: Explore (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white font-serif-heading tracking-wide">
              Explore
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#hero" className="hover:text-white transition-colors">In the community</a></li>
              <li><a href="#hero" className="hover:text-white transition-colors">IU health foundation</a></li>
              <li><a href="#hero" className="hover:text-white transition-colors">Family support</a></li>
              <li><a href="#hero" className="hover:text-white transition-colors">Business solution</a></li>
              <li><a href="#hero" className="hover:text-white transition-colors">Community clinic</a></li>
            </ul>
          </div>

          {/* Col 4: Resources (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white font-serif-heading tracking-wide">
              Resources
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#hero" className="hover:text-white transition-colors">Emergency Protocol</a></li>
              <li><a href="#hero" className="hover:text-white transition-colors">Max-Heap Logic</a></li>
              <li><a href="#hero" className="hover:text-white transition-colors">Gemini AI Model</a></li>
              <li><a href="#hero" className="hover:text-white transition-colors">HIPAA Compliance</a></li>
              <li><a href="#hero" className="hover:text-white transition-colors">Clinical Guidelines</a></li>
            </ul>
          </div>

          {/* Col 5: Newsletter (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white font-serif-heading tracking-wide">
              Newsletter
            </h4>
            <p className="text-xs leading-relaxed text-slate-400">
              Subscribe to weekly clinical triage protocols and vital telemetry algorithm updates.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-950/60 border border-emerald-800 rounded-xl text-emerald-400 text-xs flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Thank you for subscribing!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-1 bg-slate-800/90 rounded-xl p-1 border border-slate-700">
                <input
                  type="email"
                  required
                  placeholder="Your Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none flex-1 min-w-0"
                />
                <button
                  type="submit"
                  className="bg-[#2083fe] hover:bg-blue-600 text-white p-2.5 rounded-lg transition-colors cursor-pointer shrink-0"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* Bottom Sub-Bar */}
      <div className="border-t border-slate-800/80 bg-slate-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            <span className="text-slate-300 font-semibold">Developed by EUB students:</span>{" "}
            <span className="text-[#2083fe] font-bold">Younus Hasan, Farzana Akter, Fahim Sikder, Jaskil Mrong</span>
            <span className="text-slate-500 ml-2">(European University of Bangladesh)</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-emerald-500 font-semibold">
              <ShieldCheck className="w-4 h-4" /> HIPAA Certified
            </span>
            <div className="flex items-center gap-4 text-slate-400">
              <a href="#patient-demographics" className="hover:text-white transition-colors">Patient Demographics</a>
              <a href="#triage-dashboard" className="hover:text-white transition-colors">Triage Queue</a>
              <a href="#available-doctors" className="hover:text-white transition-colors">Doctors</a>
            </div>
          </div>
        </div>
      </div>

    </footer>
  );
}
