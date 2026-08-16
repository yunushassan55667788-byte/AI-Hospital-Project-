import React, { useState } from "react";
import { Stethoscope, Phone, Mail, CheckCircle2, Award, Calendar } from "lucide-react";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  department: string;
  image: string;
  status: "On Duty" | "In Triage" | "In Surgery" | "On Call";
  patientsAssigned: number;
}

const DOCTORS: Doctor[] = [
  {
    id: "doc-1",
    name: "Prof. Dr. Abdul Momen",
    specialty: "Cardiology Specialist, NICVD",
    department: "Cardiology",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600",
    status: "On Duty",
    patientsAssigned: 4,
  },
  {
    id: "doc-2",
    name: "Prof. Dr. Nandita Paul",
    specialty: "Medicine & Cardiology Specialist",
    department: "Medicine & Cardiology",
    image: "https://images.unsplash.com/photo-1594824813628-9a4c803dfa7e?auto=format&fit=crop&q=80&w=600",
    status: "In Triage",
    patientsAssigned: 2,
  },
  {
    id: "doc-3",
    name: "Prof. Dr. Md. Abdul Kader Akanda",
    specialty: "Medicine & Cardiology Specialist",
    department: "Medicine & Cardiology",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600",
    status: "On Duty",
    patientsAssigned: 3,
  },
  {
    id: "doc-4",
    name: "Prof. Dr. M Touhidul Haque",
    specialty: "Cardiology & Medicine Specialist",
    department: "Cardiology & Medicine",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600",
    status: "On Duty",
    patientsAssigned: 2,
  },
];

interface MedicoDoctorsProps {
  onOpenIntake: () => void;
}

export default function MedicoDoctors({ onOpenIntake }: MedicoDoctorsProps) {
  const [pagedDoc, setPagedDoc] = useState<string | null>(null);

  const handlePage = (docName: string) => {
    setPagedDoc(docName);
    setTimeout(() => {
      setPagedDoc(null);
    }, 3000);
  };

  return (
    <section id="doctors" className="py-20 bg-slate-50/50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white font-serif-heading">
            Experienced Doctors
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">
            Board-certified emergency clinicians and telemetry specialists providing 24/7 care.
          </p>
        </div>

        {/* Doctor Grid (4 Columns matching screenshot) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {DOCTORS.map((doc) => (
            <div
              key={doc.id}
              className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              {/* Doctor Image Container */}
              <div className="relative aspect-4/5 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img
                  src={doc.image}
                  alt={doc.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* On-Duty Badge */}
                <div className="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  {doc.status}
                </div>

                {/* Patients Assigned overlay */}
                <div className="absolute bottom-3 right-3 bg-slate-900/70 backdrop-blur-xs px-2 py-0.5 rounded text-[10px] font-mono text-white">
                  {doc.patientsAssigned} Active Cases
                </div>
              </div>

              {/* Doctor Details */}
              <div className="p-5 flex flex-col flex-1 text-center">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif-heading">
                  {doc.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 capitalize font-medium">
                  {doc.specialty}
                </p>

                {/* Quick action button */}
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-2">
                  <button
                    onClick={() => handlePage(doc.name)}
                    className="w-full py-2 px-3 rounded-full text-xs font-bold border border-blue-200 dark:border-blue-800 text-[#2083fe] hover:bg-[#2083fe] hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Stethoscope className="w-3.5 h-3.5" />
                    <span>{pagedDoc === doc.name ? "Paged On-Call!" : "Page Specialist"}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
