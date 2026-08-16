import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { db } from "./server/db.js";
import { PatientMaxHeap, HeapNode } from "./server/algorithm.js";
import { analyzePatientTriage } from "./server/gemini.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Midlewares
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // --- API ROUTES ---

  // Auth Endpoint
  app.post("/api/auth/login", (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
      res.status(400).json({ error: "Username and password are required" });
      return;
    }

    const users = db.getUsers();
    const user = users.find(
      (u) => u.username === username.toLowerCase() && u.passwordHash === password
    );

    if (!user) {
      res.status(401).json({ error: "Invalid username or password" });
      return;
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        role: user.role,
        username: user.username,
      },
    });
  });

  // Patient Registration
  app.post("/api/patient/add", async (req, res) => {
    try {
      const {
        fullName,
        age,
        gender,
        weight,
        height,
        bloodPressure,
        heartRate,
        bodyTemperature,
        oxygenSaturation,
        respiratoryRate,
        painLevel,
        symptoms,
        durationOfSymptoms,
        medicalHistory,
        currentMedicines,
        allergies,
        emergencyContact,
      } = req.body;

      // Validate required inputs
      if (!fullName || !age || !gender || !symptoms) {
        res.status(400).json({ error: "Full Name, Age, Gender, and Symptoms are required" });
        return;
      }

      const patientData = {
        id: "pat_" + Math.random().toString(36).substring(2, 9),
        fullName,
        age: parseInt(age) || 30,
        gender,
        weight: parseFloat(weight) || 70,
        height: parseFloat(height) || 170,
        bloodPressure: bloodPressure || "120/80",
        heartRate: parseInt(heartRate) || 80,
        bodyTemperature: parseFloat(bodyTemperature) || 36.8,
        oxygenSaturation: parseInt(oxygenSaturation) || 98,
        respiratoryRate: parseInt(respiratoryRate) || 16,
        painLevel: parseInt(painLevel) || 1,
        symptoms,
        durationOfSymptoms: durationOfSymptoms || "Unknown",
        medicalHistory: medicalHistory || "None",
        currentMedicines: currentMedicines || "None",
        allergies: allergies || "None",
        arrivalTime: new Date().toISOString(),
        emergencyContact: emergencyContact || "None",
        department: "General Medicine", // Default prior to AI triage
      };

      const patient = db.addPatient(patientData);

      // Trigger asynchronous Gemini AI triage evaluation in a blocking-like way for immediate queue entry
      const aiResult = await analyzePatientTriage(patient);
      db.addAIResult(aiResult);

      const finalizedPatient = db.getPatient(patient.id);
      res.json({ success: true, patient: finalizedPatient, triage: aiResult });
    } catch (e: any) {
      res.status(500).json({ error: e.message || "Failed to register and triage patient" });
    }
  });

  // Edit Patient
  app.post("/api/patient/update", (req, res) => {
    const { id, ...updates } = req.body;
    if (!id) {
      res.status(400).json({ error: "Patient ID is required" });
      return;
    }

    const patient = db.getPatient(id);
    if (!patient) {
      res.status(404).json({ error: "Patient not found" });
      return;
    }

    const updated = db.updatePatient(id, updates);
    res.json({ success: true, patient: updated });
  });

  // Re-run AI analysis
  app.post("/api/triage/analyze", async (req, res) => {
    const { id } = req.body;
    if (!id) {
      res.status(400).json({ error: "Patient ID is required" });
      return;
    }

    const patient = db.getPatient(id);
    if (!patient) {
      res.status(404).json({ error: "Patient not found" });
      return;
    }

    try {
      const aiResult = await analyzePatientTriage(patient);
      db.addAIResult(aiResult);
      const updated = db.getPatient(id);
      res.json({ success: true, patient: updated, triage: aiResult });
    } catch (e: any) {
      res.status(500).json({ error: e.message || "Failed to complete re-triage" });
    }
  });

  // Delete Patient
  app.post("/api/patient/delete", (req, res) => {
    const { id } = req.body;
    if (!id) {
      res.status(400).json({ error: "Patient ID is required" });
      return;
    }

    const success = db.deletePatient(id);
    if (!success) {
      res.status(404).json({ error: "Patient not found" });
      return;
    }

    res.json({ success: true });
  });

  // Patient List (all registered)
  app.get("/api/patient/list", (req, res) => {
    const patients = db.getPatients();
    res.json({ success: true, patients });
  });

  // Priority Queue sorted using Max Heap
  app.get("/api/queue/list", (req, res) => {
    const patients = db.getPatients();
    // Gather all patients still actively waiting
    const waitingPatients = patients.filter((p) => p.status === "waiting");

    // Map to Heap Nodes containing full patient records
    const heapNodes: HeapNode[] = waitingPatients.map((p) => ({
      ...p,
      patientId: p.id,
    }));

    // Instantiate and build Max Heap, then extract sorted array
    const maxHeap = new PatientMaxHeap(heapNodes);
    const sortedQueue = maxHeap.getSortedQueue();

    res.json({ success: true, queue: sortedQueue });
  });

  // Update status (e.g. called, complete, transfer)
  app.post("/api/queue/update", (req, res) => {
    const { patientId, status, department, operator } = req.body;
    if (!patientId || !status) {
      res.status(400).json({ error: "Patient ID and status are required" });
      return;
    }

    const patient = db.getPatient(patientId);
    if (!patient) {
      res.status(404).json({ error: "Patient not found" });
      return;
    }

    const updates: Partial<typeof patient> = { status };
    if (department) {
      updates.department = department;
    }

    const updated = db.updatePatient(patientId, updates);

    // Dynamic logging of queue state
    let logMessage = `Status updated to ${status}`;
    if (status === "transferred" && department) {
      logMessage = `Transferred to department: ${department}`;
    }
    db.addHistory(patientId, status, logMessage, operator || "Staff");

    res.json({ success: true, patient: updated });
  });

  // Fetch patient history logs
  app.get("/api/patient/:id/history", (req, res) => {
    const { id } = req.params;
    const history = db.getHistory(id);
    const aiResult = db.getAIResult(id);
    res.json({ success: true, history, aiResult });
  });

  // Dashboard Summary and Graphs Data
  app.get("/api/dashboard", (req, res) => {
    const stats = db.getDashboardStats();
    const patients = db.getPatients();
    const departments = db.getDepartments();

    // Chart 1: Patients Today (Grouped by hour of arrival)
    const patientsToday = Array.from({ length: 24 }, (_, i) => ({
      hour: `${i.toString().padStart(2, "0")}:00`,
      count: 0,
    }));

    // Chart 2: Urgency Cases counts
    const urgencyCounts = {
      Critical: 0,
      High: 0,
      Medium: 0,
      Low: 0,
    };

    patients.forEach((p) => {
      // Basic hour categorization
      const date = new Date(p.arrivalTime);
      const hour = date.getHours();
      if (hour >= 0 && hour < 24) {
        patientsToday[hour].count += 1;
      }

      if (p.urgency in urgencyCounts) {
        urgencyCounts[p.urgency] += 1;
      }
    });

    res.json({
      success: true,
      stats,
      departments,
      charts: {
        patientsToday,
        urgencyDistribution: Object.entries(urgencyCounts).map(([name, value]) => ({
          name,
          value,
        })),
      },
    });
  });

  // --- VITE MIDDLEWARE OR STATIC SERVING ---

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Emergency Triage System running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
