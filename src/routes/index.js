import express from "express";
import {
  createTask,
  getTasks,
  updateTaskStatus,
  getStats,
} from "../controllers/task.js";
import validate from "../middlewares/validate.js";
import { createTaskSchema } from "../validators/task.js";
import { getActivities } from "../controllers/activity.js";

const router = express.Router();

router.post("/", validate(createTaskSchema), createTask);
router.get("/", getTasks);
router.patch("/:id/status", updateTaskStatus);
router.get("/stats", getStats);
router.get("/activities", getActivities);

export default router;
