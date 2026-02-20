import { Request, Response } from "express";
import { adminService } from "./admin.service";

// GET all users with optional search
const getAllUsers = async (req: Request, res: Response) => {
  const search = req.query.search as string | undefined;
  const { data, error } = await adminService.userServices.getAllUsers(search);
  if (error) return res.status(500).json({ message: error.message });
  res.status(200).json(data);
};

// GET user details
const getUserDetails = async (req: Request, res: Response) => {
  const id = req.params.id;
  const { data, error } = await adminService.userServices.getUserById(id);
  if (error) return res.status(404).json({ message: error.message });
  res.status(200).json(data);
};

// PUT update user (status or role)
const updateUser = async (req: Request, res: Response) => {
  const id = req.params.id;
  const { status, role } = req.body; // e.g., { status: 'BANNED', role: 'TUTOR' }
  const { data, error } = await adminService.userServices.updateUserById(id, { status, role });
  if (error) return res.status(400).json({ message: error.message });
  res.status(200).json(data);
};

export const adminController = {
  getAllUsers,
  getUserDetails,
  updateUser,
};
