import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini client lazily
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI | null {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        return null;
      }
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // Check health
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Generate prompt
  app.post("/api/gemini/prompt", async (req, res) => {
    try {
      const { category, customKeywords } = req.body;
      const client = getGeminiClient();

      if (!client) {
        return res.status(200).json({
          success: false,
          error: "API key is missing. Using offline rich catalog instead!"
        });
      }

      const userPrompt = `Please generate an interactive, deeply inspiring and poetic Fashion Design/Haute Couture prompt.
Genre/Focus/Style: ${category || "Conceptual & Structural Dress"}
Additional context/keywords: ${customKeywords || "None"}

Please output strict JSON with fields:
- title: A poetic artistic fashion prompt/concept name in Thai (e.g. "สถาปัตยกรรมสากลบนสตรีตแวร์")
- englishTitle: The English translation/name of the title (e.g. "Structural Metamorphosis in Streetwear")
- category: The fashion style or concept category in Thai (e.g. "แฟชั่นแนวคิดสร้างสรรค์" or "ชุดราตรีสิบห้าชั้น")
- description: A detailed, beautiful step-by-step fashion design instruction/concept suggestion in Thai. Encourage unique fabric treatments, drape structures, silhouette manipulations, or pattern-making details. Make it feel like a real high-end studio project.
- hint: A helpful design tip or trigger question in Thai to overcome pattern-maker's block (e.g., "ลองสังเกตปกคอเสื้อกระดุมเม็ดแรกของคุณเพื่อลดหรือเลื่อนแนวกระดุมในแบบอสมมาตร").
- difficulty: One of 'Easy', 'Medium', 'Challenging' based on the complexity of garment construction/pattern-making.
- colorScheme: A beautiful description in Thai indicating recommended textiles, colors, prints or hardware combinations.

Ensure all Thai texts are beautifully formatted, grammatically precise, and sound highly fashionable. Do not generate generic assignments like "Design a standard shirt." Instead, create evocative, runway-worthy challenges.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userPrompt,
        config: {
          systemInstruction: "You are a world-class fashion designer (couturier) and conceptual clothing professor at a prestigious school who creates highly inspiring, poetic, and premium fashion design prompts targeting draping, pattern development, and runway aesthetics on a Freeform canvas.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: "The artistic title in beautiful Thai language."
              },
              englishTitle: {
                type: Type.STRING,
                description: "Modern english alternative title."
              },
              category: {
                type: Type.STRING,
                description: "Visual art genre/category"
              },
              description: {
                type: Type.STRING,
                description: "In-depth artistic assignment instruction details in Thai."
              },
              hint: {
                type: Type.STRING,
                description: "Creative tip/trigger in Thai to prompt sketching."
              },
              difficulty: {
                type: Type.STRING,
                enum: ["Easy", "Medium", "Challenging"],
                description: "Challenge tier."
              },
              colorScheme: {
                type: Type.STRING,
                description: "Palette inspiration suggested mood."
              }
            },
            required: ["title", "englishTitle", "category", "description", "hint", "difficulty", "colorScheme"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        return res.status(500).json({ error: "Empty response from Gemini." });
      }

      const promptData = JSON.parse(responseText.trim());
      const styledPrompt = {
        id: "ai-" + Date.now(),
        ...promptData,
        isAiGenerated: true
      };

      res.json({ success: true, prompt: styledPrompt });
    } catch (err: any) {
      console.error("Gemini prompt generation error:", err);
      res.status(500).json({
        success: false,
        error: err.message || "Failed to generate prompt with AI"
      });
    }
  });

  // Vite static/middleware integration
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
    console.log(`Server actively running on http://localhost:${PORT}`);
  });
}

startServer();
