export interface User {
  id: string;
  name: string;
  role: "doctor" | "receptionist";
  username: string;
}

export interface Patient {
  id: string;
  fullName: string;
  age: number;
  gender: string;
  weight: number;
  height: number;
  bloodPressure: string;
  heartRate: number;
  bodyTemperature: number;
  oxygenSaturation: number;
  respiratoryRate: number;
  painLevel: number;
  symptoms: string;
  durationOfSymptoms: string;
  medicalHistory: string;
  currentMedicines: string;
  allergies: string;
  arrivalTime: string;
  emergencyContact: string;
  status: "waiting" | "called" | "complete" | "transferred";
  department: string;
  priorityScore: number;
  urgency: "Critical" | "High" | "Medium" | "Low";
}

export interface AIResult {
  patientId: string;
  urgency: "Critical" | "High" | "Medium" | "Low";
  priorityScore: number;
  department: string;
  possibleConditions: string[];
  recommendedResponse: string;
  reason: string;
  timestamp: string;
}

export interface Department {
  id: string;
  name: string;
  activeCount: number;
}

export interface HistoryEntry {
  id: string;
  patientId: string;
  action: string;
  timestamp: string;
  notes: string;
  operator: string;
}

export interface DashboardData {
  stats: {
    totalPatients: number;
    criticalPatients: number;
    waitingPatients: number;
    averageWaitingTime: number;
  };
  departments: Department[];
  charts: {
    patientsToday: { hour: string; count: number }[];
    urgencyDistribution: { name: string; value: number }[];
  };
}
