import Task from "../models/Task.js";
import User from "../models/User.js";

/* ADMIN CREATE TASK  */
export const createTask = async (req, res) => {
  try {
    const { title, description, assignedTo } = req.body;

    const task = await Task.create({
      title,
      description,
      assignedTo: assignedTo || null,
      createdBy: req.user._id, // ADMIN
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/*  ADMIN- GET ALL TASKS  */
export const getTasks = async (req, res) => {
  try {
    const { status } = req.query;

    const filter = {};

    if (status) {
      filter.status = status;
    }

    const tasks = await Task.find(filter)
      .populate("assignedTo", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    console.error("GET TASKS ERROR:", error);
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
};

/* USER: SEE ALL ADMIN TASKS */
export const getUserTasks = async (req, res) => {
  try {
    // find admin ids
    const admins = await User.find({ role: "admin" }).select("_id");
    const adminIds = admins.map(a => a._id);

    const tasks = await Task.find({
      createdBy: { $in: adminIds }, 
    })
      .populate("assignedTo", "name email")
      .populate("createdBy", "name role")
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* USER STATS  */
export const getUserStats = async (req, res) => {
  try {
    const admins = await User.find({ role: "admin" }).select("_id");
    const adminIds = admins.map(a => a._id);

    const tasks = await Task.find({
      createdBy: { $in: adminIds },
    });

    res.json({
      total: tasks.length,
      pending: tasks.filter(t => t.status === "Pending").length,
      progress: tasks.filter(t => t.status === "In Progress").length,
      completed: tasks.filter(t => t.status === "Completed").length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* UPDATE STATUS  */
export const updateTaskStatus = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (
      task.assignedTo?.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    task.status = req.body.status;
    await task.save();

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DASHBOARD STATS (ADMIN + USER)
export const getDashboardStats = async (req, res) => {
  try {
    const tasks = await Task.find();

    res.json({
      total: tasks.length,
      pending: tasks.filter(t => t.status === "Pending").length,
      progress: tasks.filter(t => t.status === "In Progress").length,
      completed: tasks.filter(t => t.status === "Completed").length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
/* DELETE TASK */
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    //  admin delete tasks
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can delete tasks" });
    }

    await task.deleteOne();

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
