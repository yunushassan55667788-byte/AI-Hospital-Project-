import React from "react";
import { User } from "../types.js";
import { Plus, Phone, Bell, BellOff, Sun, Moon, LogOut, UserCheck, Shield } from "lucide-react";

interface MedicoNavbarProps {
  currentUser: User | null;
  onLogout?: () => void;
  onSwitchRole?: () => void;
  onOpenIntake?: () => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
  soundEnabled?: boolean;
  onToggleSound?: () => void;
}

export default function MedicoNavbar({
  currentUser,
  onLogout,
  onSwitchRole,
  onOpenIntake,
  darkMode = false,
  onToggleDarkMode,
  soundEnabled = true,
  onToggleSound,
}: MedicoNavbarProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 transition-colors shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 rounded-xl bg-[#2083fe] flex items-center justify-center text-white shadow-sm shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Plus className="w-6 h-6 stroke-[3]" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none font-serif-heading">
              Medico
            </span>
            <span className="text-[10px] font-bold text-[#2083fe] tracking-wider uppercase mt-0.5">
              Triage Clinical AI
            </span>
          </div>
        </div>

        {/* Center Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600 dark:text-slate-300">
          {currentUser?.role === "doctor" ? (
            <>
              <button 
                onClick={() => scrollToSection("doctor-workstation")} 
                className="hover:text-[#2083fe] transition-colors cursor-pointer text-[#2083fe] font-bold flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Doctor Workstation
              </button>
              <button 
                onClick={() => scrollToSection("triage-dashboard")} 
                className="hover:text-[#2083fe] transition-colors cursor-pointer"
              >
                Triage Queue
              </button>
              <span className="text-xs text-slate-400 font-mono">Suite 1 • Cardiology</span>
            </>
          ) : (
            <>
              <button 
                onClick={() => scrollToSection("triage-dashboard")} 
                className="hover:text-[#2083fe] transition-colors cursor-pointer text-[#2083fe] font-bold flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Triage Queue
              </button>
              <button 
                onClick={() => scrollToSection("patient-demographics")} 
                className="hover:text-[#2083fe] transition-colors cursor-pointer"
              >
                1. Patient Demographics
              </button>
              <button 
                onClick={() => scrollToSection("available-doctors")} 
                className="hover:text-[#2083fe] transition-colors cursor-pointer"
              >
                Available Doctors
              </button>
              <button 
                onClick={() => scrollToSection("services")} 
                className="hover:text-[#2083fe] transition-colors cursor-pointer"
              >
                Clinical Services
              </button>
            </>
          )}
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-3">
          
          {/* Audio sound toggle */}
          <button
            onClick={onToggleSound}
            title={soundEnabled ? "Audio alerts enabled" : "Audio alerts muted"}
            className="p-2 rounded-full text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {soundEnabled ? <Bell className="w-4 h-4 text-[#2083fe]" /> : <BellOff className="w-4 h-4 text-slate-400" />}
          </button>

          {/* Theme switcher */}
          <button
            onClick={onToggleDarkMode}
            title={`Switch to ${darkMode ? "Light" : "Dark"} mode`}
            className="p-2 rounded-full text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          {/* Staff profile badge & role */}
          {currentUser && (
            <div className="hidden sm:flex items-center gap-2 bg-slate-100/80 dark:bg-slate-800/80 py-1 px-3 rounded-full border border-slate-200/60 dark:border-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {currentUser.name}
              </span>
              <button
                onClick={onSwitchRole}
                className="text-[10px] uppercase font-bold text-[#2083fe] hover:underline ml-1 cursor-pointer"
                title="Switch Staff Role"
              >
                ({currentUser.role})
              </button>
              <button
                onClick={onLogout}
                title="Sign out staff session"
                className="text-slate-400 hover:text-red-500 ml-1 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Hot Line Pill Button */}
          <a
            href="tel:16263"
            title="Bangladesh Health Hotline"
            className="medico-blue-btn hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-sm cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>HOT LINE: 16263</span>
          </a>

          {/* Action button based on role */}
          {currentUser?.role === "doctor" ? (
            <button
              onClick={onSwitchRole}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
              title="Switch to Receptionist view"
            >
              <UserCheck className="w-4 h-4" />
              <span className="hidden sm:inline">Role: Doctor</span>
            </button>
          ) : (
            <button
              onClick={() => {
                if (onOpenIntake) {
                  onOpenIntake();
                } else {
                  scrollToSection("patient-demographics");
                }
              }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">+ Intake Triage</span>
            </button>
          )}

        </div>

      </div>
    </header>
  );
}
