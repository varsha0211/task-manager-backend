import Task from "../models/task.js";
import { getIO } from "../socket.js";
import { createActivity } from "./activity.js";

// Create task
export const createTaskService = async (data) => {
  const task = await Task.create(data);

  // Activity using socket
  await createActivity({
    taskId: task._id,
    action: "created",
    message: `Task "${task.title}" created`,
  });
  // Emit event
  getIO().emit("taskCreated", task);
  return task;
};

export const getTasksService = async (query) => {
  const { status, groupByStatus } = query;

  // filter by status (optional)
  const filter = {};
  if (status) {
    filter.status = status;
  }

  if (groupByStatus === "true") {
    // group tasks by status
    return await Task.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$status",
          tasks: { $push: "$$ROOT" },
        },
      },
    ]);
  }

  return await Task.find(filter).sort({ createdAt: -1 });
};

// Update Task Status
export const updateTaskStatusService = async (taskId, status) => {
  const task = await Task.findById(taskId);

  if (!task) {
    throw new Error("Task not found");
  }

  task.status = status;
  await task.save();

  // activity
  await createActivity({
    taskId: task._id,
    action: "status_changed",
    message: `Task "${task.title}" updated to ${status}`,
  });

  // emit event
  getIO().emit("taskUpdated", task);

  return task;
};

// Get Stats
export const getStatsService = async () => {
  const totalTasks = await Task.countDocuments();

  const statusCount = await Task.aggregate([
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    },
  ]);

  const mostCommonTag = await Task.aggregate([
    { $unwind: "$tags" },
    {
      $group: {
        _id: "$tags",
        count: { $sum: 1 },
      },
    },
    { $sort: { count: -1 } },
    { $limit: 1 },
  ]);

  return {
    totalTasks,
    statusCount,
    mostCommonTag: mostCommonTag[0] || null,
  };
};
