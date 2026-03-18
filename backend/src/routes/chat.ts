import { Router} from "express";
import { generateResponse } from "../services/aiService";
import { authenticateToken } from '../middleware/authMiddleware';
import { searchWeb } from '../services/searchService';

const router = Router();

router.post("/", authenticateToken, async (req, res) =>{
  const { prompt } = req.body;

  if(!prompt) {
    return res.status(400).send("Prompt required");
  }
  try {
    // const aiResponse = await generateResponse(prompt);
    const searchResults = await searchWeb(prompt)

    const context = searchResults
  .map((r: any) => `Title: ${r.title}\nContent: ${r.content}\nSource: ${r.url}`)
  .join("\n\n");

    const aiResponse = await generateResponse([
      {
        role: "system",
        content: `You are a research assistant.

    You MUST use the provided sources to answer.

    If sources are provided:
    - Base your answer ONLY on them
    - Cite them clearly
    - Do NOT invent information

    Sources:
    ${context}`
      },
      {
        role: "user",
        content: prompt
      }
    ]);

  
    res.json({
      response: aiResponse,
      sources:searchResults
    });

  } catch (error) {
    console.error(error);
    res.status(500).send("AI request failed")
  }
});

export default router;