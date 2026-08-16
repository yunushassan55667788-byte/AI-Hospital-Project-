import { Patient, AIResult } from "../types.js";
import { Printer, Heart, Activity, Thermometer, UserCheck, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";

interface ReportCardProps {
  patient: Patient;
  aiResult?: AIResult;
  onClose: () => void;
  onPrint?: () => void;
}

export default function ReportCard({ patient, aiResult, onClose, onPrint }: ReportCardProps) {
  const handlePrint = () => {
    window.print();
  };

  const getUrgencyBadge = (urgency: string) => {
    switch (urgency) {
      case "Critical":
        return "bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/40 dark:text-rose-300";
      case "High":
        return "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/40 dark:text-amber-300";
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-950/40 dark:text-yellow-300";
      default:
        return "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-300";
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto print:p-0 print:bg-white print:relative print:inset-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-3xl w-full p-6 md:p-8 border border-slate-100 dark:border-slate-800 max-h-[90vh] overflow-y-auto print:max-h-full print:shadow-none print:p-0 print:border-0"
      >
        
        {/* Actions - Hidden in Print */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-6 print:hidden">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-lg">Triage Summary Report</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onPrint || handlePrint}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-sm transition-all"
            >
              <Printer className="w-4 h-4" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 text-sm font-medium px-3 py-2"
            >
              Close
            </button>
          </div>
        </div>

        {/* Printable Paper Leaflet */}
        <div className="print-report text-slate-900 dark:text-slate-100">
          
          {/* Header */}
          <div className="flex items-start justify-between border-b-2 border-slate-300 dark:border-slate-700 pb-6 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white">
                  <Activity className="w-4.5 h-4.5" />
                </div>
                <h1 className="font-bold text-xl sm:text-2xl text-slate-900 dark:text-slate-50 tracking-tight uppercase">
                  MEDICO CLINICAL TRIAGE CENTER
                </h1>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                AI-Assisted Emergency Department Triage Support System (Dhaka, Bangladesh)
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest block mb-1">
                Clinical Docket
              </span>
              <p className="text-sm font-mono text-slate-600 dark:text-slate-400">
                #{patient.id}
              </p>
              <p className="text-xs text-slate-400">
                Arrived: {new Date(patient.arrivalTime).toLocaleTimeString()}
              </p>
            </div>
          </div>

          {/* AI Priority Status */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800 mb-6">
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 dark:text-slate-400">Assigned Urgency</span>
              <span className={`mt-1 font-semibold text-sm px-2.5 py-1 rounded-md border w-fit ${getUrgencyBadge(patient.urgency)}`}>
                {patient.urgency}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 dark:text-slate-400">Triage Priority Score</span>
              <span className="mt-1 text-2xl font-black font-mono text-slate-900 dark:text-slate-100">
                {patient.priorityScore} / 100
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 dark:text-slate-400">Target Department</span>
              <span className="mt-1.5 font-semibold text-sm text-blue-600 dark:text-blue-400">
                {patient.department}
              </span>
            </div>
          </div>

          {/* Personal Information */}
          <div className="mb-6">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 pb-1 border-b border-slate-100 dark:border-slate-800">
              1. Patient Demographics & Profile
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-4 text-sm">
              <div>
                <span className="text-slate-500 dark:text-slate-400 text-xs block">Full Name:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{patient.fullName}</span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 text-xs block">Age / Gender:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{patient.age} yrs / {patient.gender}</span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 text-xs block">Height & Weight:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{patient.height} cm / {patient.weight} kg</span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 text-xs block">Emergency Contact:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{patient.emergencyContact}</span>
              </div>
            </div>
          </div>

          {/* Vital Signs Grid */}
          <div className="mb-6">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 pb-1 border-b border-slate-100 dark:border-slate-800">
              2. Objective Vital Signs
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
              <div className="p-3 bg-slate-50/50 dark:bg-slate-950/20 rounded-lg border border-slate-100 dark:border-slate-800/80">
                <Heart className="w-4 h-4 text-rose-500 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 block uppercase">Heart Rate</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-sm">{patient.heartRate} bpm</span>
              </div>
              <div className="p-3 bg-slate-50/50 dark:bg-slate-950/20 rounded-lg border border-slate-100 dark:border-slate-800/80">
                <Activity className="w-4 h-4 text-blue-500 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 block uppercase">Blood Pres.</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-sm">{patient.bloodPressure}</span>
              </div>
              <div className="p-3 bg-slate-50/50 dark:bg-slate-950/20 rounded-lg border border-slate-100 dark:border-slate-800/80">
                <Thermometer className="w-4 h-4 text-orange-500 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 block uppercase">Temperature</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-sm">{patient.bodyTemperature} °C</span>
              </div>
              <div className="p-3 bg-slate-50/50 dark:bg-slate-950/20 rounded-lg border border-slate-100 dark:border-slate-800/80">
                <Activity className="w-4 h-4 text-emerald-500 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 block uppercase">O₂ Saturation</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-sm">{patient.oxygenSaturation} %</span>
              </div>
              <div className="p-3 bg-slate-50/50 dark:bg-slate-950/20 rounded-lg border border-slate-100 dark:border-slate-800/80 col-span-2 sm:col-span-1">
                <Activity className="w-4 h-4 text-violet-500 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 block uppercase">Resp. Rate</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-sm">{patient.respiratoryRate} bpm</span>
              </div>
            </div>
          </div>

          {/* Symptoms and History */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 pb-0.5 border-b border-slate-100 dark:border-slate-800">
                3. Subjective Complaint & Symptoms
              </h2>
              <div className="text-sm space-y-2 text-slate-700 dark:text-slate-300">
                <p>
                  <strong className="text-slate-800 dark:text-slate-200">Chief Complaint:</strong> {patient.symptoms}
                </p>
                <p>
                  <strong className="text-slate-800 dark:text-slate-200">Pain Index:</strong> {patient.painLevel} / 10
                </p>
                <p>
                  <strong className="text-slate-800 dark:text-slate-200">Symptom Duration:</strong> {patient.durationOfSymptoms}
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 pb-0.5 border-b border-slate-100 dark:border-slate-800">
                4. Background Medical History
              </h2>
              <div className="text-sm space-y-2 text-slate-700 dark:text-slate-300">
                <p>
                  <strong className="text-slate-800 dark:text-slate-200">Chronic Issues:</strong> {patient.medicalHistory}
                </p>
                <p>
                  <strong className="text-slate-800 dark:text-slate-200">Current Meds:</strong> {patient.currentMedicines}
                </p>
                <p>
                  <strong className="text-slate-800 dark:text-slate-200 text-rose-600 dark:text-rose-400">Allergies:</strong> {patient.allergies}
                </p>
              </div>
            </div>
          </div>

          {/* AI Decision Support Findings */}
          {aiResult && (
            <div className="bg-blue-50/50 dark:bg-slate-950/40 p-4 rounded-xl border border-blue-100 dark:border-slate-800 mb-6">
              <h2 className="text-xs font-black text-blue-800 dark:text-blue-300 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Gemini Clinical Decision Support Findings
              </h2>
              <div className="text-sm space-y-2.5">
                <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                  <strong>Evaluation Reason:</strong> {aiResult.reason}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <strong className="text-xs text-slate-500 uppercase block mb-1">Suspected Differentials:</strong>
                    <ul className="list-disc pl-4 space-y-0.5 text-slate-700 dark:text-slate-300">
                      {aiResult.possibleConditions.map((cond, idx) => (
                        <li key={idx}>{cond}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <strong className="text-xs text-slate-500 uppercase block mb-1">Response Recommendation:</strong>
                    <p className="text-slate-800 dark:text-slate-200 font-semibold">{aiResult.recommendedResponse}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Disclaimer at Footer */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 mt-8">
            <div className="flex gap-2 text-[10px] text-slate-400 dark:text-slate-500 leading-normal mb-8">
              <ShieldAlert className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0" />
              <p>
                NOTICE: This is an AI-assisted educational triage recommendation docket. The St. Jude Clinical
                AI system utilizes advanced language models to synthesize priority indexes. This docket is intended only as
                decision support. Licenced clinical practitioners must execute the actual diagnosis and confirm admission.
              </p>
            </div>

            {/* Signatures */}
            <div className="grid grid-cols-2 gap-12 mt-12 text-center text-xs">
              <div className="border-t border-dashed border-slate-300 dark:border-slate-700 pt-2">
                <p className="font-semibold text-slate-700 dark:text-slate-300">Triage Attending Signature</p>
                <p className="text-[10px] text-slate-400 mt-1">Date / Time</p>
              </div>
              <div className="border-t border-dashed border-slate-300 dark:border-slate-700 pt-2">
                <p className="font-semibold text-slate-700 dark:text-slate-300">Clinical Supervisor Signoff</p>
                <p className="text-[10px] text-slate-400 mt-1">Credential ID</p>
              </div>
            </div>
          </div>

        </div>

      </motion.div>
    </div>
  );
}
