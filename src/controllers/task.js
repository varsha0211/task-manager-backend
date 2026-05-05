import {
  createTaskService,
  getTasksService,
  updateTaskStatusService,
  getStatsService,
} from "../services/task.js";

export const createTask = async (req, res) => {
  try {
    const task = await createTaskService(req.body);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getTasks = async (req, res) => {
  try {
    const tasks = await getTasksService(req.query);
    res.json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    console.log("Error in getTasks: ", error);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const task = await updateTaskStatusService(req.params.id, status);
    res.json({
      success: true,
      message: "Status updated",
      data: task,
    });
  } catch (error) {
    console.log("Error in getTasks: ", error);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

export const getStats = async (req, res) => {
  try {
    const stats = await getStatsService();
    res.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.log("Error in getTasks: ", error);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
