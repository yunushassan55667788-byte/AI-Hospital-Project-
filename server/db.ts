import fs from "fs";
import path from "path";

// Define Database Types
export interface User {
  id: string;
  username: string;
  passwordHash: string; // Plain for demo auth simplicity, but styled securely
  role: "doctor" | "receptionist";
  name: string;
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
  painLevel: number; // 1-10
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
  action: string; // "registered", "triaged", "called", "completed", "transferred"
  timestamp: string;
  notes: string;
  operator: string;
}

export interface Schema {
  users: User[];
  patients: Patient[];
  aiResults: Record<string, AIResult>;
  departments: Department[];
  history: HistoryEntry[];
}

const DB_FILE = path.join(process.cwd(), "database.json");

// Helper to initialize database if it does not exist
function initDb(): Schema {
  if (fs.existsSync(DB_FILE)) {
    try {
      const data = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(data) as Schema;
    } catch (e) {
      console.error("Failed to read database file, resetting...", e);
    }
  }

  const defaultDb: Schema = {
    users: [
      {
        id: "usr_1",
        username: "reception",
        passwordHash: "reception123",
        role: "receptionist",
        name: "Nusrat Jahan (Front Desk Receptionist)",
      },
      {
        id: "usr_2",
        username: "doctor",
        passwordHash: "doctor123",
        role: "doctor",
        name: "Prof. Dr. Abdul Momen (Cardiology Specialist, NICVD)",
      },
      {
        id: "usr_3",
        username: "nandita",
        passwordHash: "doctor123",
        role: "doctor",
        name: "Prof. Dr. Nandita Paul (Medicine & Cardiology Specialist)",
      },
      {
        id: "usr_4",
        username: "akanda",
        passwordHash: "doctor123",
        role: "doctor",
        name: "Prof. Dr. Md. Abdul Kader Akanda (Medicine & Cardiology Specialist)",
      },
      {
        id: "usr_5",
        username: "haque",
        passwordHash: "doctor123",
        role: "doctor",
        name: "Prof. Dr. M Touhidul Haque (Cardiology & Medicine Specialist)",
      },
    ],
    patients: [
      {
        id: "pat_bd_001",
        fullName: "Md. Rafiqul Islam",
        age: 58,
        gender: "Male",
        weight: 74,
        height: 172,
        bloodPressure: "185/115",
        heartRate: 128,
        bodyTemperature: 37.8,
        oxygenSaturation: 89,
        respiratoryRate: 28,
        painLevel: 9,
        symptoms: "Severe retrosternal crushing chest pain radiating to left arm and jaw, profuse diaphoresis, acute shortness of breath",
        durationOfSymptoms: "45 minutes",
        medicalHistory: "Type 2 Diabetes (12 yrs), Hypertension, Ex-Smoker",
        currentMedicines: "Metformin 500mg, Amlodipine 5mg",
        allergies: "Penicillin",
        arrivalTime: new Date(Date.now() - 15 * 60000).toISOString(),
        emergencyContact: "Son: Tanvir Islam (01711-234567)",
        status: "waiting",
        department: "Emergency",
        priorityScore: 96,
        urgency: "Critical",
      },
      {
        id: "pat_bd_002",
        fullName: "Nasreen Sultana",
        age: 34,
        gender: "Female",
        weight: 62,
        height: 158,
        bloodPressure: "145/95",
        heartRate: 112,
        bodyTemperature: 38.6,
        oxygenSaturation: 91,
        respiratoryRate: 26,
        painLevel: 7,
        symptoms: "Acute bronchial asthma exacerbation, severe audible wheezing, persistent cough, struggling to complete full sentences",
        durationOfSymptoms: "3 hours",
        medicalHistory: "Chronic Bronchial Asthma",
        currentMedicines: "Salbutamol Inhaler as needed",
        allergies: "Dust, Aspirin",
        arrivalTime: new Date(Date.now() - 25 * 60000).toISOString(),
        emergencyContact: "Husband: Tariqul Anwar (01819-876543)",
        status: "waiting",
        department: "Emergency",
        priorityScore: 84,
        urgency: "High",
      },
      {
        id: "pat_bd_003",
        fullName: "Tanvir Ahmed",
        age: 46,
        gender: "Male",
        weight: 80,
        height: 175,
        bloodPressure: "135/88",
        heartRate: 98,
        bodyTemperature: 39.2,
        oxygenSaturation: 96,
        respiratoryRate: 20,
        painLevel: 8,
        symptoms: "Acute right lower quadrant abdominal pain with rebound tenderness (McBurney's point), nausea, high fever with chills",
        durationOfSymptoms: "8 hours",
        medicalHistory: "No major chronic illnesses",
        currentMedicines: "Paracetamol 500mg (self-administered)",
        allergies: "None known",
        arrivalTime: new Date(Date.now() - 40 * 60000).toISOString(),
        emergencyContact: "Brother: Shafi Ahmed (01912-345678)",
        status: "waiting",
        department: "General Medicine",
        priorityScore: 78,
        urgency: "High",
      },
      {
        id: "pat_bd_004",
        fullName: "Anowara Begum",
        age: 68,
        gender: "Female",
        weight: 56,
        height: 152,
        bloodPressure: "170/100",
        heartRate: 84,
        bodyTemperature: 37.1,
        oxygenSaturation: 97,
        respiratoryRate: 18,
        painLevel: 4,
        symptoms: "Episodic severe dizziness, lightheadedness, occipital headache, unsteady gait",
        durationOfSymptoms: "2 days",
        medicalHistory: "Hypertension, Hyperlipidemia",
        currentMedicines: "Losartan 50mg, Atorvastatin 10mg",
        allergies: "Sulfa drugs",
        arrivalTime: new Date(Date.now() - 65 * 60000).toISOString(),
        emergencyContact: "Daughter: Ruma Akhter (01722-998877)",
        status: "waiting",
        department: "Cardiology",
        priorityScore: 58,
        urgency: "Medium",
      },
      {
        id: "pat_bd_005",
        fullName: "Sadia Afrin",
        age: 8,
        gender: "Female",
        weight: 24,
        height: 122,
        bloodPressure: "105/65",
        heartRate: 92,
        bodyTemperature: 38.0,
        oxygenSaturation: 99,
        respiratoryRate: 20,
        painLevel: 3,
        symptoms: "Dry cough, mild throat irritation, runny nose, active and responsive",
        durationOfSymptoms: "1 day",
        medicalHistory: "Childhood immunizations up to date",
        currentMedicines: "None",
        allergies: "None known",
        arrivalTime: new Date(Date.now() - 80 * 60000).toISOString(),
        emergencyContact: "Mother: Dilruba Begum (01611-334455)",
        status: "waiting",
        department: "Pediatrics",
        priorityScore: 26,
        urgency: "Low",
      },
      {
        id: "pat_bd_006",
        fullName: "Kamal Hossain",
        age: 29,
        gender: "Male",
        weight: 71,
        height: 170,
        bloodPressure: "120/80",
        heartRate: 76,
        bodyTemperature: 36.8,
        oxygenSaturation: 99,
        respiratoryRate: 15,
        painLevel: 3,
        symptoms: "Right lateral ankle sprain following slip, localized swelling and tenderness on weight-bearing, neurovascular intact",
        durationOfSymptoms: "2 hours",
        medicalHistory: "None",
        currentMedicines: "None",
        allergies: "None",
        arrivalTime: new Date(Date.now() - 95 * 60000).toISOString(),
        emergencyContact: "Friend: Shakil Khan (01552-112233)",
        status: "waiting",
        department: "Orthopedics",
        priorityScore: 19,
        urgency: "Low",
      }
    ],
    aiResults: {
      "pat_bd_001": {
        patientId: "pat_bd_001",
        urgency: "Critical",
        priorityScore: 96,
        department: "Emergency",
        possibleConditions: ["Acute ST-Elevation Myocardial Infarction (STEMI)", "Acute Coronary Syndrome", "Unstable Angina"],
        recommendedResponse: "Immediate Resuscitation Room transfer. 12-lead ECG STAT, high-flow oxygen, Dual Antiplatelet Therapy (DAPT) protocol, continuous cardiac telemetry, urgent cath lab activation.",
        reason: "Severely compromised vitals (SpO2 89%, BP 185/115, HR 128) paired with classic ischemic cardiogenic symptoms and high cardiac risk profile.",
        timestamp: new Date().toISOString(),
      },
      "pat_bd_002": {
        patientId: "pat_bd_002",
        urgency: "High",
        priorityScore: 84,
        department: "Emergency",
        possibleConditions: ["Acute Severe Asthma Exacerbation", "Bronchospasm", "Acute Respiratory Failure Risk"],
        recommendedResponse: "Immediate nebulized Bronchodilator (Salbutamol + Ipratropium Bromide), supplemental oxygen target SpO2 94-98%, IV Corticosteroids.",
        reason: "Hypoxemia (SpO2 91%), tachypnea (RR 26), inability to speak full sentences indicating acute respiratory distress.",
        timestamp: new Date().toISOString(),
      },
      "pat_bd_003": {
        patientId: "pat_bd_003",
        urgency: "High",
        priorityScore: 78,
        department: "General Medicine",
        possibleConditions: ["Acute Appendicitis", "Acute Mesenteric Adenitis", "Peritoneal Irritation"],
        recommendedResponse: "NPO status, urgent Surgical consultation, abdominal ultrasound / CT scan, IV hydration and broad-spectrum antibiotics.",
        reason: "Fever 39.2°C, localized acute peritoneal signs with McBurney tenderness and high pain index.",
        timestamp: new Date().toISOString(),
      },
      "pat_bd_004": {
        patientId: "pat_bd_004",
        urgency: "Medium",
        priorityScore: 58,
        department: "Cardiology",
        possibleConditions: ["Hypertensive Urgency", "Benign Paroxysmal Positional Vertigo", "Cerebrovascular Transient Episode"],
        recommendedResponse: "Serial blood pressure monitoring, neurological examination, basic metabolic panel, ECG, gradual oral antihypertensive adjustment.",
        reason: "Stage 2 hypertension with vestibular symptoms, hemodynamically stable without acute focal neurological deficit.",
        timestamp: new Date().toISOString(),
      },
      "pat_bd_005": {
        patientId: "pat_bd_005",
        urgency: "Low",
        priorityScore: 26,
        department: "Pediatrics",
        possibleConditions: ["Upper Respiratory Tract Infection (URTI)", "Viral Pharyngitis"],
        recommendedResponse: "Supportive care, hydration, pediatric antipyretic if fever rises, outpatient follow-up if symptoms persist.",
        reason: "Normal oxygen saturation, stable vitals, alert and playful pediatric status.",
        timestamp: new Date().toISOString(),
      },
      "pat_bd_006": {
        patientId: "pat_bd_006",
        urgency: "Low",
        priorityScore: 19,
        department: "Orthopedics",
        possibleConditions: ["Acute Lateral Ankle Inversion Sprain (Grade I/II)"],
        recommendedResponse: "R.I.C.E. protocol (Rest, Ice, Compression, Elevation), plain ankle radiograph (Ottawa Ankle Rules), supportive elastic wrap.",
        reason: "Normal vital signs, localized musculoskeletal injury without distal neurovascular deficit.",
        timestamp: new Date().toISOString(),
      }
    },
    departments: [
      { id: "dept_er", name: "Emergency Medicine", activeCount: 0 },
      { id: "dept_cardio", name: "Cardiology", activeCount: 0 },
      { id: "dept_neuro", name: "Neurology", activeCount: 0 },
      { id: "dept_ortho", name: "Orthopedics", activeCount: 0 },
      { id: "dept_peds", name: "Pediatrics", activeCount: 0 },
      { id: "dept_gen", name: "General Medicine", activeCount: 0 },
      { id: "dept_icu", name: "ICU", activeCount: 0 },
    ],
    history: [],
  };

  fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2), "utf-8");
  return defaultDb;
}

let dbCache: Schema = initDb();

function saveDb(): void {
  fs.writeFileSync(DB_FILE, JSON.stringify(dbCache, null, 2), "utf-8");
}

export const db = {
  getUsers(): User[] {
    return dbCache.users;
  },

  getPatients(): Patient[] {
    return dbCache.patients;
  },

  getPatient(id: string): Patient | undefined {
    return dbCache.patients.find((p) => p.id === id);
  },

  addPatient(patient: Omit<Patient, "priorityScore" | "urgency" | "status">): Patient {
    const newPatient: Patient = {
      ...patient,
      status: "waiting",
      priorityScore: 0, // Assigned during triage
      urgency: "Low",   // Assigned during triage
    };
    dbCache.patients.push(newPatient);
    this.addHistory(
      newPatient.id,
      "registered",
      "Patient registered successfully in reception",
      "Receptionist"
    );
    saveDb();
    return newPatient;
  },

  updatePatient(id: string, updates: Partial<Patient>): Patient | undefined {
    const patientIndex = dbCache.patients.findIndex((p) => p.id === id);
    if (patientIndex === -1) return undefined;

    const oldPatient = dbCache.patients[patientIndex];
    const updatedPatient = { ...oldPatient, ...updates };
    dbCache.patients[patientIndex] = updatedPatient;

    // Track historical changes
    if (updates.status && updates.status !== oldPatient.status) {
      this.addHistory(
        id,
        updates.status,
        `Status changed from ${oldPatient.status} to ${updates.status}`,
        updates.status === "called" ? "Doctor" : "System"
      );
    } else {
      this.addHistory(id, "updated", "Patient clinical information updated", "System");
    }

    saveDb();
    return updatedPatient;
  },

  deletePatient(id: string): boolean {
    const index = dbCache.patients.findIndex((p) => p.id === id);
    if (index === -1) return false;

    dbCache.patients.splice(index, 1);
    delete dbCache.aiResults[id];
    dbCache.history = dbCache.history.filter((h) => h.patientId !== id);
    saveDb();
    return true;
  },

  addAIResult(result: AIResult): void {
    dbCache.aiResults[result.patientId] = result;

    // Update the patient record with AI results automatically
    this.updatePatient(result.patientId, {
      priorityScore: result.priorityScore,
      urgency: result.urgency,
      department: result.department,
    });

    this.addHistory(
      result.patientId,
      "triaged",
      `AI analysis completed: Urgency is ${result.urgency} (Score: ${result.priorityScore}/100) recommending ${result.department}`,
      "Gemini Triage Bot"
    );
    saveDb();
  },

  getAIResult(patientId: string): AIResult | undefined {
    return dbCache.aiResults[patientId];
  },

  getDepartments(): Department[] {
    // Recalculate counts dynamically based on waiting + called patients
    const counts: Record<string, number> = {};
    dbCache.patients.forEach((p) => {
      if (p.status === "waiting" || p.status === "called") {
        counts[p.department] = (counts[p.department] || 0) + 1;
      }
    });

    dbCache.departments.forEach((dept) => {
      dept.activeCount = counts[dept.name] || counts[dept.id] || 0;
    });

    return dbCache.departments;
  },

  addHistory(patientId: string, action: string, notes: string, operator: string): HistoryEntry {
    const newEntry: HistoryEntry = {
      id: "hist_" + Math.random().toString(36).substring(2, 9),
      patientId,
      action,
      timestamp: new Date().toISOString(),
      notes,
      operator,
    };
    dbCache.history.push(newEntry);
    saveDb();
    return newEntry;
  },

  getHistory(patientId: string): HistoryEntry[] {
    return dbCache.history
      .filter((h) => h.patientId === patientId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  },

  getDashboardStats() {
    const patients = dbCache.patients;
    const total = patients.length;
    const critical = patients.filter((p) => p.urgency === "Critical" && p.status === "waiting").length;
    const waiting = patients.filter((p) => p.status === "waiting").length;

    // Calculate simulated/logical waiting time based on priority and queue length
    // Let's create an elegant, realistic wait time mapping:
    // Critical = 2 mins, High = 15 mins, Medium = 45 mins, Low = 90 mins
    let totalWaitTime = 0;
    let waitingCount = 0;
    patients.forEach((p) => {
      if (p.status === "waiting") {
        waitingCount++;
        if (p.urgency === "Critical") totalWaitTime += 5;
        else if (p.urgency === "High") totalWaitTime += 20;
        else if (p.urgency === "Medium") totalWaitTime += 45;
        else totalWaitTime += 90;
      }
    });
    const avgWait = waitingCount > 0 ? Math.round(totalWaitTime / waitingCount) : 0;

    return {
      totalPatients: total,
      criticalPatients: critical,
      waitingPatients: waiting,
      averageWaitingTime: avgWait,
    };
  },
};
