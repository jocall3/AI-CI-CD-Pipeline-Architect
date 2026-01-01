
import { GoogleGenAI, Type } from "@google/genai";
import { PipelineConfig, GenerationResult } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async generatePipeline(params: PipelineConfig): Promise<GenerationResult> {
    const prompt = `
      As a world-class Senior DevOps Engineer and Security Architect at Citibank Demo Business Inc., 
      generate a production-grade CI/CD pipeline configuration.

      INPUT SPECIFICATIONS:
      - Platform: ${params.platform}
      - Cloud Provider: ${params.provider}
      - Deployment Strategy: ${params.strategy}
      - Core Requirement: ${params.description}
      - Requested Security Scans: ${params.scans.join(", ")}
      - Cost Optimization Enabled: ${params.costOptimization}

      YOUR OUTPUT MUST BE A JSON OBJECT WITH THE FOLLOWING STRUCTURE:
      {
        "config": "The full code/yaml/json for the CI/CD pipeline configuration",
        "securityInsights": ["List of specific security vulnerabilities or hardening steps identified"],
        "costAnalysis": "A brief analysis of infrastructure cost implications and optimization tips",
        "complianceReport": "Brief summary of how this pipeline aligns with enterprise standards like SOC2/GDPR"
      }
      
      Respond only with the JSON object.
    `;

    const response = await this.ai.models.generateContent({
      model: params.model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            config: { type: Type.STRING },
            securityInsights: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            costAnalysis: { type: Type.STRING },
            complianceReport: { type: Type.STRING }
          },
          required: ["config", "securityInsights", "costAnalysis", "complianceReport"]
        }
      }
    });

    try {
      const result = JSON.parse(response.text || '{}') as GenerationResult;
      return result;
    } catch (e) {
      console.error("Failed to parse AI response:", response.text);
      throw new Error("Invalid response format from AI.");
    }
  }
}

export const geminiService = new GeminiService();
