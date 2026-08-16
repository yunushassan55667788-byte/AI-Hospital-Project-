import { GoogleGenAI, Type } from "@google/genai";
import { Patient, AIResult } from "./db.js";

// Initialize Gemini client lazy-loaded and safely
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is not defined. Falling back to rule-based triage simulator.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Medical fallback algorithm in case Gemini key is missing or fails
function getMockTriage(patient: Patient): AIResult {
  let score = 20; // Default Low
  let urgency: "Critical" | "High" | "Medium" | "Low" = "Low";
  let reason = "Standard triage assigned based on general symptoms.";
  const possibleConditions: string[] = ["General pain or discomfort"];
  let department = "General Medicine";
  let recommendedResponse = "Within 4 hours";

  // Check oxygen levels
  if (patient.oxygenSaturation < 90) {
    score = 95;
    urgency = "Critical";
    reason = `Severe oxygen saturation drop (${patient.oxygenSaturation}%). High risk of respiratory failure.`;
    possibleConditions.push("Respiratory distress", "Severe hypoxia");
    department = "ICU";
    recommendedResponse = "Immediate";
  }
  // Check chest pain/heart rate
  else if (
    (patient.symptoms.toLowerCase().includes("chest pain") ||
      patient.symptoms.toLowerCase().includes("heart attack")) &&
    patient.heartRate > 100
  ) {
    score = 92;
    urgency = "Critical";
    reason = "Chest pain accompanied by tachycardia. Rule out acute myocardial infarction.";
    possibleConditions.push("Acute Coronary Syndrome", "Myocardial Infarction");
    department = "Cardiology";
    recommendedResponse = "Immediate";
  }
  // High Pain Level and pain duration
  else if (patient.painLevel >= 8) {
    score = 75;
    urgency = "High";
    reason = `Severe pain reported (Level ${patient.painLevel}/10). Needs immediate assessment.`;
    possibleConditions.push("Severe acute pain", "Potential fracture or internal inflammation");
    department = "Emergency Medicine";
    recommendedResponse = "Within 15 minutes";
  }
  // Pediatric safety
  else if (patient.age < 12) {
    score = 55;
    urgency = "Medium";
    reason = "Pediatric patient requiring assessment.";
    department = "Pediatrics";
    recommendedResponse = "Within 1 hour";
  }
  // High blood pressure or high temp
  else if (patient.bodyTemperature > 39) {
    score = 60;
    urgency = "Medium";
    reason = `High fever (${patient.bodyTemperature}°C) pointing to potential severe infection.`;
    possibleConditions.push("High grade pyrexia", "Sepsis screen required");
    department = "General Medicine";
    recommendedResponse = "Within 1 hour";
  }

  return {
    patientId: patient.id,
    urgency,
    priorityScore: score,
    department,
    possibleConditions,
    recommendedResponse,
    reason,
    timestamp: new Date().toISOString(),
  };
}

export async function analyzePatientTriage(patient: Patient): Promise<AIResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.log("No valid GEMINI_API_KEY found, running rule-based triage simulator.");
    return getMockTriage(patient);
  }

  try {
    const ai = getGeminiClient();

    const systemInstruction = `You are an emergency medical triage assistant.
Analyze the patient vitals and symptoms to perform a safe educational triage assessment.
You must return a valid structured JSON object.
Do not diagnose with absolute certainty, use clinical terms like "Suspected", "Rule out", or "Possible".
Do not include any markdown format (such as \`\`\`json), explanations, or surrounding text. Only output the JSON structure requested.`;

    const prompt = `Patient Details:
Full Name: ${patient.fullName}
Age: ${patient.age}
Gender: ${patient.gender}
Weight: ${patient.weight}kg, Height: ${patient.height}cm
Vitals:
- Blood Pressure: ${patient.bloodPressure}
- Heart Rate: ${patient.heartRate} bpm
- Body Temperature: ${patient.bodyTemperature} °C
- Oxygen Saturation: ${patient.oxygenSaturation}%
- Respiratory Rate: ${patient.respiratoryRate} bpm
Clinical:
- Pain Level: ${patient.painLevel}/10
- Symptoms: ${patient.symptoms}
- Duration of Symptoms: ${patient.durationOfSymptoms}
- Medical History: ${patient.medicalHistory}
- Current Medications: ${patient.currentMedicines}
- Allergies: ${patient.allergies}

Estimate:
1. Urgency: Must be exactly one of "Critical", "High", "Medium", "Low".
2. Priority Score: 0 to 100 based on acuity level (higher means more urgent).
3. Recommended Department: Must be exactly one of "Emergency Medicine", "Cardiology", "Neurology", "Orthopedics", "Pediatrics", "General Medicine", "ICU".
4. Possible Conditions: List 2-3 suspected/rule-out conditions.
5. Recommended Response Time: Standard wording (e.g., "Immediate", "Within 15 minutes", "Within 1 hour", "Within 4 hours").
6. Reason: Provide a 1-sentence brief triage logic explaining why they received this priority.`;

    let response;
    let attempts = 0;
    const maxAttempts = 3;

    while (attempts < maxAttempts) {
      try {
        response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                urgency: {
                  type: Type.STRING,
                  description: 'Acuity tier. Must be exactly "Critical", "High", "Medium", or "Low".',
                },
                priority_score: {
                  type: Type.INTEGER,
                  description: "A scale from 0 (lowest urgency) to 100 (resuscitation/immediate life threat).",
                },
                department: {
                  type: Type.STRING,
                  description: 'Target medical unit. Must be "Emergency Medicine", "Cardiology", "Neurology", "Orthopedics", "Pediatrics", "General Medicine", or "ICU".',
                },
                possible_conditions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "List of suspected medical possibilities.",
                },
                recommended_response: {
                  type: Type.STRING,
                  description: "E.g., Immediate, Within 15 minutes, Within 1 hour, or Within 4 hours.",
                },
                reason: {
                  type: Type.STRING,
                  description: "A concise 1-sentence clinical explanation for this triage decision.",
                },
              },
              required: ["urgency", "priority_score", "department", "possible_conditions", "recommended_response", "reason"],
            },
          },
        });
        break; // Success! Break out of retry loop
      } catch (err: any) {
        attempts++;
        if (attempts >= maxAttempts) {
          throw err; // Out of attempts, escalate to fallback handler
        }
        console.warn(`Gemini API attempt ${attempts} failed: ${err.message || err}. Retrying in ${attempts}s...`);
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempts));
      }
    }

    const responseText = response?.text || "";
    const cleanedJson = responseText.trim();
    const result = JSON.parse(cleanedJson);

    // Map AI JSON field casing to DB interface casing
    return {
      patientId: patient.id,
      urgency: result.urgency || "Low",
      priorityScore: Number(result.priority_score) || 10,
      department: result.department || "General Medicine",
      possibleConditions: result.possible_conditions || [],
      recommendedResponse: result.recommended_response || "Within 4 hours",
      reason: result.reason || "Triage complete.",
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Gemini triage generation failed. Running fallback mock engine...", error);
    return getMockTriage(patient);
  }
}
