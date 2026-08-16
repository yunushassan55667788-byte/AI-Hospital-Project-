import React, { useState, useEffect } from "react";
import { User, Patient, AIResult, DashboardData, Department } from "./types.js";
import Disclaimer from "./components/Disclaimer.jsx";
import ReportCard from "./components/ReportCard.jsx";
import TriageForm from "./components/TriageForm.jsx";
import LiveEKGMonitor from "./components/LiveEKGMonitor.jsx";
import MedicoNavbar from "./components/MedicoNavbar.jsx";
import MedicoHero from "./components/MedicoHero.jsx";
import MedicoServices from "./components/MedicoServices.jsx";
import MedicoAvailableDoctors from "./components/MedicoAvailableDoctors.jsx";
import FullIntakeSection from "./components/FullIntakeSection.jsx";
import DoctorClinicalWorkstation from "./components/DoctorClinicalWorkstation.jsx";
import MedicoFooter from "./components/MedicoFooter.jsx";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity,
  UserCheck,
  Plus,
  Search,
  Users,
  AlertTriangle,
  Clock,
  Heart,
  Thermometer,
  RotateCw,
  LogOut,
  Moon,
  Sun,
  ShieldCheck,
  ArrowRight,
  Filter,
  CheckCircle,
  TrendingUp,
  FileText,
  Printer,
  ChevronRight,
  X,
  ClipboardList,
  Sparkles,
  PhoneCall,
  Bed,
  CheckCircle2,
  Trash2,
  Lock,
} from "lucide-react";

// Framer Motion staggered animation configurations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 14 }
  },
};

export default function App() {
  // Authentication & Session (Defaults to active Attending Clinician for immediate experience)
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem("clinical_triage_user");
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      id: "user_doc_1",
      name: "Prof. Dr. Abdul Momen",
      role: "doctor",
      username: "doctor"
    };
  });
  
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [authError, setAuthError] = useState("");

  // Theme (Dark Mode)
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem("clinical_triage_dark_mode");
      return saved === "true";
    } catch {
      return false;
    }
  });

  // App States
  const [patients, setPatients] = useState<Patient[]>([]);
  const [activeQueue, setActiveQueue] = useState<Patient[]>([]);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  
  // Searching & Filtering
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");

  // Selection & Detail Modals
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [patientHistory, setPatientHistory] = useState<any[]>([]);
  const [patientAIResult, setPatientAIResult] = useState<AIResult | null>(null);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showTriageForm, setShowTriageForm] = useState(false);
  const [showReportCard, setShowReportCard] = useState<Patient | null>(null);
  const [isEditingPatient, setIsEditingPatient] = useState<Patient | null>(null);

  // Transferring department state
  const [transferingPatient, setTransferingPatient] = useState<string | null>(null);

  // Auto-Refresh
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Notifications
  const [toasts, setToasts] = useState<{ id: string; message: string; type: "info" | "success" | "warning" }[]>([]);

  // Print Sandbox helpers
  const [printModalInfo, setPrintModalInfo] = useState<{ isOpen: boolean; type: "queue" | "report"; patientId?: string } | null>(null);

  const isIframe = () => {
    try {
      return window.self !== window.top;
    } catch (e) {
      return true;
    }
  };

  // Toggle Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("clinical_triage_dark_mode", darkMode.toString());
  }, [darkMode]);

  // Persist Current User
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("clinical_triage_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("clinical_triage_user");
    }
  }, [currentUser]);

  // Fetch Dashboard and Patients
  const fetchAllData = async () => {
    try {
      const qRes = await fetch("/api/queue/list");
      const qData = await qRes.json();
      if (qData.success) {
        setActiveQueue(qData.queue);
      }

      const pRes = await fetch("/api/patient/list");
      const pData = await pRes.json();
      if (pData.success) {
        setPatients(pData.patients);
      }

      const dRes = await fetch("/api/dashboard");
      const dData = await dRes.json();
      if (dData.success) {
        setDashboardData(dData);
      }
    } catch (e) {
      console.error("Failed to fetch fresh clinical state", e);
    }
  };

  // Run initial data fetch and intervals for Auto Refresh
  useEffect(() => {
    fetchAllData();
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (autoRefresh) {
      interval = setInterval(() => {
        fetchAllData();
      }, 10000); // 10s auto sync
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoRefresh]);

  // Toast notification engine
  const addToast = (message: string, type: "info" | "success" | "warning" = "info") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Handle Logins
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setCurrentUser(data.user);
        setShowAuthModal(false);
        addToast(`Welcome, ${data.user.name}`, "success");
      } else {
        setAuthError(data.error || "Authentication failed");
      }
    } catch (err) {
      setAuthError("Network server error.");
    }
  };

  const handleSwitchRole = () => {
    if (!currentUser || currentUser.role === "doctor") {
      const newU: User = { id: "user_recep", name: "Nusrat Jahan", role: "receptionist", username: "reception" };
      setCurrentUser(newU);
      addToast("Switched role to Receptionist (Nusrat Jahan)", "info");
    } else {
      const newU: User = { id: "user_doc_1", name: "Prof. Dr. Abdul Momen", role: "doctor", username: "doctor" };
      setCurrentUser(newU);
      addToast("Switched role to Attending Doctor (Prof. Dr. Abdul Momen)", "info");
    }
  };

  const scrollToPatientDemographics = () => {
    const el = document.getElementById("patient-demographics");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Quick Intake from Medico Demographics & Rapid Intake
  const handleQuickIntakeSubmit = async (data: {
    fullName: string;
    age?: number;
    gender?: string;
    contact: string;
    department: string;
    urgencyLevel: string;
    symptoms: string;
  }) => {
    const vitalsByUrgency: Record<string, { bp: string; hr: number; spo2: number; rr: number; temp: number; pain: number }> = {
      Critical: { bp: "185/115", hr: 132, spo2: 89, rr: 28, temp: 39.1, pain: 9 },
      High: { bp: "148/95", hr: 104, spo2: 94, rr: 22, temp: 38.2, pain: 7 },
      Medium: { bp: "130/85", hr: 88, spo2: 97, rr: 18, temp: 37.4, pain: 4 },
      Low: { bp: "120/80", hr: 74, spo2: 99, rr: 15, temp: 36.8, pain: 2 },
    };

    const vitals = vitalsByUrgency[data.urgencyLevel] || vitalsByUrgency.Medium;

    const payload = {
      fullName: data.fullName,
      age: data.age || 42,
      gender: data.gender || "Male",
      bloodPressure: vitals.bp,
      heartRate: vitals.hr,
      bodyTemperature: vitals.temp,
      oxygenSaturation: vitals.spo2,
      respiratoryRate: vitals.rr,
      painLevel: vitals.pain,
      symptoms: data.symptoms,
      durationOfSymptoms: "Acute onset (< 2 hours)",
      medicalHistory: "Documented in quick triage record",
      currentMedicines: "None reported",
      allergies: "NKDA",
      emergencyContact: data.contact,
    };

    const res = await fetch("/api/patient/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const resData = await res.json();
    if (resData.success) {
      addToast(`Patient ${data.fullName} admitted & evaluated into triage queue!`, "success");
      await fetchAllData();
      if (resData.patient) {
        setSelectedPatient(resData.patient);
      }
      // Smooth scroll down to triage dashboard
      const el = document.getElementById("triage-dashboard");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      throw new Error(resData.error || "Failed to admit patient");
    }
  };

  // Submit Patient Registration Form (Modal)
  const handleAddPatientSubmit = async (formData: any) => {
    try {
      const res = await fetch("/api/patient/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        addToast(`Patient ${formData.fullName} triaged successfully!`, "success");
        setShowTriageForm(false);
        fetchAllData();
        
        if (data.patient) {
          setSelectedPatient(data.patient);
          setPatientAIResult(data.triage);
          setShowReportCard(data.patient);
        }
      } else {
        addToast(data.error || "Failed to register patient", "warning");
      }
    } catch (e) {
      addToast("Failed to triage. Server disconnected.", "warning");
    }
  };

  // Call Next Patient (Doctors only)
  const handleCallNextPatient = async () => {
    if (activeQueue.length === 0) {
      addToast("No patients currently waiting in the priority queue.", "warning");
      return;
    }

    const nextPatient = activeQueue[0];

    try {
      const res = await fetch("/api/queue/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: nextPatient.id,
          status: "called",
          operator: currentUser?.name || "Doctor",
        }),
      });
      const data = await res.json();
      if (data.success) {
        addToast(`Now Calling: Patient ${nextPatient.fullName} to examination room!`, "success");
        setSelectedPatient(nextPatient);
        fetchAllData();
      }
    } catch (e) {
      addToast("Connection error", "warning");
    }
  };

  // Complete Treatment
  const handleMarkComplete = async (patientId: string) => {
    try {
      const res = await fetch("/api/queue/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          status: "complete",
          operator: currentUser?.name || "Doctor",
        }),
      });
      const data = await res.json();
      if (data.success) {
        addToast("Patient treatment cycle marked complete", "success");
        fetchAllData();
        if (selectedPatient?.id === patientId) {
          setSelectedPatient(null);
        }
      }
    } catch (e) {
      addToast("Failed to complete patient cycle", "warning");
    }
  };

  // Transfer Patient Department
  const handleTransferPatient = async (patientId: string, department: string) => {
    try {
      const res = await fetch("/api/queue/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          status: "transferred",
          department,
          operator: currentUser?.name || "Doctor",
        }),
      });
      const data = await res.json();
      if (data.success) {
        addToast(`Patient successfully transferred to ${department}`, "success");
        setTransferingPatient(null);
        fetchAllData();
        if (selectedPatient?.id === patientId) {
          setSelectedPatient(null);
        }
      }
    } catch (e) {
      addToast("Failed to transfer patient", "warning");
    }
  };

  // Re-run AI Triage Analysis
  const handleReAnalyze = async (patientId: string) => {
    addToast("Initiating Gemini clinical re-evaluation...", "info");
    try {
      const res = await fetch("/api/triage/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: patientId }),
      });
      const data = await res.json();
      if (data.success) {
        addToast(`Re-triage complete! Updated Priority: ${data.patient.priorityScore}`, "success");
        fetchAllData();
        if (selectedPatient?.id === patientId) {
          setSelectedPatient(data.patient);
          setPatientAIResult(data.triage);
        }
      } else {
        addToast("Failed to re-triage patient", "warning");
      }
    } catch (e) {
      addToast("Server connection error during re-triage", "warning");
    }
  };

  // Open Patient Action History Modal
  const handleOpenHistory = async (patient: Patient) => {
    setSelectedPatient(patient);
    try {
      const hRes = await fetch(`/api/patient/history?id=${patient.id}`);
      const hData = await hRes.json();
      if (hData.success) {
        setPatientHistory(hData.history);
      }

      const aRes = await fetch(`/api/triage/result?id=${patient.id}`);
      const aData = await aRes.json();
      if (aData.success) {
        setPatientAIResult(aData.result);
      }
    } catch (e) {
      console.error("Failed to load patient history", e);
    }
    setShowHistoryModal(true);
  };

  // View Printable Report Card
  const handleViewReport = async (patient: Patient) => {
    setSelectedPatient(patient);
    try {
      const aRes = await fetch(`/api/triage/result?id=${patient.id}`);
      const aData = await aRes.json();
      if (aData.success) {
        setPatientAIResult(aData.result);
      } else {
        setPatientAIResult(null);
      }
    } catch (e) {
      setPatientAIResult(null);
    }
    setShowReportCard(patient);
  };

  // Print Report Handler
  const handlePrintReport = (patientId: string) => {
    if (isIframe()) {
      setPrintModalInfo({ isOpen: true, type: "report", patientId });
    } else {
      window.print();
    }
  };

  // Colors mapping for Urgency
  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "Critical":
        return "bg-rose-600 text-white";
      case "High":
        return "bg-amber-500 text-white";
      case "Medium":
        return "bg-yellow-400 text-slate-900";
      default:
        return "bg-emerald-500 text-white";
    }
  };

  const getUrgencyBorder = (urgency: string) => {
    switch (urgency) {
      case "Critical":
        return "border-l-4 border-rose-600";
      case "High":
        return "border-l-4 border-amber-500";
      case "Medium":
        return "border-l-4 border-yellow-400";
      default:
        return "border-l-4 border-emerald-500";
    }
  };

  const getUrgencyRowBg = (urgency: string) => {
    switch (urgency) {
      case "Critical":
        return "bg-rose-50/60 dark:bg-rose-950/20";
      case "High":
        return "bg-amber-50/40 dark:bg-amber-950/15";
      default:
        return "bg-white dark:bg-slate-900";
    }
  };

  // Filters search input & dropdown matching
  const filteredQueue = activeQueue.filter((p) => {
    const matchesSearch =
      p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.symptoms.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDept = departmentFilter === "All" || p.department === departmentFilter;
    return matchesSearch && matchesDept;
  });

  // Selected telemetry patient (defaults to selectedPatient or first in filtered queue)
  const telemetryPatient = selectedPatient || filteredQueue[0] || patients[0] || null;

  const allFilteredPatients = patients.filter((p) => {
    return p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || p.id.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const completedPatients = patients.filter((p) => p.status === "complete" || p.status === "transferred");

  return (
    <div className="min-h-screen bg-[#FDFEFE] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors flex flex-col justify-between selection:bg-blue-500 selection:text-white">
      
      {/* Toast Alert Notifications */}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 print:hidden max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-3.5 rounded-xl shadow-lg border text-xs font-medium flex items-center justify-between gap-3 animate-slide-in pointer-events-auto ${
              toast.type === "success"
                ? "bg-emerald-50 text-emerald-900 border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-200 dark:border-emerald-800"
                : toast.type === "warning"
                ? "bg-rose-50 text-rose-900 border-rose-200 dark:bg-rose-950/80 dark:text-rose-200 dark:border-rose-800"
                : "bg-blue-50 text-blue-900 border-blue-200 dark:bg-slate-900 dark:text-blue-200 dark:border-slate-800"
            }`}
          >
            <p>{toast.message}</p>
            <button onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))} className="text-slate-400 hover:text-slate-600">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* 1. Medico Top Navbar */}
      <MedicoNavbar
        currentUser={currentUser}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onOpenIntake={scrollToPatientDemographics}
        onSwitchRole={handleSwitchRole}
      />

      {/* Main Content: Doctor View vs Receptionist View */}
      {currentUser?.role === "doctor" ? (
        <div id="doctor-workstation">
          <DoctorClinicalWorkstation
            currentUser={currentUser}
            patients={patients}
            activeQueue={activeQueue}
            completedPatients={completedPatients}
            onCallPatient={(p) => {
              handleCallNextPatient();
              setSelectedPatient(p);
            }}
            onViewReport={(p) => handleViewReport(p)}
            onDischargePatient={(id) => handleMarkComplete(id)}
            onOpenHistory={(p) => handleOpenHistory(p)}
            onRefresh={() => fetchAllData()}
            autoRefresh={autoRefresh}
            onToggleAutoRefresh={() => {
              setAutoRefresh(!autoRefresh);
              addToast(autoRefresh ? "Auto refresh disabled" : "Auto refresh enabled", "info");
            }}
            onSwitchRole={handleSwitchRole}
          />
        </div>
      ) : (
        <>
          {/* 2. Medico Hero Section */}
          <MedicoHero
            onOpenIntake={scrollToPatientDemographics}
            onScrollToQueue={() => {
              const el = document.getElementById("triage-dashboard");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          />

          {/* 3. 1. Patient Demographics & Full Clinical Intake Section */}
          <FullIntakeSection
            onSubmit={handleAddPatientSubmit}
            onScrollToQueue={() => {
              const el = document.getElementById("triage-dashboard");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          />

          {/* 4. Available Doctors (On-Duty Clinicians for Instant Patient Routing) */}
          <section className="py-8 bg-slate-50/50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <MedicoAvailableDoctors
                onPageDoctor={(doc) => addToast(`Paged ${doc} to reception desk`, "info")}
                onFilterByDepartment={(dept) => setDepartmentFilter(dept)}
              />
            </div>
          </section>

          {/* 5. Medico Services (AI Stratification & Clinical Capabilities) */}
          <MedicoServices />

          {/* 6. Full Clinical Command Center & Triage Queue Suite */}
          <section id="triage-dashboard" className="py-16 bg-slate-50/70 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          
          {/* Dashboard Header Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-xs font-mono font-bold tracking-widest text-[#2083fe] uppercase">
                  Live Algorithmic Max-Heap Feed
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-serif-heading">
                Emergency Triage &amp; Telemetry Command Center
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Patients dynamically ordered by continuous clinical risk score, vitals stability, and organ distress.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Auto Sync Toggle */}
              <button
                onClick={() => {
                  setAutoRefresh(!autoRefresh);
                  addToast(autoRefresh ? "Auto refresh disabled" : "Auto refresh enabled", "info");
                }}
                className={`flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer transition-all border ${
                  autoRefresh
                    ? "bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800 text-[#2083fe]"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500"
                }`}
              >
                <RotateCw className={`w-3.5 h-3.5 ${autoRefresh ? "animate-spin" : ""}`} />
                <span>{autoRefresh ? "10s Live Sync" : "Sync Paused"}</span>
              </button>

              {/* Call Next Button (Doctors) */}
              {currentUser?.role === "doctor" && (
                <button
                  onClick={handleCallNextPatient}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-sm transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call Next Heap (P1)</span>
                </button>
              )}

              {/* Add Patient / Scroll to Intake Button */}
              <button
                onClick={scrollToPatientDemographics}
                className="medico-blue-btn text-xs font-bold px-4 py-2 rounded-xl shadow-sm transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <Plus className="w-3.5 h-3.5 stroke-[3]" />
                <span>New Patient Intake</span>
              </button>
            </div>
          </div>

          {/* Acuity Top Statistics Summary Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <motion.div
              variants={cardVariants}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex items-center justify-between"
            >
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest block">Total Registered</span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-none">
                  {(dashboardData?.stats.totalPatients || patients.length || 0).toString().padStart(2, '0')}
                </h3>
                <p className="text-[9px] text-slate-400 font-mono">ACTIVE CLINICAL LOGS</p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center text-[#2083fe]">
                <Users className="w-5 h-5" />
              </div>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-rose-100 dark:border-rose-950/40 shadow-xs flex items-center justify-between"
            >
              <div className="space-y-1">
                <span className="text-[10px] text-rose-600 font-extrabold uppercase tracking-widest block flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                  Critical Level 1
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-rose-600 dark:text-rose-400 leading-none">
                  {(dashboardData?.stats.criticalPatients || 0).toString().padStart(2, '0')}
                </h3>
                <p className="text-[9px] text-rose-500/80 font-mono">IMMEDIATE ATTENTION</p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-950/60 flex items-center justify-center text-rose-600">
                <Activity className="w-5 h-5 animate-pulse" />
              </div>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-amber-100 dark:border-amber-950/40 shadow-xs flex items-center justify-between"
            >
              <div className="space-y-1">
                <span className="text-[10px] text-amber-600 font-extrabold uppercase tracking-widest block">Waiting in Queue</span>
                <h3 className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400 leading-none">
                  {(dashboardData?.stats.waitingPatients || activeQueue.length || 0).toString().padStart(2, '0')}
                </h3>
                <p className="text-[9px] text-amber-500/80 font-mono">HEAP SORTED</p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center text-amber-600">
                <Clock className="w-5 h-5" />
              </div>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex items-center justify-between"
            >
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest block">Mean Wait Time</span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-none">
                  {dashboardData?.stats.averageWaitTimeMinutes || "14"} <span className="text-sm font-semibold text-slate-400">min</span>
                </h3>
                <p className="text-[9px] text-slate-400 font-mono">TARGET: &lt; 20 MINS</p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center text-[#2083fe]">
                <Heart className="w-5 h-5" />
              </div>
            </motion.div>
          </motion.div>

          {/* Main 2-Column Clinical Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left 2 Cols: Triage Queue Table & Patient List */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Search and Filters bar */}
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search client, ID, symptoms..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#2083fe]"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Filter className="w-4 h-4 text-slate-400 shrink-0" />
                  <select
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                    className="w-full sm:w-auto bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#2083fe]"
                  >
                    <option value="All">All Departments</option>
                    <option value="Emergency">Emergency</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="ICU">ICU</option>
                  </select>
                </div>
              </div>

              {/* Priority Queue Container */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs overflow-hidden">
                <div className="p-4 bg-slate-50/80 dark:bg-slate-900/90 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ClipboardList className="w-4 h-4 text-[#2083fe]" />
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm font-serif-heading">
                      Active Priority Heap Queue ({filteredQueue.length} Clients)
                    </h3>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">
                    Click any client to sync telemetry
                  </span>
                </div>

                {filteredQueue.length === 0 ? (
                  <div className="p-12 text-center text-slate-400">
                    <CheckCircle className="w-10 h-10 mx-auto text-emerald-500 mb-2 opacity-80" />
                    <p className="font-bold text-slate-700 dark:text-slate-300 text-sm font-serif-heading">No Waiting Patients</p>
                    <p className="text-xs mt-1">All triage clients have been admitted or discharged.</p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 overflow-x-auto">
                    {filteredQueue.map((patient, index) => {
                      const isSelected = telemetryPatient?.id === patient.id;
                      return (
                        <div
                          key={patient.id}
                          onClick={() => {
                            setSelectedPatient(patient);
                            addToast(`Selected client: ${patient.fullName}`, "info");
                          }}
                          className={`p-4 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                            isSelected
                              ? "bg-blue-50/80 dark:bg-blue-950/40 ring-1 ring-[#2083fe]"
                              : getUrgencyRowBg(patient.urgency)
                          } hover:bg-blue-50/40 dark:hover:bg-blue-950/20`}
                        >
                          {/* Rank, Patient & Vitals */}
                          <div className="flex items-start gap-3.5">
                            {/* Heap Rank Badge */}
                            <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                              index === 0 ? "bg-red-600 text-white shadow-xs animate-pulse" : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono"
                            }`}>
                              #{index + 1}
                            </div>

                            <div className="space-y-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h4 className="font-bold text-slate-900 dark:text-white text-sm font-serif-heading">
                                  {patient.fullName}
                                </h4>
                                <span className="text-[10px] text-slate-400 font-mono">
                                  ({patient.age}y, {patient.gender})
                                </span>
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${getUrgencyColor(patient.urgency)}`}>
                                  {patient.urgency}
                                </span>
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100/70 dark:bg-blue-950 text-[#2083fe] border border-blue-200/60 dark:border-blue-900">
                                  {patient.department}
                                </span>
                              </div>

                              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-1">
                                <strong className="font-semibold text-slate-700 dark:text-slate-200">Symptoms:</strong> {patient.symptoms}
                              </p>

                              {/* Vitals Ribbon */}
                              <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500 dark:text-slate-400 flex-wrap pt-0.5">
                                <span>HR: <strong className="text-slate-800 dark:text-slate-200">{patient.heartRate} bpm</strong></span>
                                <span>•</span>
                                <span>BP: <strong className="text-slate-800 dark:text-slate-200">{patient.bloodPressure}</strong></span>
                                <span>•</span>
                                <span>SpO2: <strong className="text-slate-800 dark:text-slate-200">{patient.oxygenSaturation}%</strong></span>
                                <span>•</span>
                                <span>Pain: <strong className="text-rose-500 font-bold">{patient.painLevel}/10</strong></span>
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleViewReport(patient);
                              }}
                              title="View AI Diagnostic Report Card"
                              className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-[#2083fe] hover:border-[#2083fe] transition-all cursor-pointer flex items-center gap-1 shadow-2xs"
                            >
                              <FileText className="w-3.5 h-3.5 text-[#2083fe]" />
                              <span>AI Report</span>
                            </button>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenHistory(patient);
                              }}
                              title="View Access History"
                              className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-[#2083fe] transition-all cursor-pointer"
                            >
                              Logs
                            </button>

                            {currentUser?.role === "doctor" && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleMarkComplete(patient.id);
                                }}
                                title="Discharge / Complete Treatment"
                                className="px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white transition-all cursor-pointer flex items-center gap-1"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Discharge</span>
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* All Registered Patients Archive */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs overflow-hidden">
                <div className="p-4 bg-slate-50/80 dark:bg-slate-900/90 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm font-serif-heading">
                    All Hospital Patient Directory ({allFilteredPatients.length})
                  </h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 dark:bg-slate-800/60 text-[10px] uppercase font-mono text-slate-400 border-b border-slate-100 dark:border-slate-800">
                      <tr>
                        <th className="p-3">Client Name</th>
                        <th className="p-3">Dept</th>
                        <th className="p-3">Priority</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {allFilteredPatients.map((p) => (
                        <tr
                          key={p.id}
                          onClick={() => {
                            setSelectedPatient(p);
                            addToast(`Synced live telemetry to ${p.fullName}`, "info");
                          }}
                          className={`cursor-pointer transition-colors ${
                            telemetryPatient?.id === p.id ? "bg-blue-50 dark:bg-blue-950/40" : "hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                          }`}
                        >
                          <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">
                            {p.fullName} <span className="text-[10px] text-slate-400 font-mono">({p.id})</span>
                          </td>
                          <td className="p-3 text-slate-600 dark:text-slate-400">{p.department}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${getUrgencyColor(p.urgency)}`}>
                              {p.urgency}
                            </span>
                          </td>
                          <td className="p-3">
                            <span className="capitalize font-mono text-[11px] text-slate-600 dark:text-slate-400">
                              {p.status}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleViewReport(p);
                              }}
                              className="text-[#2083fe] hover:underline font-bold text-xs inline-flex items-center gap-1"
                            >
                              Report <ChevronRight className="w-3 h-3" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            {/* Right 1 Col: Live EKG CRT Telemetry Monitor & Capacity Analytics */}
            <div className="space-y-6">
              
              {/* Live EKG CRT Telemetry Monitor (Updates immediately with clicked client!) */}
              <div className="sticky top-20">
                <LiveEKGMonitor selectedPatient={telemetryPatient} />

                {/* Selected Patient Diagnostic Card */}
                {telemetryPatient && (
                  <div className="mt-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-xs">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2083fe]">
                        Selected Client Monitor
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${getUrgencyColor(telemetryPatient.urgency)}`}>
                        {telemetryPatient.urgency} Priority
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 dark:text-white font-serif-heading">
                      {telemetryPatient.fullName}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {telemetryPatient.symptoms}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                      <button
                        onClick={() => handleReAnalyze(telemetryPatient.id)}
                        className="text-[#2083fe] hover:underline font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" /> Re-Triage AI
                      </button>

                      <button
                        onClick={() => handleViewReport(telemetryPatient)}
                        className="bg-[#2083fe] text-white px-3 py-1.5 rounded-lg font-bold text-xs hover:bg-blue-600 cursor-pointer"
                      >
                        Full Diagnostic
                      </button>
                    </div>
                  </div>
                )}

                {/* Department Bed Load Gauge */}
                <div className="mt-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-xs">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2 font-serif-heading">
                    <Activity className="w-3.5 h-3.5 text-[#2083fe]" />
                    Wing Capacity &amp; Bed Occupancy
                  </h4>

                  <div className="space-y-3">
                    {(dashboardData?.departments || []).map((d) => (
                      <div key={d.id} className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">{d.name}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                d.activeCount > 2 ? "bg-rose-500" : d.activeCount > 0 ? "bg-[#2083fe]" : "bg-slate-200 dark:bg-slate-700"
                              }`}
                              style={{ width: `${Math.min(d.activeCount * 25, 100)}%` }}
                            />
                          </div>
                          <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-xs w-6 text-right">
                            {d.activeCount}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>
      </>
      )}

      {/* Footer */}
      <MedicoFooter />

      {/* Triage Registration Modal */}
      {showTriageForm && (
        <TriageForm
          onClose={() => setShowTriageForm(false)}
          onSubmit={handleAddPatientSubmit}
        />
      )}

      {/* AI Diagnostic Report Card Modal */}
      {showReportCard && (
        <ReportCard
          patient={showReportCard}
          aiResult={patientAIResult || undefined}
          onClose={() => setShowReportCard(null)}
          onPrint={() => handlePrintReport(showReportCard.id)}
        />
      )}

      {/* Patient History Modal */}
      {showHistoryModal && selectedPatient && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full p-6 border border-slate-100 dark:border-slate-800 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base font-serif-heading">
                  Clinical Timeline Log &amp; Vitals
                </h3>
                <p className="text-[11px] text-slate-400">Patient: {selectedPatient.fullName} (ID: {selectedPatient.id})</p>
              </div>
              <button
                onClick={() => setShowHistoryModal(false)}
                className="p-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                <div>
                  <span className="text-slate-400 block font-sans uppercase text-[9px]">BP Vitals</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{selectedPatient.bloodPressure}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-sans uppercase text-[9px]">O₂ Saturation</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{selectedPatient.oxygenSaturation}%</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-sans uppercase text-[9px]">Heart Rate</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{selectedPatient.heartRate} bpm</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-sans uppercase text-[9px]">Body Temp</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{selectedPatient.bodyTemperature}°C</span>
                </div>
              </div>

              {patientAIResult && (
                <div className="bg-blue-50/50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/60 p-4 rounded-xl">
                  <span className="text-[#2083fe] font-extrabold text-[10px] uppercase tracking-wider block mb-1">
                    Gemini AI Clinical Evaluation Logic
                  </span>
                  <p className="text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
                    <strong>Triage Reasoning:</strong> {patientAIResult.reason}
                  </p>
                </div>
              )}

              <div>
                <span className="text-slate-400 font-extrabold text-[10px] uppercase tracking-wider block mb-2">
                  Staff Access Logs
                </span>
                <div className="border-l border-slate-200 dark:border-slate-800 pl-4 ml-2 space-y-3">
                  {patientHistory.map((item) => (
                    <div key={item.id} className="text-xs">
                      <p className="text-slate-400 text-[10px] font-mono">
                        {new Date(item.timestamp).toLocaleString()} | Staff: {item.operator}
                      </p>
                      <p className="font-semibold text-slate-800 dark:text-slate-200 capitalize">{item.action}</p>
                      <p className="text-slate-500 dark:text-slate-400">{item.notes}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
              <button
                onClick={() => setShowHistoryModal(false)}
                className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs px-4 py-2 rounded-lg font-medium cursor-pointer"
              >
                Close Log
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sandbox Print Modal */}
      {printModalInfo?.isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 border border-slate-100 dark:border-slate-800 shadow-2xl text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#2083fe] mx-auto flex items-center justify-center">
              <Printer className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif-heading">
              Sandbox Print Redirect
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              To bypass iframe printer security restrictions, click below to open the printable high-res clinical report in a new tab.
            </p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => {
                  const url = `${window.location.origin}${window.location.pathname}?print=${printModalInfo.type}${printModalInfo.patientId ? '&patientId=' + printModalInfo.patientId : ''}`;
                  window.open(url, "_blank");
                  setPrintModalInfo(null);
                }}
                className="flex-1 medico-blue-btn text-xs font-bold py-2.5 rounded-xl cursor-pointer"
              >
                Open &amp; Print
              </button>
              <button
                onClick={() => setPrintModalInfo(null)}
                className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold py-2.5 rounded-xl cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
