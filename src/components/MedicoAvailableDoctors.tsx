import React, { useState } from "react";
import { Stethoscope, CheckCircle2, Phone, UserCheck, AlertCircle, Clock, Shield } from "lucide-react";

export interface AvailableDoctor {
  id: string;
  name: string;
  specialty: string;
  department: string;
  status: "Available" | "In Triage" | "In Consult";
  roomNumber: string;
  activePatients: number;
}

const INITIAL_AVAILABLE_DOCTORS: AvailableDoctor[] = [
  {
    id: "doc-1",
    name: "Prof. Dr. Abdul Momen",
    specialty: "Cardiology Specialist, NICVD",
    department: "Cardiology",
    status: "Available",
    roomNumber: "Cardiac Suite 1",
    activePatients: 2,
  },
  {
    id: "doc-2",
    name: "Prof. Dr. Nandita Paul",
    specialty: "Medicine & Cardiology Specialist",
    department: "Emergency & Medicine",
    status: "Available",
    roomNumber: "Consult Suite 2",
    activePatients: 1,
  },
  {
    id: "doc-3",
    name: "Prof. Dr. Md. Abdul Kader Akanda",
    specialty: "Medicine & Cardiology Specialist",
    department: "Cardiology",
    status: "In Triage",
    roomNumber: "Cardiac OPD 3",
    activePatients: 3,
  },
  {
    id: "doc-4",
    name: "Prof. Dr. M Touhidul Haque",
    specialty: "Cardiology & Medicine Specialist",
    department: "ICU & CCU",
    status: "Available",
    roomNumber: "CCU Bay 4",
    activePatients: 1,
  },
];

interface MedicoAvailableDoctorsProps {
  onPageDoctor?: (doctorName: string) => void;
  onFilterByDepartment?: (dept: string) => void;
}

export default function MedicoAvailableDoctors({
  onPageDoctor,
  onFilterByDepartment,
}: MedicoAvailableDoctorsProps) {
  const [pagedDocId, setPagedDocId] = useState<string | null>(null);

  const handlePage = (doc: AvailableDoctor) => {
    setPagedDocId(doc.id);
    if (onPageDoctor) {
      onPageDoctor(doc.name);
    }
    setTimeout(() => {
      setPagedDocId(null);
    }, 3000);
  };

  const availableCount = INITIAL_AVAILABLE_DOCTORS.filter((d) => d.status === "Available").length;

  return (
    <section id="available-doctors" className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 sm:p-6 shadow-xs">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-serif-heading">
                Available On-Duty Clinicians
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                {availableCount} Ready for Intake
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Active hospital physicians ready to receive immediate triage assignments.
            </p>
          </div>
        </div>
      </div>

      {/* Compact Doctor Availability List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {INITIAL_AVAILABLE_DOCTORS.map((doc) => {
          const isAvailable = doc.status === "Available";
          const isPaged = pagedDocId === doc.id;

          return (
            <div
              key={doc.id}
              className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
                isAvailable
                  ? "bg-slate-50/70 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-700/80 hover:border-[#2083fe]/60"
                  : "bg-amber-50/40 dark:bg-amber-950/20 border-amber-200/60 dark:border-amber-900/40"
              }`}
            >
              {/* Doctor Details */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isAvailable
                        ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
                        : "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isAvailable ? "bg-emerald-500 animate-pulse" : "bg-amber-500"}`} />
                    {doc.status}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 font-medium">
                    {doc.roomNumber}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-900 dark:text-white font-serif-heading pt-1">
                  {doc.name}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {doc.specialty}
                </p>

                <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between pt-1">
                  <span>Dept: <strong className="text-slate-700 dark:text-slate-200 font-semibold">{doc.department}</strong></span>
                  <span>Active: <strong className="font-mono text-slate-800 dark:text-slate-200">{doc.activePatients}</strong></span>
                </div>
              </div>

              {/* Action */}
              <div className="pt-3 mt-3 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center gap-2">
                <button
                  onClick={() => handlePage(doc)}
                  className={`w-full py-1.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    isPaged
                      ? "bg-emerald-600 text-white"
                      : "bg-white dark:bg-slate-800 text-[#2083fe] border border-blue-200 dark:border-blue-800 hover:bg-[#2083fe] hover:text-white"
                  }`}
                >
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>{isPaged ? "Clinician Paged!" : "Page Clinician"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
