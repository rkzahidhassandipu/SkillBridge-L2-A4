import { UserStatus } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createTutorProfile = async (
  userId: string,
  bio: string,
  pricePerHour: number,
  categoryIds: string[],
) => {
  const exists = await prisma.tutorProfile.findUnique({
    where: { userId },
  });

  if (exists) {
    throw new Error("Tutor profile already exists");
  }

  return await prisma.tutorProfile.create({
    data: {
      userId,
      bio,
      pricePerHour,
      categories: {
        create: categoryIds.map((id) => ({
          categoryId: id,
        })),
      },
    },
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
  });
};

const getTutorProfileByUserId = async (userId: string) => {
  const profile = await prisma.tutorProfile.findUnique({
    where: { userId },
    include: {
      categories: {
        include: {
          category: true,
        },
        
      },
       availabilities: true
    },
  });

  if (!profile) {
    throw new Error("Tutor profile not found");
  }
  return profile;
};

const updateTutorProfile = async (
  userId: string,
  bio: string,
  pricePerHour: number,
  categoryIds?: string[],
) => {
  const profile = await prisma.tutorProfile.findUnique({
    where: { userId },
    include: {
      categories: true, // fetch existing categories
    },
  });

  if (!profile) {
    throw new Error("Tutor profile not found");
  }

  // filter out categoryIds that already exist
  const existingCategoryIds = profile.categories.map((c) => c.categoryId);
  const newCategoryIds = categoryIds?.filter((id) => !existingCategoryIds.includes(id));

  return await prisma.tutorProfile.update({
    where: { id: profile.id },
    data: {
      bio,
      pricePerHour,
      categories: newCategoryIds?.length
        ? {
            create: newCategoryIds.map((categoryId) => ({ categoryId })),
          }
        : undefined, // skip if no new categories
    },
    include: {
      categories: {
        include: {
          category: true,
        },
      },
    },
  });
};


interface FilterOptions {
  categoryId?: string,
  minPrice?: number,
  maxPrice?: number
}

const getAllTutors = async (filters: FilterOptions) => {
  const {categoryId, minPrice, maxPrice} = filters;

  return await prisma.tutorProfile.findMany({
    where: {
      ...(minPrice || maxPrice
        ?
        {
          pricePerHour: {
            ...(minPrice && {gte: minPrice}),
            ...(maxPrice && {lte: maxPrice}),
          },
        }
      : {}),
      ...(categoryId
        ? {
          categories: {
            some: {
              categoryId
            }
          }
        }: {}
      )
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
          phone: true
        }
      },
      categories: {
        include: {
          category: true
        }
      },
      availabilities: true
    }
  })
}


const getTutorById = async (id: string) => {
  const tutor = await prisma.tutorProfile.findUnique({
    where: {id},
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          image: true
        }
      },
      categories: {
        include: {
          category: true
        }
      },
      availabilities: true
    }
  });
  if(!tutor){
    throw new Error("Tutor not found")
  }
  return tutor
}

const getUserById = async (id: string) => {
  return await prisma.user.findUnique({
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
};

interface UpdateUserInput {
  name?: string;
  email?: string;
  image?: string;
  phone?: string;
  status?: UserStatus;
}

const updateUserById = async (id: string, data: UpdateUserInput) => {
  const { status, ...rest } = data;

  return await prisma.user.update({
    where: { id },
    data: {
      ...rest,
      ...(status ? { status } : {}),
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      emailVerified: true,
      image: true,
      phone: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

const getTutorUsers = async () => {
  return await prisma.user.findMany({
    where: {
      role: "TUTOR",
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      image: true,
      phone: true,
      createdAt: true,
    },
  });
};

export const tutorProfileServices = {
  createTutorProfile,
  getTutorProfileByUserId,
  updateTutorProfile,
  getAllTutors,
  getTutorById,
  getUserById,
  updateUserById,
  getTutorUsers
}
