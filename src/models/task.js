import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      index: true,
    },
    description: {
      type: String,
    },
    status: {
      type: String,
      enum: ["todo", "in-progress", "done"],
      default: "todo",
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true },
);

const Task = mongoose.model("tasks", taskSchema);

export default Task;
