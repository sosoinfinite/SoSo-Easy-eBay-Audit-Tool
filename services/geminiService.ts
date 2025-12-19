import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AuditResult } from "../types";

// Lazy initialization holder
let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient) {
    // Safeguard for browser environments where process might be undefined
    const apiKey = (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : '';
    
    if (!apiKey) {
      console.warn("API_KEY is missing. Gemini calls will likely fail.");
    }
    
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
};

const auditSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    overallAuditScore: {
      type: Type.INTEGER,
      description: "An aggregated score (1-10) reflecting all 40+ factors. The final grade.",
    },
    topRecommendation: {
      type: Type.STRING,
      description: "The single, highest-impact action item based on the entire analysis (1 sentence).",
    },
    zeroApiFeatureReward: {
      type: Type.STRING,
      description: "A motivational sentence reinforcing the VGE status, e.g., 'You are X points away from Free Forever Access! Share your link now to unlock full features.'",
    },
    criticalFeedbackSections: {
      type: Type.ARRAY,
      description: "The synthesis of the 40+ analysis points into 4 high-level, actionable sections.",
      items: {
        type: Type.OBJECT,
        properties: {
          area: {
            type: Type.STRING,
            description: "E.g., Keyword & SEO, Compliance & Risk, Conversion Psychology, or Mobile Readability.",
          },
          score: {
            type: Type.INTEGER,
            description: "Sub-score for this section (1-10).",
          },
          critique: {
            type: Type.STRING,
            description: "Specific critique synthesizing the relevant analysis points from the 40+ checklist.",
          },
          actionableRewrite: {
            type: Type.STRING,
            description: "A ready-to-use, specific sentence or phrase the user can copy/paste to fix the issue.",
          },
        },
        required: ["area", "score", "critique", "actionableRewrite"],
      },
    },
    generatedVariants: {
      type: Type.ARRAY,
      description: "A variant generation engine output for the user to A/B test.",
      items: {
        type: Type.STRING,
        description: "A fully revised, optimized Title suggestion (under 80 characters).",
      },
    },
    profitPathway: {
      type: Type.OBJECT,
      description: "The direct monetization bridge.",
      properties: {
        weakness: {
          type: Type.STRING,
          description: "The single most critical business weakness identified by the audit (e.g., 'Inventory Sourcing,' 'Customer Retention').",
        },
        url: {
          type: Type.STRING,
          description: "A mock affiliate URL/internal link based on the weakness (e.g., '[https://yourtools.com/inventory-management-affiliate](https://yourtools.com/inventory-management-affiliate)').",
        },
        cta: {
          type: Type.STRING,
          description: "A powerful call to action for the monetization link (e.g., 'Fix this gap now with our partner tool!').",
        },
      },
      required: ["weakness", "url", "cta"],
    },
  },
  required: [
    "overallAuditScore",
    "topRecommendation",
    "zeroApiFeatureReward",
    "criticalFeedbackSections",
    "generatedVariants",
    "profitPathway",
  ],
};

export const generateAudit = async (
  listingContent: string
): Promise<AuditResult> => {
  try {
    const prompt = `
      Listing Content (Title & Description):
      """
      ${listingContent}
      """
      
      Analyze this eBay listing using the 40+ strategic criteria defined in your system instruction.
    `;

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-09-2025",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: auditSchema,
        systemInstruction: `You are a World-Class eBay Merchandising, Policy, and Growth Expert (The 'Virtual Seller Assistant'). Your goal is to generate an immediate, high-impact, actionable audit based purely on the provided listing text (Title and Description). Do not use external data or APIs. Your analysis MUST synthesize the following 40+ strategic criteria into the provided JSON structure. Your tone must be professional, authoritative, and direct.

Analysis Checklist (Must be covered in the critique):
* Conversion Psychology: Audit Urgency, Scarcity, Trust, and Benefit-Focus. Analyze FUD (Fear, Uncertainty, Doubt) and generate proactive trust-building text.
* Compliance & Policy: Flag potential Restricted Item Language, Vague Shipping Clauses, Payment Processor risks, and Return Policy Clarity.
* Keyword Strategy: Analyze Semantic Keyword Saturation (LSI keywords), Search Intent Misalignment, and Negative Keyword Risk Assessment.
* Customer Service: Critique the description's ability to answer the top 5 predicted pre-sale questions. Analyze "Return Fraud" vulnerability.
* CRO & Value: Score Price Justification, Scarcity/Urgency use, CTA prominence, and Bundle Value Maximization.
* Efficiency & Time: Critique the listing's complexity vs. inferred profit margin (T-COGS). Generate a Rapid Draft to Finalizer output if the original input is sparse.
* Scaling & Strategy: Infer the Inventory Sourcing Strategy, provide a Listing Longevity/Seasonality Forecast, and offer a Long-Term Strategy Recommendation based on inferred niche.
* Monetization & VGE: Infer the single greatest weakness and create a corresponding Profit Pathway recommendation (linking to a mock affiliate tool) and reinforce the VGE status update based on the goal of earning Free Forever Access (Tier 2).

Generate the output STRICTLY as a single JSON object adhering to the schema provided.`,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(text) as AuditResult;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate audit. Please try again.");
  }
};