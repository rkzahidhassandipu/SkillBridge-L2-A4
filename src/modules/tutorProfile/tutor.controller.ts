import { Request, Response } from "express";
import { tutorProfileServices } from "./tutor.services";
import { success } from "better-auth";
import { UserStatus } from "../../../generated/prisma/client";

const createTutorProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { bio, pricePerHour, categoryIds } = req.body;

    const profile = await tutorProfileServices.createTutorProfile(
      userId,
      bio,
      pricePerHour,
      categoryIds,
    );
    res.status(201).json({
        success: true,
        profile
    })
  } catch (error: any) {
    res.status(400).json({
        success: false,
        message: error.message
    })
  }
};


const getMyTUtorProfile = async (req: Request, res: Response) => {
    try {
        const userId = req.user!.id;

        const profile = await tutorProfileServices.getTutorProfileByUserId(userId);

        res.json({
            success: true,
            profile
        })
    } catch (error: any) {
        res.status(404).json({
            success: false,
            message: error.message
        })
    }
}

const updateTutorProfile = async (req: Request, res: Response) => {
    try {
        const userId = req.user!.id;

        const {bio, pricePerHour, categoryIds} = req.body;

        const profile = await tutorProfileServices.updateTutorProfile(userId, bio, pricePerHour, categoryIds);

        res.json({
            success: true,
            profile
        })
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}


const getAllTutors = async (req: Request, res: Response) => {
    try {
        const {categoryId, minPrice, maxPrice} = req.query;

        const tutors = await tutorProfileServices.getAllTutors({
            categoryId: categoryId as string,
            minPrice: minPrice ? Number(minPrice) : undefined,
            maxPrice: maxPrice ? Number(maxPrice) : undefined,
        });

        res.json({
            success: true,
            data: tutors
        })
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

const getTutorById = async (req: Request, res: Response) => {
    try {

        const tutorProfileId = req.params.tutorProfileId as string;

        const tutor = await tutorProfileServices.getTutorById(tutorProfileId);

        res.json({
            success: true,
            data: tutor
        })
    } catch (error: any) {
        res.status(404).json({
            success: false,
            message: error.message
        })
    }
}


const getMeController = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Not logged in" });
    }

    const user = await tutorProfileServices.getUserById(req.user.id);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, user });
  } catch (error) {
    console.error("Get Me Error:", error);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};



const updateMeController = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Not logged in" });
    }

    const { name, phone, email, image, status } = req.body;

    // status validation (optional)
    let enumStatus: UserStatus | undefined;
    if (status && ["ACTIVE", "BANNED"].includes(status)) {
      enumStatus = status as UserStatus;
    }

    const updatedUser = await tutorProfileServices.updateUserById(req.user.id, {
      name,
      phone,
      email,
      image,
      status: enumStatus,
    });

    res.json({ success: true, user: updatedUser });
  } catch (error) {
    console.error("Update Me Error:", error);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};


const getTutorUsers = async (req: Request, res: Response) => {
  try {
    const tutors = await tutorProfileServices.getTutorUsers();

    res.status(200).json({
      success: true,
      data: tutors,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch tutor users",
    });
  }
};

export const tutorProfileController = {
    createTutorProfile,
    getMyTUtorProfile,
    updateTutorProfile,
    getAllTutors,
    getTutorById,
    getMeController,
    updateMeController,
    getTutorUsers
}