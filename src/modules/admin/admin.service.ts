import { prisma } from "../../lib/prisma";
import { UserStatus } from "../../../generated/prisma/client";

const userServices = {
  // Get all users with optional search
  getAllUsers: async (search?: string) => {
    try {
      const where = search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { email: { contains: search, mode: "insensitive" } },
              { role: { contains: search, mode: "insensitive" } },
            ],
          }
        : {};

      const users = await prisma.user.findMany({
        where,
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          status: true,
          emailVerified: true,
          phone: true,
          image: true,
          createdAt: true,
          updatedAt: true,
        },
        orderBy: { createdAt: "desc" },
      });
      return { data: users, error: null };
    } catch (error: any) {
      console.error(error);
      return { data: null, error: { message: error.message || "Failed to fetch users" } };
    }
  },

  // Get user details by ID
  getUserById: async (id: string) => {
    try {
      const user = await prisma.user.findUnique({
        where: { id },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          status: true,
          emailVerified: true,
          phone: true,
          image: true,
          createdAt: true,
          updatedAt: true,
        },
      });
      if (!user) throw new Error("User not found");
      return { data: user, error: null };
    } catch (error: any) {
      return { data: null, error: { message: error.message || "Failed to fetch user" } };
    }
  },

  // Update user status or role
  updateUserById: async (id: string, data: { status?: UserStatus; role?: string }) => {
    try {
      const updatedUser = await prisma.user.update({
        where: { id },
        data,
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          status: true,
          emailVerified: true,
          phone: true,
          image: true,
          createdAt: true,
          updatedAt: true,
        },
      });
      return { data: updatedUser, error: null };
    } catch (error: any) {
      return { data: null, error: { message: error.message || "Failed to update user" } };
    }
  },
};

export const adminService = {
  userServices,
};
