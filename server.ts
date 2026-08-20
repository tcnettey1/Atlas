import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client safely on the server side
  const getGenAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  };

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      serverTime: new Date().toISOString(),
      aiConfigured: Boolean(process.env.GEMINI_API_KEY)
    });
  });

  // AI Shopping Assistant & Copilot Endpoint
  app.post("/api/ai/assistant", async (req, res) => {
    try {
      const { prompt, userUniversity, contextProducts } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      const ai = getGenAI();

      if (!ai) {
        // High quality fallback smart responder if GEMINI_API_KEY is not set yet
        const lower = prompt.toLowerCase();
        let fallbackText = `Here are my top student recommendations at ${userUniversity || 'your campus'}:\n\n`;
        
        if (lower.includes("laptop") || lower.includes("computer") || lower.includes("macbook")) {
          fallbackText += `• **Apple MacBook Air M3 (13-inch)**: Best all-around laptop for students. Currently discounted by 15% at **CampusTech Direct** ($1,099 vs $1,299 MSRP).\n• **Price Comparison Tip**: CampusTech offers free 2-hour campus locker pickup compared to 3-day shipping from Apple Official.`;
        } else if (lower.includes("gift") || lower.includes("birthday") || lower.includes("care package")) {
          fallbackText += `• **Exam Season Student Survival Care Package**: Handpicked organic snacks, matcha tea, study vitamins, and custom greeting card for $45 at **Campus Fresh Express**.\n• **Express Gift Option**: Includes custom ribbon and scheduled dorm doorstep delivery!`;
        } else if (lower.includes("coffee") || lower.includes("food") || lower.includes("eat")) {
          fallbackText += `• **GreenBites Organic Café**: Try the *Superfood Quinoa & Avocado Power Bowl* ($12.50) or *Iced Oat Milk Lavender Latte* ($5.25).\n• Delivery time: 15-25 min direct to dorms.`;
        } else {
          fallbackText += `Project Atlas AI Assistant is ready to help! You can ask me to compare product prices across vendors, find student discounts, create gift bundles, or locate rental gear.`;
        }

        return res.json({
          reply: fallbackText,
          isFallback: true
        });
      }

      const systemInstruction = `
You are "Atlas AI Copilot", the intelligent AI shopping assistant for Project Atlas — the global university multi-vendor marketplace super app.
Your goals:
1. Help university students and consumers find the best deals, compare vendor prices, select rental vs buying, curate gift care packages, and order food/groceries.
2. Be concise, friendly, helpful, and transparent.
3. Highlight student discounts, campus pickup options, and multi-vendor price differences.
4. User's University: ${userUniversity || 'Stanford University'}.
      `.trim();

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      return res.json({
        reply: response.text || "I found some great student deals for you!",
        isFallback: false
      });

    } catch (error: any) {
      console.error("Error in AI Assistant route:", error);
      res.status(500).json({ error: error.message || "Failed to process AI query" });
    }
  });

  // Smart Price Comparison Endpoint
  app.post("/api/ai/compare", async (req, res) => {
    try {
      const { itemTitle, vendorsData } = req.body;
      const ai = getGenAI();

      if (!ai) {
        return res.json({
          verdict: "CampusTech Direct offers the lowest overall price ($1,099 with 15% student discount) and fastest 2-hour locker delivery.",
          savings: "$100 savings compared to Apple Official",
          bestVendor: "CampusTech Direct"
        });
      }

      const prompt = `Compare these vendor listings for "${itemTitle}" and provide a 2-sentence student recommendation on which vendor gives the best value, factoring price, student discount, and delivery speed.\nListings: ${JSON.stringify(vendorsData)}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
      });

      return res.json({
        verdict: response.text || "CampusTech Direct provides the optimal combination of student discount and instant campus delivery.",
      });

    } catch (error: any) {
      console.error("Error in compare route:", error);
      res.status(500).json({ error: "Failed to perform comparison" });
    }
  });

  // Vite development middleware or static production serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Project Atlas] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
