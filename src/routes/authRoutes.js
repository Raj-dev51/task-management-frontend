import express from "express";
import protect from "../middlewares/authMiddleware.js";
import {
  registerUser,
  loginUser,
  setUserRole,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", registerUser);
router.post("/login", loginUser);

router.put("/set-role", protect, setUserRole);
router.get("/me", protect, (req, res) => res.json(req.user));

export default router;
