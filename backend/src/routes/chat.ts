import { Router} from "express";
import { generateResponse } from "../services/aiService";
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.post("/", authenticateToken, async (req, res) =>{
  const { prompt } = req.body;

  if(!prompt) {
    return res.status(400).send("Prompt required");
  }
  try {
    const aiResponse = await generateResponse(prompt);

    res.json({
      response: aiResponse
    });

  } catch (error) {
    console.error(error);
    res.status(500).send("AI request failed")
  }
});

export default router;