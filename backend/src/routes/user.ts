import {Router} from "express";
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.get("/profile", authenticateToken,
  (req, res) => {
    const user = (req as any).user;

    res.json({
      message: "Protected route accessed",
      user
    });
  }
);

export default router;