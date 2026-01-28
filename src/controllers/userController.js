import User from "../models/User.js";

// GET all users (admin only)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({role: "user"}).select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
