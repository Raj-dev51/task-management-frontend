import express from "express";
import { getAllUsers } from "../controllers/userController.js";
import protect  from "../middlewares/authMiddleware.js";
import { adminOnly } from "../middlewares/roleMiddleware.js";

const router = express.Router();


router.get("/", protect, adminOnly, getAllUsers);

export default router;
