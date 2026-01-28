import express from "express";
import protect from "../middlewares/authMiddleware.js";
import { adminOnly } from "../middlewares/roleMiddleware.js";

import {
    createTask,
    getTasks,
    getUserTasks,
    getUserStats,
    updateTaskStatus,
    getDashboardStats,
} from "../controllers/taskController.js";
import { deleteTask } from "../controllers/taskController.js";

const router = express.Router();

/* ADMIN */
router.post("/", protect, adminOnly, createTask);
router.get("/", protect, adminOnly, getTasks);

/* USER */
router.get("/my", protect, getUserTasks);
router.get("/my/stats", protect, getUserStats);
router.get("/stats", protect, getDashboardStats);


/* COMMON */
router.put("/:id/status", protect, updateTaskStatus);
router.delete("/:id", protect, adminOnly, deleteTask);


export default router;
