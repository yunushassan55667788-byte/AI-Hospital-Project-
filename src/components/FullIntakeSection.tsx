import React, { useState } from "react";
import {
  User,
  Heart,
  Activity,
  ClipboardList,
  Send,
  Loader2,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Eye,
  ArrowDownCircle,
  Building2,
  Thermometer,
  Wind,
  Zap,
} from "lucide-react";

interface FullIntakeSectionProps {
  onSubmit: (formData: any) => Promise<void>;
  onScrollToQueue?: () => void;
  onOpenReportForPatient?: (patientId: string) => void;
}

const INITIAL_FORM_STATE = {
  fullName: "",
  age: "",
  gender: "Male",
  weight: "",
  height: "",
  bloodPressure: "",
  heartRate: "",
  bodyTemperature: "",
  oxygenSaturation: "",
  respiratoryRate: "",
  painLevel: 0,
  department: "Emergency",
  symptoms: "",
  durationOfSymptoms: "",
  medicalHistory: "",
  currentMedicines: "",
  allergies: "",
  emergencyContact: "",
};

export default function FullIntakeSection({
  onSubmit,
  onScrollToQueue,
}: FullIntakeSectionProps) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [lastAdmittedName, setLastAdmittedName] = useState<string | null>(null);

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setLastAdmittedName(null);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "painLevel" ? (value === "" ? 0 : parseInt(value) || 0) : value,
    }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.age || !formData.symptoms.trim()) {
      alert("Please fill out Patient Full Name, Age, and Chief Presenting Symptoms.");
      return;
    }

    setLoading(true);
    const textCycles = [
      "Securing patient clinical identification...",
      "Analyzing multi-parameter vitals & hypoxia index...",
      "Executing Gemini Clinical AI risk evaluation...",
      "Computing Emergency Severity Index (ESI)...",
      "Injecting record into live Max-Heap priority queue...",
    ];

    let cycleIdx = 0;
    setLoadingText(textCycles[0]);
    const interval = setInterval(() => {
      cycleIdx = (cycleIdx + 1) % textCycles.length;
      setLoadingText(textCycles[cycleIdx]);
    }, 900);

    try {
      const patientName = formData.fullName;
      await onSubmit(formData);
      setLastAdmittedName(patientName);
      // Clean form for next patient
      setFormData(INITIAL_FORM_STATE);
    } catch (err) {
      console.error("Intake submission error:", err);
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  // Calculate BMI if weight and height exist
  const weightNum = parseFloat(formData.weight);
  const heightNum = parseFloat(formData.height);
  const bmi =
    weightNum > 0 && heightNum > 0
      ? (weightNum / Math.pow(heightNum / 100, 2)).toFixed(1)
      : null;

  // Pain severity descriptor
  const getPainDescriptor = (val: number) => {
    if (!val || val === 0) return { label: "No Pain (0)", color: "text-slate-400" };
    if (val <= 3) return { label: "Mild (1-3)", color: "text-emerald-400" };
    if (val <= 6) return { label: "Moderate (4-6)", color: "text-yellow-400" };
    if (val <= 8) return { label: "Severe (7-8)", color: "text-amber-400" };
    return { label: "Critical / Excruciating (9-10)", color: "text-rose-400" };
  };

  const painInfo = getPainDescriptor(formData.painLevel);

  return (
    <section
      id="patient-demographics"
      className="py-16 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white relative overflow-hidden border-y border-slate-800"
    >
      {/* Background visual accents */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
              <Activity className="w-3.5 h-3.5" />
              <span>Full Clinical Intake &amp; Triage Engine</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight font-serif-heading">
              1. Patient Demographics &amp; Comprehensive Clinical Triage
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-3xl">
              Complete patient registration, multi-parameter vital baseline assessment, subjective comorbidity profiles, and instant AI-driven prioritization into the hospital's active Max-Heap emergency queue.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              className="px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Form</span>
            </button>
          </div>
        </div>

        {/* Success Banner if Patient Was Admitted */}
        {lastAdmittedName && (
          <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in fade-in duration-300">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-emerald-200">
                  Patient Successfully Evaluated &amp; Prioritized
                </h4>
                <p className="text-xs text-emerald-300/90">
                  <strong className="text-white">{lastAdmittedName}</strong> has been stratified by Gemini AI and dynamically placed in the active Max-Heap emergency queue.
                </p>
              </div>
            </div>

            {onScrollToQueue && (
              <button
                type="button"
                onClick={onScrollToQueue}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-sm flex items-center gap-2 cursor-pointer transition-colors shrink-0"
              >
                <ArrowDownCircle className="w-4 h-4" />
                <span>View in Live Queue</span>
              </button>
            )}
          </div>
        )}

        {/* Main Intake Form Form Container */}
        <form onSubmit={handleFormSubmit} className="space-y-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Column 1: Patient Identification & Demographics (4 Cols) */}
            <div className="lg:col-span-4 bg-slate-800/50 border border-slate-700/60 rounded-2xl p-5 sm:p-6 space-y-4 flex flex-col justify-between backdrop-blur-xs">
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-700/60">
                  <div className="w-7 h-7 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400">
                    <User className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-serif-heading">
                    Demographics
                  </h3>
                </div>

                {/* Full Name */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="e.g. Md. Rafiqul Islam"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>

                {/* Age & Gender */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                      Age (Years) *
                    </label>
                    <input
                      type="number"
                      name="age"
                      required
                      min="0"
                      max="125"
                      placeholder="e.g. 58"
                      value={formData.age}
                      onChange={handleChange}
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                      Gender *
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Weight & Height */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                      Weight (kg)
                    </label>
                    <input
                      type="number"
                      name="weight"
                      step="0.1"
                      placeholder="e.g. 74"
                      value={formData.weight}
                      onChange={handleChange}
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                      Height (cm)
                    </label>
                    <input
                      type="number"
                      name="height"
                      step="1"
                      placeholder="e.g. 172"
                      value={formData.height}
                      onChange={handleChange}
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                  </div>
                </div>

                {bmi && (
                  <div className="text-[11px] bg-slate-900/90 border border-slate-700/80 rounded-lg px-3 py-1.5 flex items-center justify-between text-slate-300">
                    <span>Calculated Body Mass Index:</span>
                    <strong className="font-mono text-blue-400 font-bold">{bmi} kg/m²</strong>
                  </div>
                )}

                {/* Target Department */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Hospital Department
                  </label>
                  <div className="relative">
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all cursor-pointer"
                    >
                      <option value="Emergency">Emergency Medicine</option>
                      <option value="Cardiology">Cardiology &amp; CCU</option>
                      <option value="Pediatrics">Pediatrics &amp; Child Health</option>
                      <option value="Neurology">Neurology &amp; Stroke</option>
                      <option value="Orthopedics">Orthopedics &amp; Trauma</option>
                      <option value="ICU">Intensive Care Unit (ICU)</option>
                    </select>
                  </div>
                </div>

                {/* Emergency Contact */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Emergency Contact / Companion
                  </label>
                  <input
                    type="text"
                    name="emergencyContact"
                    placeholder="e.g. Son: Tanvir (01711-234567)"
                    value={formData.emergencyContact}
                    onChange={handleChange}
                    className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Column 2: Objective Vitals & Physical Metrics (4 Cols) */}
            <div className="lg:col-span-4 bg-slate-800/50 border border-slate-700/60 rounded-2xl p-5 sm:p-6 space-y-4 flex flex-col justify-between backdrop-blur-xs">
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-700/60">
                  <div className="w-7 h-7 rounded-lg bg-rose-500/20 border border-rose-400/30 flex items-center justify-center text-rose-400">
                    <Heart className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-serif-heading">
                    Objective Vitals
                  </h3>
                </div>

                {/* Blood Pressure & Heart Rate */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                      BP (mmHg)
                    </label>
                    <input
                      type="text"
                      name="bloodPressure"
                      placeholder="e.g. 120/80"
                      value={formData.bloodPressure}
                      onChange={handleChange}
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white text-center font-mono placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                      Heart Rate (bpm)
                    </label>
                    <input
                      type="number"
                      name="heartRate"
                      placeholder="e.g. 80"
                      value={formData.heartRate}
                      onChange={handleChange}
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white text-center font-mono placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all"
                    />
                  </div>
                </div>

                {/* Body Temp & O2 Saturation */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1 flex items-center justify-between">
                      <span>Temp (°C)</span>
                      <Thermometer className="w-3 h-3 text-amber-400" />
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      name="bodyTemperature"
                      placeholder="e.g. 36.8"
                      value={formData.bodyTemperature}
                      onChange={handleChange}
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white text-center font-mono placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1 flex items-center justify-between">
                      <span>SpO₂ Sat (%)</span>
                      <Wind className="w-3 h-3 text-blue-400" />
                    </label>
                    <input
                      type="number"
                      min="50"
                      max="100"
                      name="oxygenSaturation"
                      placeholder="e.g. 98"
                      value={formData.oxygenSaturation}
                      onChange={handleChange}
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white text-center font-mono placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                  </div>
                </div>

                {/* Resp Rate */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Respiratory Rate (breaths/min)
                  </label>
                  <input
                    type="number"
                    name="respiratoryRate"
                    placeholder="e.g. 16"
                    value={formData.respiratoryRate}
                    onChange={handleChange}
                    className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white text-center font-mono placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>

                {/* Pain Level Slider */}
                <div className="pt-2">
                  <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                    <span className="text-slate-300 uppercase tracking-wider text-[11px]">
                      Pain Severity Index (0-10)
                    </span>
                    <span className={`font-mono font-black ${painInfo.color}`}>
                      {formData.painLevel} / 10 • {painInfo.label}
                    </span>
                  </div>
                  <input
                    type="range"
                    name="painLevel"
                    min="0"
                    max="10"
                    value={formData.painLevel}
                    onChange={handleChange}
                    className="w-full accent-blue-500 cursor-pointer h-2 bg-slate-900 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                    <span>0 (None)</span>
                    <span>5 (Moderate)</span>
                    <span>10 (Severe)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 3: Subjective Symptoms & Clinical Background (4 Cols) */}
            <div className="lg:col-span-4 bg-slate-800/50 border border-slate-700/60 rounded-2xl p-5 sm:p-6 space-y-4 flex flex-col justify-between backdrop-blur-xs">
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-700/60">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                    <ClipboardList className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-serif-heading">
                    Chief Complaint &amp; History
                  </h3>
                </div>

                {/* Presenting Symptoms */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Presenting Symptoms &amp; Chief Complaint *
                  </label>
                  <textarea
                    name="symptoms"
                    required
                    rows={3}
                    placeholder="Describe acute clinical signs, radiation of pain, diaphoresis, dyspnea, nausea..."
                    value={formData.symptoms}
                    onChange={handleChange}
                    className="w-full bg-slate-900/80 border border-slate-700 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none"
                  />
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Duration of Symptoms
                  </label>
                  <input
                    type="text"
                    name="durationOfSymptoms"
                    placeholder="e.g. 45 minutes, 3 hours"
                    value={formData.durationOfSymptoms}
                    onChange={handleChange}
                    className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  />
                </div>

                {/* Medical History */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Medical History / Comorbidities
                  </label>
                  <input
                    type="text"
                    name="medicalHistory"
                    placeholder="e.g. Hypertension, Type 2 Diabetes"
                    value={formData.medicalHistory}
                    onChange={handleChange}
                    className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  />
                </div>

                {/* Medications & Allergies */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                      Current Medicines
                    </label>
                    <input
                      type="text"
                      name="currentMedicines"
                      placeholder="e.g. Metformin"
                      value={formData.currentMedicines}
                      onChange={handleChange}
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                      Drug Allergies
                    </label>
                    <input
                      type="text"
                      name="allergies"
                      placeholder="e.g. Penicillin"
                      value={formData.allergies}
                      onChange={handleChange}
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all"
                    />
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Submission Bar */}
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-md">
            <div className="text-xs text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                Gemini Medical Triage Engine Ready • Direct Max-Heap Priority Routing
              </span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 flex items-center justify-center gap-2.5 transition-all cursor-pointer disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span className="animate-pulse">{loadingText}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-blue-200" />
                    <span>Register Patient &amp; Run AI Triage</span>
                  </>
                )}
              </button>
            </div>
          </div>

        </form>

      </div>
    </section>
  );
}
