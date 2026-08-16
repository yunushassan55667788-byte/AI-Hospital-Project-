import React, { useState } from "react";
import { Patient, AIResult, User } from "../types.js";
import {
  Stethoscope,
  PhoneCall,
  FileText,
  Activity,
  Heart,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Search,
  Filter,
  UserCheck,
  Building2,
  Printer,
  ChevronRight,
  Pill,
  Sparkles,
  Volume2,
  RotateCw,
  Eye,
  Bed,
  Send,
  X,
  Plus,
  ShieldCheck,
  Mic,
  Radio,
  ClipboardList,
} from "lucide-react";
import LiveEKGMonitor from "./LiveEKGMonitor.jsx";
import ReportCard from "./ReportCard.jsx";
import { playHospitalChime, announcePatientCall } from "../utils/sound.js";

interface DoctorClinicalWorkstationProps {
  currentUser: User | null;
  patients: Patient[];
  activeQueue: Patient[];
  completedPatients: Patient[];
  onCallPatient: (patient: Patient) => void;
  onViewReport: (patient: Patient) => void;
  onDischargePatient: (patientId: string) => void;
  onOpenHistory: (patient: Patient) => void;
  onRefresh: () => void;
  autoRefresh: boolean;
  onToggleAutoRefresh: () => void;
  onSwitchRole?: () => void;
  onLogout?: () => void;
}

export default function DoctorClinicalWorkstation({
  currentUser,
  patients,
  activeQueue,
  completedPatients,
  onCallPatient,
  onViewReport,
  onDischargePatient,
  onOpenHistory,
  onRefresh,
  autoRefresh,
  onToggleAutoRefresh,
  onSwitchRole,
  onLogout,
}: DoctorClinicalWorkstationProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [urgencyFilter, setUrgencyFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [activeTab, setActiveTab] = useState<"queue" | "telemetry" | "completed">("queue");
  const [selectedTelemetryPatient, setSelectedTelemetryPatient] = useState<Patient | null>(
    activeQueue[0] || null
  );

  // Calling & Paging Banner State
  const [activeCallingPatient, setActiveCallingPatient] = useState<Patient | null>(null);

  // Doctor Consultation & Prescription Modal
  const [consultingPatient, setConsultingPatient] = useState<Patient | null>(null);
  const [doctorNotes, setDoctorNotes] = useState("");
  const [prescriptionItems, setPrescriptionItems] = useState([
    { med: "", dose: "", freq: "", duration: "" },
  ]);
  const [disposition, setDisposition] = useState<"discharge" | "admit_ward" | "admit_icu">("discharge");
  const [consultationSaved, setConsultationSaved] = useState(false);

  // Gemini AI Report modal
  const [viewingReportPatient, setViewingReportPatient] = useState<Patient | null>(null);

  const doctorName = currentUser?.name || "Prof. Dr. Abdul Momen";

  // Handle Call Patient Action with Chime & Voice
  const handleCallPatientWithAudio = (patient: Patient) => {
    setActiveCallingPatient(patient);
    setSelectedTelemetryPatient(patient);
    onCallPatient(patient);
    announcePatientCall(patient.fullName, doctorName, "Consultation Suite 1");
  };

  // Filtered Queue
  const filteredQueue = activeQueue.filter((p) => {
    const matchesSearch =
      p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.symptoms.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesUrgency = urgencyFilter === "All" || p.urgency === urgencyFilter;
    const matchesDept = departmentFilter === "All" || p.department === departmentFilter;
    return matchesSearch && matchesUrgency && matchesDept;
  });

  const topPriorityPatient = activeQueue[0] || null;

  // Open Consultation Modal
  const handleOpenConsultation = (patient: Patient) => {
    setConsultingPatient(patient);
    setDoctorNotes(`Patient evaluated. Clinical assessment aligns with presenting complaint: ${patient.symptoms}.\nBaseline vitals reviewed (BP: ${patient.bloodPressure}, SpO2: ${patient.oxygenSaturation}%, HR: ${patient.heartRate} bpm).`);
    setPrescriptionItems([
      { med: "Tab. Clopidogrel + Aspirin", dose: "75mg", freq: "1+0+0", duration: "14 days" },
      { med: "Tab. Atorvastatin", dose: "20mg", freq: "0+0+1", duration: "30 days" },
    ]);
    setDisposition("discharge");
    setConsultationSaved(false);
  };

  const handleAddPrescriptionRow = () => {
    setPrescriptionItems([...prescriptionItems, { med: "", dose: "", freq: "", duration: "" }]);
  };

  const handleSaveConsultation = () => {
    if (!consultingPatient) return;
    setConsultationSaved(true);
    setTimeout(() => {
      onDischargePatient(consultingPatient.id);
      setConsultingPatient(null);
      setActiveCallingPatient(null);
    }, 1200);
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "Critical":
        return "bg-rose-500 text-white shadow-xs animate-pulse";
      case "High":
        return "bg-amber-500 text-white";
      case "Medium":
        return "bg-yellow-500 text-slate-900";
      default:
        return "bg-emerald-600 text-white";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/60 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      
      {/* 1. Executive Doctor Header & Suite Identity */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Doctor Info */}
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {doctorName}
                </h1>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  Cardiology &amp; Emergency Attending
                </span>
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-900">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Suite 1 • On-Duty
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Clinical Workstation • NICVD Dhaka &amp; Emergency Response Center
              </p>
            </div>
          </div>

          {/* Quick Header Actions */}
          <div className="flex items-center gap-2.5 flex-wrap">
            
            {/* Auto Refresh Toggle */}
            <button
              onClick={onToggleAutoRefresh}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all cursor-pointer ${
                autoRefresh
                  ? "bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400"
                  : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
              }`}
            >
              <RotateCw className={`w-3.5 h-3.5 ${autoRefresh ? "animate-spin" : ""}`} />
              <span>{autoRefresh ? "10s Live Sync" : "Sync Paused"}</span>
            </button>

            {/* Test PA Chime */}
            <button
              onClick={() => playHospitalChime()}
              title="Test Hospital PA System Audio Chime"
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer border border-slate-200 dark:border-slate-700"
            >
              <Volume2 className="w-3.5 h-3.5 text-blue-600" />
              <span className="hidden sm:inline">Test PA Chime</span>
            </button>

            {/* Call Next Priority Patient Button */}
            {topPriorityPatient && (
              <button
                onClick={() => handleCallPatientWithAudio(topPriorityPatient)}
                className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm shadow-emerald-600/30 flex items-center gap-2 transition-all cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call Next P1 ({topPriorityPatient.fullName})</span>
              </button>
            )}

            {/* Switch Role / Log Out */}
            {onSwitchRole && (
              <button
                onClick={onSwitchRole}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-all cursor-pointer border border-slate-200 dark:border-slate-700"
              >
                Switch Role
              </button>
            )}
            {onLogout && (
              <button
                onClick={onLogout}
                className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/80 text-rose-600 dark:text-rose-400 text-xs font-semibold transition-all cursor-pointer border border-rose-200 dark:border-rose-900 flex items-center gap-1"
                title="Log out of clinical workstation"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        
        {/* 2. Active Calling Patient Live Broadcast Banner */}
        {activeCallingPatient && (
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white p-4 sm:p-5 rounded-2xl shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in fade-in duration-300">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shrink-0 animate-pulse">
                <Radio className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
                    📢 Paging Live Broadcast
                  </span>
                  <span className="text-xs text-blue-200 font-mono">Token #{activeCallingPatient.id}</span>
                </div>
                <h3 className="text-lg font-bold mt-0.5">
                  Calling: {activeCallingPatient.fullName} ({activeCallingPatient.age}y, {activeCallingPatient.gender})
                </h3>
                <p className="text-xs text-blue-100/90">
                  {activeCallingPatient.department} • Chief Complaint: {activeCallingPatient.symptoms}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={() => onViewReport(activeCallingPatient)}
                className="px-3.5 py-2 rounded-xl bg-white text-blue-700 hover:bg-blue-50 text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Gemini Report</span>
              </button>

              <button
                onClick={() => handleOpenConsultation(activeCallingPatient)}
                className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Examine &amp; Prescribe</span>
              </button>

              <button
                onClick={() => setActiveCallingPatient(null)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                title="Dismiss Paging Banner"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* 3. Clinical Metrics & Quick Acuity Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                Waiting In Queue
              </span>
              <h4 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {activeQueue.length.toString().padStart(2, "0")}
              </h4>
              <p className="text-[10px] text-blue-600 dark:text-blue-400 font-medium">Max-Heap Prioritized</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-rose-100 dark:border-rose-950/40 shadow-xs flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-600 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
                Critical (P1)
              </span>
              <h4 className="text-2xl sm:text-3xl font-black text-rose-600 dark:text-rose-400">
                {activeQueue.filter((p) => p.urgency === "Critical").length.toString().padStart(2, "0")}
              </h4>
              <p className="text-[10px] text-rose-500 font-medium">Immediate Resuscitation</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center">
              <Activity className="w-5 h-5 animate-pulse" />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-amber-100 dark:border-amber-950/40 shadow-xs flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-600">
                High Acuity (P2)
              </span>
              <h4 className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400">
                {activeQueue.filter((p) => p.urgency === "High").length.toString().padStart(2, "0")}
              </h4>
              <p className="text-[10px] text-amber-500 font-medium">Urgent Evaluation</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-emerald-100 dark:border-emerald-950/40 shadow-xs flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600">
                Treated &amp; Discharged
              </span>
              <h4 className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">
                {completedPatients.length.toString().padStart(2, "0")}
              </h4>
              <p className="text-[10px] text-emerald-500 font-medium">Consultation Completed</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* 4. Top Priority Patient Spotlight Card */}
        {topPriorityPatient && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-rose-500/40 dark:border-rose-500/30 p-5 sm:p-6 shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-rose-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-4 py-1 rounded-bl-xl shadow-xs flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              Highest Acuity • Recommended Next
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              
              {/* Patient Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {topPriorityPatient.fullName}
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    ({topPriorityPatient.age}y, {topPriorityPatient.gender})
                  </span>
                  <span className={`text-xs font-black px-2.5 py-0.5 rounded-full uppercase ${getUrgencyColor(topPriorityPatient.urgency)}`}>
                    {topPriorityPatient.urgency} Acuity
                  </span>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    Dept: {topPriorityPatient.department}
                  </span>
                  <span className="text-xs font-bold font-mono text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 px-2.5 py-0.5 rounded-full border border-purple-200 dark:border-purple-800">
                    AI Priority Score: {topPriorityPatient.priorityScore || 95}/100
                  </span>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 max-w-3xl">
                  <strong className="text-slate-900 dark:text-white">Chief Complaint:</strong> {topPriorityPatient.symptoms}
                </p>

                {/* Vitals Highlights */}
                <div className="flex items-center gap-4 text-xs font-mono text-slate-600 dark:text-slate-300 flex-wrap pt-1">
                  <span className="bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                    BP: <strong className="text-slate-900 dark:text-white font-bold">{topPriorityPatient.bloodPressure || "185/115"}</strong>
                  </span>
                  <span className="bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                    HR: <strong className="text-slate-900 dark:text-white font-bold">{topPriorityPatient.heartRate || 128} bpm</strong>
                  </span>
                  <span className="bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                    SpO₂: <strong className="text-rose-600 dark:text-rose-400 font-bold">{topPriorityPatient.oxygenSaturation || 89}%</strong>
                  </span>
                  <span className="bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                    Pain: <strong className="text-rose-600 dark:text-rose-400 font-bold">{topPriorityPatient.painLevel || 9}/10</strong>
                  </span>
                </div>
              </div>

              {/* Action Buttons for Top Patient */}
              <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
                <button
                  onClick={() => handleCallPatientWithAudio(topPriorityPatient)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm shadow-emerald-600/30 transition-all cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call Patient to Suite 1</span>
                </button>

                <button
                  onClick={() => onViewReport(topPriorityPatient)}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm shadow-blue-600/30 transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Gemini AI Report</span>
                </button>

                <button
                  onClick={() => handleOpenConsultation(topPriorityPatient)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Stethoscope className="w-4 h-4" />
                  <span>Consult &amp; Notes</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 5. Navigation Tabs for Doctor Workspace */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setActiveTab("queue")}
              className={`pb-2 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
                activeTab === "queue"
                  ? "border-blue-600 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>Active Emergency Queue ({activeQueue.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("telemetry")}
              className={`pb-2 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
                activeTab === "telemetry"
                  ? "border-blue-600 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Live Telemetry EKG</span>
            </button>

            <button
              onClick={() => setActiveTab("completed")}
              className={`pb-2 text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
                activeTab === "completed"
                  ? "border-blue-600 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Consulted / Discharged ({completedPatients.length})</span>
            </button>
          </div>

          <button
            onClick={onRefresh}
            className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors cursor-pointer text-xs font-semibold flex items-center gap-1.5"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Refresh Data</span>
          </button>
        </div>

        {/* Tab 1: Active Triage Queue */}
        {activeTab === "queue" && (
          <div className="space-y-4">
            
            {/* Search and Filters Bar */}
            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search patient name, ID, symptoms..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto flex-wrap">
                <select
                  value={urgencyFilter}
                  onChange={(e) => setUrgencyFilter(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none"
                >
                  <option value="All">All Acuity Levels</option>
                  <option value="Critical">Critical (P1)</option>
                  <option value="High">High (P2)</option>
                  <option value="Medium">Medium (P3)</option>
                  <option value="Low">Low (P4)</option>
                </select>

                <select
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none"
                >
                  <option value="All">All Departments</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Emergency">Emergency</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Pediatrics">Pediatrics</option>
                  <option value="Orthopedics">Orthopedics</option>
                </select>
              </div>
            </div>

            {/* Queue Table */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
              {filteredQueue.length === 0 ? (
                <div className="p-12 text-center text-slate-400">
                  <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-500 mb-2 opacity-80" />
                  <p className="font-bold text-slate-700 dark:text-slate-300 text-base">No Waiting Patients in Queue</p>
                  <p className="text-xs mt-1">All clinical cases have been attended or discharged.</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredQueue.map((patient, index) => {
                    const isSelected = selectedTelemetryPatient?.id === patient.id;
                    const isCalling = activeCallingPatient?.id === patient.id;

                    return (
                      <div
                        key={patient.id}
                        onClick={() => setSelectedTelemetryPatient(patient)}
                        className={`p-4 sm:p-5 transition-all cursor-pointer flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                          isCalling
                            ? "bg-blue-50/90 dark:bg-blue-950/60 ring-2 ring-blue-500"
                            : isSelected
                            ? "bg-slate-50/90 dark:bg-slate-800/50"
                            : "hover:bg-slate-50/60 dark:hover:bg-slate-800/30"
                        }`}
                      >
                        {/* Rank, Patient Demographics & Vitals */}
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                              index === 0
                                ? "bg-rose-600 text-white shadow-xs animate-pulse"
                                : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono"
                            }`}
                          >
                            #{index + 1}
                          </div>

                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="font-bold text-slate-900 dark:text-white text-base">
                                {patient.fullName}
                              </h4>
                              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                                ({patient.age}y, {patient.gender})
                              </span>
                              <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase ${getUrgencyColor(patient.urgency)}`}>
                                {patient.urgency}
                              </span>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                                {patient.department}
                              </span>
                              {patient.status === "called" && (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200 animate-pulse">
                                  Paging Active
                                </span>
                              )}
                            </div>

                            <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-1 max-w-2xl">
                              <strong className="text-slate-800 dark:text-slate-200 font-semibold">Symptoms:</strong> {patient.symptoms}
                            </p>

                            {/* Vitals String */}
                            <div className="flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400 flex-wrap">
                              <span>BP: <strong className="text-slate-800 dark:text-slate-200">{patient.bloodPressure || "N/A"}</strong></span>
                              <span>•</span>
                              <span>HR: <strong className="text-slate-800 dark:text-slate-200">{patient.heartRate || "N/A"} bpm</strong></span>
                              <span>•</span>
                              <span>SpO₂: <strong className={patient.oxygenSaturation < 92 ? "text-rose-600 font-bold" : "text-slate-800 dark:text-slate-200"}>{patient.oxygenSaturation}%</strong></span>
                              <span>•</span>
                              <span>Pain: <strong className={patient.painLevel >= 7 ? "text-rose-600 font-bold" : "text-slate-800 dark:text-slate-200"}>{patient.painLevel}/10</strong></span>
                            </div>
                          </div>
                        </div>

                        {/* Doctor Action Buttons */}
                        <div className="flex items-center gap-2 self-end lg:self-center shrink-0 flex-wrap">
                          
                          {/* Call Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCallPatientWithAudio(patient);
                            }}
                            title="Call Patient via Voice PA & Audio Chime"
                            className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>Call</span>
                          </button>

                          {/* View Gemini Report */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onViewReport(patient);
                            }}
                            title="View Gemini AI Differential Diagnosis Report"
                            className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-300 dark:border-blue-800 text-blue-700 dark:text-blue-300 hover:bg-blue-600 hover:text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Gemini Report</span>
                          </button>

                          {/* Consult & Prescribe */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenConsultation(patient);
                            }}
                            title="Open Doctor Consultation & Prescription Modal"
                            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-800 hover:text-white dark:hover:bg-slate-700 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                          >
                            <Stethoscope className="w-3.5 h-3.5" />
                            <span>Consult</span>
                          </button>

                          {/* Discharge Shortcut */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onDischargePatient(patient.id);
                            }}
                            title="Discharge Patient Directly"
                            className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-rose-600 text-xs font-semibold transition-colors cursor-pointer"
                          >
                            Discharge
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Live Telemetry & EKG Oscilloscope */}
        {activeTab === "telemetry" && (
          <div className="space-y-6">
            {selectedTelemetryPatient ? (
              <LiveEKGMonitor selectedPatient={selectedTelemetryPatient} />
            ) : (
              <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-400">
                <Activity className="w-12 h-12 mx-auto text-blue-500 mb-2 opacity-80" />
                <p className="font-bold text-slate-700 dark:text-slate-300">Select a patient from the queue to start live telemetry</p>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Completed / Discharged Patients History */}
        {activeTab === "completed" && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden p-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Completed Consultation &amp; Discharge Records ({completedPatients.length})
            </h3>

            {completedPatients.length === 0 ? (
              <div className="p-8 text-center text-slate-400">
                <p className="text-sm">No discharged patients recorded in this shift yet.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {completedPatients.map((p) => (
                  <div key={p.id} className="py-4 flex items-center justify-between gap-4 flex-wrap">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900 dark:text-white text-sm">{p.fullName}</h4>
                        <span className="text-xs text-slate-400">({p.age}y, {p.gender})</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                          Discharged / Completed
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">Complaint: {p.symptoms}</p>
                    </div>

                    <button
                      onClick={() => onViewReport(p)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-blue-600 hover:bg-blue-50 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>View Final Report</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 6. Doctor Consultation & Prescription Modal */}
      {consultingPatient && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-3xl w-full p-6 md:p-8 border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Attending Physician Consultation &amp; Rx
                  </h3>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Patient: <strong className="text-slate-800 dark:text-slate-200">{consultingPatient.fullName}</strong> ({consultingPatient.age}y, {consultingPatient.gender}) • ID #{consultingPatient.id}
                </p>
              </div>

              <button
                onClick={() => setConsultingPatient(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Summary of Vitals & History */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Blood Pressure</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 font-mono">{consultingPatient.bloodPressure || "185/115"}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Heart Rate</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 font-mono">{consultingPatient.heartRate || 128} bpm</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">SpO₂ Saturation</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 font-mono">{consultingPatient.oxygenSaturation || 89}%</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Pain Index</span>
                <span className="font-bold text-rose-600 font-mono">{consultingPatient.painLevel || 9}/10</span>
              </div>
            </div>

            {/* Doctor Clinical Notes */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                Attending Doctor Clinical Findings &amp; Assessment:
              </label>
              <textarea
                rows={4}
                value={doctorNotes}
                onChange={(e) => setDoctorNotes(e.target.value)}
                placeholder="Enter clinical examination observations, confirmed diagnosis, and plan..."
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 text-xs text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none leading-relaxed"
              />
            </div>

            {/* Prescriptions (Rx) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Pill className="w-4 h-4 text-emerald-600" />
                  Prescribed Medications (Rx):
                </label>
                <button
                  type="button"
                  onClick={handleAddPrescriptionRow}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Medicine
                </button>
              </div>

              <div className="space-y-2">
                {prescriptionItems.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-2">
                    <input
                      type="text"
                      placeholder="Medicine name (e.g. Tab. Clopidogrel)"
                      value={item.med}
                      onChange={(e) => {
                        const next = [...prescriptionItems];
                        next[idx].med = e.target.value;
                        setPrescriptionItems(next);
                      }}
                      className="col-span-5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Dose (75mg)"
                      value={item.dose}
                      onChange={(e) => {
                        const next = [...prescriptionItems];
                        next[idx].dose = e.target.value;
                        setPrescriptionItems(next);
                      }}
                      className="col-span-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Freq (1+0+1)"
                      value={item.freq}
                      onChange={(e) => {
                        const next = [...prescriptionItems];
                        next[idx].freq = e.target.value;
                        setPrescriptionItems(next);
                      }}
                      className="col-span-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Duration (14d)"
                      value={item.duration}
                      onChange={(e) => {
                        const next = [...prescriptionItems];
                        next[idx].duration = e.target.value;
                        setPrescriptionItems(next);
                      }}
                      className="col-span-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Clinical Disposition */}
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                Clinical Disposition / Patient Routing:
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setDisposition("discharge")}
                  className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    disposition === "discharge"
                      ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-500"
                      : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Discharge Home</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDisposition("admit_ward")}
                  className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    disposition === "admit_ward"
                      ? "bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-700 dark:text-blue-300 ring-1 ring-blue-500"
                      : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600"
                  }`}
                >
                  <Bed className="w-4 h-4" />
                  <span>Admit to CCU/Ward</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDisposition("admit_icu")}
                  className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    disposition === "admit_icu"
                      ? "bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-700 dark:text-rose-300 ring-1 ring-rose-500"
                      : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600"
                  }`}
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>Emergency ICU/Cath</span>
                </button>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Rx Slip</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setConsultingPatient(null)}
                  className="px-4 py-2 rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleSaveConsultation}
                  disabled={consultationSaved}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/30 flex items-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                >
                  {consultationSaved ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Saved &amp; Updated!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Complete &amp; Discharge</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
