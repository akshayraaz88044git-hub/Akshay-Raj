import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Gemini SDK with User-Agent for telemetry
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
}) : null;

// API Route for Analyzing Community Issue Data
app.post("/api/analyze", async (req, res) => {
  try {
    const { issues, rawText } = req.body;

    if (!ai) {
      return res.status(500).json({ 
        error: "Gemini API key is not configured. Please add GEMINI_API_KEY in the Secrets panel." 
      });
    }

    // Construct robust prompt with either structured issues list or raw text
    let dataDescription = "";
    if (issues && Array.isArray(issues) && issues.length > 0) {
      dataDescription = `Here is a structured list of community issues in JSON format:\n${JSON.stringify(issues, null, 2)}`;
    } else if (rawText && typeof rawText === 'string' && rawText.trim() !== '') {
      dataDescription = `Here is an unstructured block of community issue reports, complaints, or text data:\n${rawText}`;
    } else {
      return res.status(400).json({ error: "No community issue data was provided for analysis." });
    }

    const prompt = `
You are an expert Community Impact Analyst and Senior Municipal Operations Advisor.
Analyze the following community issue dataset and perform a comprehensive impact analysis.

${dataDescription}

Your task is to generate:
1. Key statistics: Total reported, resolved, in progress, open, and average resolution time in days. Also, provide a priority count breakdown (Critical, High, Medium, Low).
2. Resolution rate analysis: Provide an overall rate, breakdowns by category and by priority, and a high-level summary explaining the dynamics (e.g., why certain sectors perform better).
3. Area-wise insights: Group the issues by geographic/administrative area (e.g., Downtown, Westside, Northside, Eastside, etc. - identify these from the input, or categorize them logically). Provide a count of issues, resolved count, primary category, a visual status color ('emerald' for high resolution, 'amber' for in-progress/moderate, 'rose' for lagging, 'blue' for new), and a professional 2-3 sentence AI insight detailing localized challenges and achievements.
4. Monthly trends: Provide month-over-month volumes of reported and resolved issues, with 1-2 sentence descriptions of the monthly patterns. Ensure this reflects a logical progression over time (e.g., consecutive months).
5. Actionable municipal recommendations: Generate 3 highly specific, creative, and actionable recommendations. Each must have an ID (e.g., REC-001), specific title, target area, priority ('High' | 'Medium' | 'Low'), numerical Impact Score (1-10) and Effort Score (1-10), estimated cost bracket ('$' | '$$' | '$$$'), clear actionable steps (2-3 list items), and a benefit description.

Ensure your JSON response adheres strictly to the defined schema. Be highly analytical, specific to the actual data provided, and write realistic, professional recommendations.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a professional city dashboard analyst who provides high-fidelity, metrics-driven municipal and community analysis reports in structured JSON formats.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            keyStatistics: {
              type: Type.OBJECT,
              properties: {
                totalIssues: { type: Type.INTEGER },
                resolvedIssues: { type: Type.INTEGER },
                inProgressIssues: { type: Type.INTEGER },
                openIssues: { type: Type.INTEGER },
                averageResolutionDays: { type: Type.NUMBER },
                priorityBreakdown: {
                  type: Type.OBJECT,
                  properties: {
                    critical: { type: Type.INTEGER },
                    high: { type: Type.INTEGER },
                    medium: { type: Type.INTEGER },
                    low: { type: Type.INTEGER }
                  },
                  required: ["critical", "high", "medium", "low"]
                }
              },
              required: ["totalIssues", "resolvedIssues", "inProgressIssues", "openIssues", "averageResolutionDays", "priorityBreakdown"]
            },
            resolutionRate: {
              type: Type.OBJECT,
              properties: {
                overallRate: { type: Type.NUMBER, description: "Percentage from 0 to 100" },
                byCategory: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      category: { type: Type.STRING },
                      rate: { type: Type.NUMBER, description: "Resolution rate percentage from 0 to 100" }
                    },
                    required: ["category", "rate"]
                  }
                },
                byPriority: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      priority: { type: Type.STRING },
                      rate: { type: Type.NUMBER, description: "Resolution rate percentage from 0 to 100" }
                    },
                    required: ["priority", "rate"]
                  }
                },
                summaryText: { type: Type.STRING }
              },
              required: ["overallRate", "byCategory", "byPriority", "summaryText"]
            },
            areaWiseInsights: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  areaName: { type: Type.STRING },
                  issueCount: { type: Type.INTEGER },
                  resolvedCount: { type: Type.INTEGER },
                  primaryCategory: { type: Type.STRING },
                  statusColor: { type: Type.STRING, description: "Must be 'emerald', 'amber', 'rose', or 'blue'" },
                  aiInsightText: { type: Type.STRING }
                },
                required: ["areaName", "issueCount", "resolvedCount", "primaryCategory", "statusColor", "aiInsightText"]
              }
            },
            monthlyTrends: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  month: { type: Type.STRING },
                  reportedCount: { type: Type.INTEGER },
                  resolvedCount: { type: Type.INTEGER },
                  trendDescription: { type: Type.STRING }
                },
                required: ["month", "reportedCount", "resolvedCount", "trendDescription"]
              }
            },
            improvementRecommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  area: { type: Type.STRING },
                  priority: { type: Type.STRING, description: "Must be 'High', 'Medium', or 'Low'" },
                  impactScore: { type: Type.INTEGER },
                  effortScore: { type: Type.INTEGER },
                  estimatedCost: { type: Type.STRING, description: "Must be '$', '$$', or '$$$'" },
                  actionableSteps: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  benefitDescription: { type: Type.STRING }
                },
                required: ["id", "title", "area", "priority", "impactScore", "effortScore", "estimatedCost", "actionableSteps", "benefitDescription"]
              }
            }
          },
          required: ["keyStatistics", "resolutionRate", "areaWiseInsights", "monthlyTrends", "improvementRecommendations"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Received empty response from Gemini API.");
    }

    const parsedData = JSON.parse(resultText.trim());
    return res.json(parsedData);
  } catch (error: any) {
    console.error("Analysis Error:", error);
    return res.status(500).json({ 
      error: "Failed to analyze community issue data.",
      details: error?.message || String(error)
    });
  }
});

// Configure Vite or Static Asset Serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode with Vite Middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode with Compiled Static Assets
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT} [${process.env.NODE_ENV || 'development'}]`);
  });
}

startServer();
