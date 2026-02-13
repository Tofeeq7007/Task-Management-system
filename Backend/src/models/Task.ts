import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,

    urgency: { type: Number, min: 0, max: 10 },
    importance: { type: Number, min: 0, max: 10 },
    effort: { type: Number, min: 0, max: 10 },

    deadline: Date,

    dependencies: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Task" }
    ],

    score: { type: Number, index: true },

    workspace: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
      index: true
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);


const Task = mongoose.model("Task", taskSchema);

export default Task;