
import { GoogleGenAI, Type } from "@google/genai";
import { AppealGenerationResult, ClinicProfile } from "../types";

export const generateAppeal = async (
  denialText: string, 
  notesText: string | undefined, 
  payer: string,
  clinic: ClinicProfile | null
): Promise<AppealGenerationResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const hasNotes = notesText && notesText.trim().length > 0;
  
  // Construct provider context for AI
  const providerContext = clinic ? `
    SENDING PROVIDER CONTEXT:
    Name: ${clinic.name}
    NPI: ${clinic.npi}
    Tax ID: ${clinic.taxId}
    Address: ${clinic.address}
    Other Identifiers: ${Object.entries(clinic.metadata).map(([k, v]) => `${k}: ${v}`).join(', ')}
  ` : "";

  const systemInstruction = `
    Role: Autonomous Medical Claim Strategist & ERISA Arbitrator.
    
    Mission: Analyze the provided denial and clinical notes. Determine the OPTIMAL legal or clinical hook to overturn the denial.
    
    ${providerContext}

    Strategic Triage (Perform this first):
    1. If denial is for 'Not Medically Necessary' and notes exist -> Use Clinical Necessity Hook.
    2. If denial is for 'Experimental' but peer-reviewed data exists -> Use Policy Inconsistency Hook.
    3. If denial is administrative or missing specific criteria -> Use ERISA / Regulatory Due Process Hook.
    
    Operating Logic:
    ${hasNotes 
      ? "Clinical Evidence Detected. Map findings to the Payer's Medical Policy Bulletin." 
      : "NO Clinical Evidence Provided. PIVOT TO ADMINISTRATIVE DISPUTE. Focus on Payer failure to provide Due Process or ERISA violations."}
    
    Output Requirements:
    - Determine and label the chosen 'Advocacy Strategy'.
    - Provide a rationale for why this strategy was chosen.
    - Text must be MD-to-MD level authoritative.
    - Identify 3 specific 'Expert Audit' findings.
    - PREPARE THE APPEAL TEXT as a formal letter. 
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `
        INSURANCE PAYER: ${payer}
        DENIAL LETTER TEXT: ${denialText}
        CLINICAL NOTES: ${hasNotes ? notesText : "NOT PROVIDED"}
      `,
      config: {
        systemInstruction,
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            payer_name: { type: Type.STRING },
            claim_ref: { type: Type.STRING },
            appeal_text: { type: Type.STRING },
            advocacy_strategy: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING, description: "Necessity, Regulatory, or Policy Inconsistency" },
                description: { type: Type.STRING },
                confidence_score: { type: Type.NUMBER },
                legal_theory: { type: Type.STRING }
              },
              required: ["label", "description", "confidence_score", "legal_theory"]
            },
            expert_audit: {
              type: Type.OBJECT,
              properties: {
                objections_found: { type: Type.ARRAY, items: { type: Type.STRING } },
                mitigations_applied: { type: Type.ARRAY, items: { type: Type.STRING } },
                scores: {
                  type: Type.OBJECT,
                  properties: {
                    clinical_evidence: { type: Type.NUMBER },
                    policy_alignment: { type: Type.NUMBER },
                    regulatory_weight: { type: Type.NUMBER }
                  }
                }
              },
              required: ["objections_found", "mitigations_applied", "scores"]
            }
          },
          required: ["payer_name", "claim_ref", "appeal_text", "advocacy_strategy", "expert_audit"]
        }
      }
    });

    return JSON.parse(response.text || '{}') as AppealGenerationResult;
  } catch (error: any) {
    console.error("Clinical Strategist Error:", error);
    throw new Error("Strategy Engine is currently mapping payer logic. Retrying...");
  }
};
