import React, { useState } from "react";
import { Patient } from "../types.js";
import { User, Heart, Activity, ClipboardList, Send, Loader2, Sparkles } from "lucide-react";

interface TriageFormProps {
  onSubmit: (formData: any) => Promise<void>;
  onClose: () => void;
}

export default function TriageForm({ onSubmit, onClose }: TriageFormProps) {
  const [formData, setFormData] = useState({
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
    symptoms: "",
    durationOfSymptoms: "",
    medicalHistory: "",
    currentMedicines: "",
    allergies: "",
    emergencyContact: "",
  });

  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "painLevel" ? (value === "" ? 0 : parseInt(value) || 0) : value,
    }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.age || !formData.symptoms) {
      alert("Please fill out Patient Name, Age, and Chief Complaint symptoms.");
      return;
    }

    setLoading(true);
    // Cycle beautiful clinical loading messages
    const textCycles = [
      "Securing patient demographics...",
      "Connecting to Gemini Medical Support Models...",
      "Analyzing vitals & oxygen risk indexes...",
      "Compiling diagnostic urgency differentials...",
      "Synthesizing optimal emergency priority score...",
    ];

    let cycleIdx = 0;
    setLoadingText(textCycles[0]);
    const interval = setInterval(() => {
      cycleIdx = (cycleIdx + 1) % textCycles.length;
      setLoadingText(textCycles[cycleIdx]);
    }, 1000);

    try {
      await onSubmit(formData);
    } catch (err) {
      console.error(err);
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-xl relative">
      <form onSubmit={handleFormSubmit} className="space-y-6">
        
        {/* Section 1 */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-1">
            <User className="w-3.5 h-3.5 text-blue-500" />
            1. Patient Demographics
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">Full Name *</label>
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">Age *</label>
              <input
                type="number"
                name="age"
                required
                min="0"
                max="125"
                value={formData.age}
                onChange={handleChange}
                placeholder="Age in years"
                className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">Gender *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 2 */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-1">
            <Heart className="w-3.5 h-3.5 text-rose-500" />
            2. Physical Metrics & Objective Vitals
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div>
              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block mb-1">Weight (kg)</label>
              <input
                type="number"
                name="weight"
                step="0.1"
                value={formData.weight}
                onChange={handleChange}
                placeholder="70"
                className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200 text-center"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block mb-1">Height (cm)</label>
              <input
                type="number"
                name="height"
                step="1"
                value={formData.height}
                onChange={handleChange}
                placeholder="175"
                className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200 text-center"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block mb-1">Blood Pressure</label>
              <input
                type="text"
                name="bloodPressure"
                value={formData.bloodPressure}
                onChange={handleChange}
                placeholder="e.g. 120/80"
                className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200 text-center"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block mb-1">Heart Rate (bpm)</label>
              <input
                type="number"
                name="heartRate"
                value={formData.heartRate}
                onChange={handleChange}
                placeholder="e.g. 80"
                className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200 text-center"
              />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block mb-1">Temp (°C)</label>
              <input
                type="number"
                name="bodyTemperature"
                step="0.1"
                value={formData.bodyTemperature}
                onChange={handleChange}
                placeholder="e.g. 36.8"
                className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200 text-center"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block mb-1">O₂ Saturation (%)</label>
              <input
                type="number"
                name="oxygenSaturation"
                value={formData.oxygenSaturation}
                onChange={handleChange}
                placeholder="e.g. 98"
                min="50"
                max="100"
                className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200 text-center"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block mb-1">Resp. Rate (bpm)</label>
              <input
                type="number"
                name="respiratoryRate"
                value={formData.respiratoryRate}
                onChange={handleChange}
                placeholder="e.g. 16"
                className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200 text-center"
              />
            </div>
            <div className="col-span-3">
              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block mb-1">
                Pain Severity Index (0 - 10): <span className="text-blue-600 font-bold font-mono">{formData.painLevel} / 10</span>
              </label>
              <input
                type="range"
                name="painLevel"
                min="0"
                max="10"
                value={formData.painLevel}
                onChange={handleChange}
                className="w-full accent-blue-600 py-2.5 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Section 3 */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-1">
            <ClipboardList className="w-3.5 h-3.5 text-blue-500" />
            3. Subjective Symptom & Medical Background
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">Chief Complaint / Presenting Symptoms *</label>
              <textarea
                name="symptoms"
                required
                value={formData.symptoms}
                onChange={handleChange}
                rows={2}
                placeholder="Explain clinical symptoms, acute pains, visual signs..."
                className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">Duration of Symptoms</label>
                <input
                  type="text"
                  name="durationOfSymptoms"
                  value={formData.durationOfSymptoms}
                  onChange={handleChange}
                  placeholder="e.g. 2 hours, 3 days"
                  className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">Emergency Contact / Companion</label>
                <input
                  type="text"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                  placeholder="e.g. Spouse: Clara (+1-555...)"
                  className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">Medical History / Comorbidities</label>
                <input
                  type="text"
                  name="medicalHistory"
                  value={formData.medicalHistory}
                  onChange={handleChange}
                  placeholder="e.g. COPD, Hypertension, Diabetes"
                  className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">Current Medications</label>
                <input
                  type="text"
                  name="currentMedicines"
                  value={formData.currentMedicines}
                  onChange={handleChange}
                  placeholder="e.g. Lisinopril, Albuterol"
                  className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-800 dark:text-rose-400 block mb-1">Clinical Allergies</label>
                <input
                  type="text"
                  name="allergies"
                  value={formData.allergies}
                  onChange={handleChange}
                  placeholder="e.g. Penicillin, Latex"
                  className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 dark:text-slate-200"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-blue-500/10 disabled:opacity-80 transition-all cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="animate-pulse">{loadingText}</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Register & Run AI Triage
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
}
