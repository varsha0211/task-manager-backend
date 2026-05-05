import Activity from "../models/activity.js";
import { getIO } from "../socket.js";

export const createActivity = async (data) => {
  const activity = await Activity.create(data);

  // emit activity event
  getIO().emit("activityCreated", activity);

  return activity;
};
