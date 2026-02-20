// src/app.ts
import express2 from "express";
import { toNodeHandler } from "better-auth/node";

// src/lib/auth.ts
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";

// src/lib/prisma.ts
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";

// generated/prisma/client.ts
import * as path from "path";
import { fileURLToPath } from "url";

// generated/prisma/internal/class.ts
import * as runtime from "@prisma/client/runtime/client";
var config = {
  "previewFeatures": [],
  "clientVersion": "7.3.0",
  "engineVersion": "9d6ad21cbbceab97458517b147a6a09ff43aa735",
  "activeProvider": "postgresql",
  "inlineSchema": 'model Session {\n  id        String   @id\n  expiresAt DateTime\n  token     String   @unique\n  userId    String\n\n  ipAddress String?\n  userAgent String?\n\n  user User @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  @@index([userId])\n  @@map("session")\n}\n\nmodel Account {\n  id         String @id\n  accountId  String\n  providerId String\n  userId     String\n\n  accessToken           String?\n  refreshToken          String?\n  idToken               String?\n  accessTokenExpiresAt  DateTime?\n  refreshTokenExpiresAt DateTime?\n  scope                 String?\n  password              String?\n\n  user User @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  @@index([userId])\n  @@map("account")\n}\n\nmodel Verification {\n  id         String   @id\n  identifier String\n  value      String\n  expiresAt  DateTime\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  @@index([identifier])\n  @@map("verification")\n}\n\nmodel Booking {\n  id         String @id @default(uuid())\n  studentId  String\n  tutorId    String\n  categoryId String\n\n  date     DateTime\n  timeSlot String\n  status   BookingStatus @default(CONFIRMED)\n\n  student  User     @relation("StudentBookings", fields: [studentId], references: [id])\n  tutor    User     @relation("TutorBookings", fields: [tutorId], references: [id])\n  category Category @relation(fields: [categoryId], references: [id])\n  review   Review?\n\n  createdAt DateTime @default(now())\n}\n\nenum Role {\n  STUDENT\n  TUTOR\n  ADMIN\n}\n\nenum UserStatus {\n  ACTIVE\n  BANNED\n}\n\nenum BookingStatus {\n  CONFIRMED\n  COMPLETED\n  CANCELLED\n}\n\nmodel Review {\n  id        String @id @default(uuid())\n  bookingId String @unique\n  studentId String\n  tutorId   String\n\n  rating  Int\n  comment String\n\n  booking Booking @relation(fields: [bookingId], references: [id])\n  student User    @relation("StudentReviews", fields: [studentId], references: [id])\n  tutor   User    @relation("TutorReviews", fields: [tutorId], references: [id])\n\n  createdAt DateTime @default(now())\n}\n\n// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\n// Looking for ways to speed up your queries, or scale easily with your serverless or edge functions?\n// Try Prisma Accelerate: https://pris.ly/cli/accelerate-init\n\ngenerator client {\n  provider = "prisma-client"\n  output   = "../../generated/prisma"\n}\n\ndatasource db {\n  provider = "postgresql"\n}\n\nmodel TutorProfile {\n  id           String @id @default(uuid())\n  userId       String @unique\n  bio          String\n  pricePerHour Float\n  rating       Float  @default(0)\n  totalReviews Int    @default(0)\n\n  user           User                @relation(fields: [userId], references: [id])\n  categories     TutorCategory[]\n  availabilities TutorAvailability[]\n\n  createdAt DateTime @default(now())\n}\n\nmodel TutorAvailability {\n  id             String  @id @default(uuid())\n  tutorProfileId String\n  day            String?\n  startTime      String\n  endTime        String\n\n  tutorProfile TutorProfile @relation(fields: [tutorProfileId], references: [id])\n\n  @@unique([tutorProfileId, day, startTime, endTime])\n}\n\nmodel Category {\n  id          String  @id @default(uuid())\n  name        String  @unique\n  description String?\n\n  tutors   TutorCategory[]\n  bookings Booking[]\n}\n\nmodel TutorCategory {\n  tutorProfileId String\n  categoryId     String\n\n  tutorProfile TutorProfile @relation(fields: [tutorProfileId], references: [id])\n  category     Category     @relation(fields: [categoryId], references: [id])\n\n  @@id([tutorProfileId, categoryId])\n}\n\nmodel User {\n  id     String     @id @default(uuid())\n  name   String\n  email  String     @unique\n  role   Role       @default(STUDENT)\n  status UserStatus @default(ACTIVE)\n\n  tutorProfile    TutorProfile?\n  studentBookings Booking[]     @relation("StudentBookings")\n  tutorBookings   Booking[]     @relation("TutorBookings")\n  reviewsGiven    Review[]      @relation("StudentReviews")\n  reviewsReceived Review[]      @relation("TutorReviews")\n\n  emailVerified Boolean @default(false)\n  image         String?\n  phone         String?\n\n  sessions Session[]\n  accounts Account[]\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  @@map("user")\n}\n',
  "runtimeDataModel": {
    "models": {},
    "enums": {},
    "types": {}
  }
};
config.runtimeDataModel = JSON.parse('{"models":{"Session":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"expiresAt","kind":"scalar","type":"DateTime"},{"name":"token","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"ipAddress","kind":"scalar","type":"String"},{"name":"userAgent","kind":"scalar","type":"String"},{"name":"user","kind":"object","type":"User","relationName":"SessionToUser"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":"session"},"Account":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"accountId","kind":"scalar","type":"String"},{"name":"providerId","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"accessToken","kind":"scalar","type":"String"},{"name":"refreshToken","kind":"scalar","type":"String"},{"name":"idToken","kind":"scalar","type":"String"},{"name":"accessTokenExpiresAt","kind":"scalar","type":"DateTime"},{"name":"refreshTokenExpiresAt","kind":"scalar","type":"DateTime"},{"name":"scope","kind":"scalar","type":"String"},{"name":"password","kind":"scalar","type":"String"},{"name":"user","kind":"object","type":"User","relationName":"AccountToUser"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":"account"},"Verification":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"identifier","kind":"scalar","type":"String"},{"name":"value","kind":"scalar","type":"String"},{"name":"expiresAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":"verification"},"Booking":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"studentId","kind":"scalar","type":"String"},{"name":"tutorId","kind":"scalar","type":"String"},{"name":"categoryId","kind":"scalar","type":"String"},{"name":"date","kind":"scalar","type":"DateTime"},{"name":"timeSlot","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"BookingStatus"},{"name":"student","kind":"object","type":"User","relationName":"StudentBookings"},{"name":"tutor","kind":"object","type":"User","relationName":"TutorBookings"},{"name":"category","kind":"object","type":"Category","relationName":"BookingToCategory"},{"name":"review","kind":"object","type":"Review","relationName":"BookingToReview"},{"name":"createdAt","kind":"scalar","type":"DateTime"}],"dbName":null},"Review":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"bookingId","kind":"scalar","type":"String"},{"name":"studentId","kind":"scalar","type":"String"},{"name":"tutorId","kind":"scalar","type":"String"},{"name":"rating","kind":"scalar","type":"Int"},{"name":"comment","kind":"scalar","type":"String"},{"name":"booking","kind":"object","type":"Booking","relationName":"BookingToReview"},{"name":"student","kind":"object","type":"User","relationName":"StudentReviews"},{"name":"tutor","kind":"object","type":"User","relationName":"TutorReviews"},{"name":"createdAt","kind":"scalar","type":"DateTime"}],"dbName":null},"TutorProfile":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"bio","kind":"scalar","type":"String"},{"name":"pricePerHour","kind":"scalar","type":"Float"},{"name":"rating","kind":"scalar","type":"Float"},{"name":"totalReviews","kind":"scalar","type":"Int"},{"name":"user","kind":"object","type":"User","relationName":"TutorProfileToUser"},{"name":"categories","kind":"object","type":"TutorCategory","relationName":"TutorCategoryToTutorProfile"},{"name":"availabilities","kind":"object","type":"TutorAvailability","relationName":"TutorAvailabilityToTutorProfile"},{"name":"createdAt","kind":"scalar","type":"DateTime"}],"dbName":null},"TutorAvailability":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"tutorProfileId","kind":"scalar","type":"String"},{"name":"day","kind":"scalar","type":"String"},{"name":"startTime","kind":"scalar","type":"String"},{"name":"endTime","kind":"scalar","type":"String"},{"name":"tutorProfile","kind":"object","type":"TutorProfile","relationName":"TutorAvailabilityToTutorProfile"}],"dbName":null},"Category":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"tutors","kind":"object","type":"TutorCategory","relationName":"CategoryToTutorCategory"},{"name":"bookings","kind":"object","type":"Booking","relationName":"BookingToCategory"}],"dbName":null},"TutorCategory":{"fields":[{"name":"tutorProfileId","kind":"scalar","type":"String"},{"name":"categoryId","kind":"scalar","type":"String"},{"name":"tutorProfile","kind":"object","type":"TutorProfile","relationName":"TutorCategoryToTutorProfile"},{"name":"category","kind":"object","type":"Category","relationName":"CategoryToTutorCategory"}],"dbName":null},"User":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"role","kind":"enum","type":"Role"},{"name":"status","kind":"enum","type":"UserStatus"},{"name":"tutorProfile","kind":"object","type":"TutorProfile","relationName":"TutorProfileToUser"},{"name":"studentBookings","kind":"object","type":"Booking","relationName":"StudentBookings"},{"name":"tutorBookings","kind":"object","type":"Booking","relationName":"TutorBookings"},{"name":"reviewsGiven","kind":"object","type":"Review","relationName":"StudentReviews"},{"name":"reviewsReceived","kind":"object","type":"Review","relationName":"TutorReviews"},{"name":"emailVerified","kind":"scalar","type":"Boolean"},{"name":"image","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"sessions","kind":"object","type":"Session","relationName":"SessionToUser"},{"name":"accounts","kind":"object","type":"Account","relationName":"AccountToUser"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":"user"}},"enums":{},"types":{}}');
async function decodeBase64AsWasm(wasmBase64) {
  const { Buffer } = await import("buffer");
  const wasmArray = Buffer.from(wasmBase64, "base64");
  return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
  getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs"),
  getQueryCompilerWasmModule: async () => {
    const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs");
    return await decodeBase64AsWasm(wasm);
  },
  importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
  return runtime.getPrismaClient(config);
}

// generated/prisma/internal/prismaNamespace.ts
import * as runtime2 from "@prisma/client/runtime/client";
var getExtensionContext = runtime2.Extensions.getExtensionContext;
var NullTypes2 = {
  DbNull: runtime2.NullTypes.DbNull,
  JsonNull: runtime2.NullTypes.JsonNull,
  AnyNull: runtime2.NullTypes.AnyNull
};
var TransactionIsolationLevel = runtime2.makeStrictEnum({
  ReadUncommitted: "ReadUncommitted",
  ReadCommitted: "ReadCommitted",
  RepeatableRead: "RepeatableRead",
  Serializable: "Serializable"
});
var defineExtension = runtime2.Extensions.defineExtension;

// generated/prisma/enums.ts
var BookingStatus = {
  CONFIRMED: "CONFIRMED",
  COMPLETED: "COMPLETED",
  CANCELLED: "CANCELLED"
};

// generated/prisma/client.ts
globalThis["__dirname"] = path.dirname(fileURLToPath(import.meta.url));
var PrismaClient = getPrismaClientClass();

// src/lib/prisma.ts
var connectionString = `${process.env.DATABASE_URL}`;
var adapter = new PrismaPg({ connectionString });
var prisma = new PrismaClient({ adapter });

// src/lib/auth.ts
import bcrypt from "bcrypt";
var auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql"
  }),
  emailAndPassword: {
    enabled: true,
    password: {
      hash: async (password) => {
        return await bcrypt.hash(password, 10);
      },
      verify: async ({ hash, password }) => {
        return await bcrypt.compare(password, hash);
      }
    }
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "STUDENT",
        required: false
      },
      status: {
        type: "string",
        defaultValue: "ACTIVE",
        required: false
      }
    }
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      accessType: "offline",
      prompt: "select_account consent"
    }
  },
  trustedOrigins: ["http://localhost:3000"]
});

// src/app.ts
import cors from "cors";

// src/modules/category/category.router.ts
import express from "express";

// src/modules/category/category.services.ts
var createCategory = async (data) => {
  try {
    const existing = await prisma.category.findUnique({ where: { name: data.name } });
    if (existing) {
      throw new Error("Category already exists");
    }
    const category = await prisma.category.create({ data });
    return category;
  } catch (error) {
    console.error("Error creating category:", error.message || error);
    throw new Error(error.message || "Failed to create category");
  }
};
var getAllCategories = async () => {
  try {
    const categories = await prisma.category.findMany();
    return categories;
  } catch (error) {
    console.error("Get all categories error:", error);
    throw new Error("Failed to fetch categories");
  }
};
var updateCategory = async (id, data) => {
  try {
    const category = await prisma.category.update({
      where: { id },
      data
      // <-- now accepts { name, description }
    });
    return category;
  } catch (error) {
    console.error("Update category error:", error);
    throw new Error("Failed to update category");
  }
};
var deleteCategory = async (id) => {
  try {
    const category = await prisma.category.delete({ where: { id } });
    return category;
  } catch (error) {
    console.error("Delete category error:", error);
    throw new Error("Failed to delete category");
  }
};
var categoryServices = {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory
};

// src/modules/category/category.controller.ts
var createCategory2 = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name || name.trim() === "") {
      return res.status(400).json({ success: false, message: "Category name is required" });
    }
    const category = await categoryServices.createCategory({ name, description });
    return res.status(201).json({ success: true, category });
  } catch (error) {
    console.error("create category error:", error);
    if (error.message === "Category already exists") {
      return res.status(409).json({ success: false, message: error.message });
    }
    return res.status(500).json({ success: false, message: "Something went wrong" });
  }
};
var getCategories = async (req, res) => {
  try {
    const categories = await categoryServices.getAllCategories();
    res.status(200).json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error
    });
  }
};
var updateCategory2 = async (req, res) => {
  try {
    const id = req.params.id;
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Category name is required" });
    }
    const category = await categoryServices.updateCategory(id, { name, description });
    res.json({ success: true, category });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message || "Failed to update category" });
  }
};
var deleteCategory2 = async (req, res) => {
  try {
    const id = req.params.id;
    const category = await categoryServices.deleteCategory(id);
    res.json(category);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
var categoryController = {
  createCategory: createCategory2,
  getCategories,
  updateCategory: updateCategory2,
  deleteCategory: deleteCategory2
};

// src/middlewares/auth.ts
var auth2 = (...roles) => async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    console.log("Authorization header:", authHeader);
    const session = await auth.api.getSession({
      headers: req.headers
    });
    if (!session) {
      return res.status(401).json({
        success: false,
        message: "You are not authorized"
      });
    }
    req.user = {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
      role: session.user.role
    };
    if (roles.length && !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Forbidden! You don't have permission to access this resource!"
      });
    }
    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
var auth_default = auth2;

// src/modules/category/category.router.ts
var router = express.Router();
router.get("/categories", categoryController.getCategories);
router.post("/categories", auth_default("ADMIN" /* ADMIN */), categoryController.createCategory);
router.put("/:id", auth_default("ADMIN" /* ADMIN */), categoryController.updateCategory);
router.delete("/:id", auth_default("ADMIN" /* ADMIN */), categoryController.deleteCategory);
var categoryRouter = router;

// src/modules/tutorProfile/tutor.router.ts
import { Router as Router2 } from "express";

// src/modules/tutorProfile/tutor.services.ts
var createTutorProfile = async (userId, bio, pricePerHour, categoryIds) => {
  const exists = await prisma.tutorProfile.findUnique({
    where: { userId }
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
          categoryId: id
        }))
      }
    },
    include: {
      categories: {
        include: {
          category: true
        }
      }
    }
  });
};
var getTutorProfileByUserId = async (userId) => {
  const profile = await prisma.tutorProfile.findUnique({
    where: { userId },
    include: {
      categories: {
        include: {
          category: true
        }
      },
      availabilities: true
    }
  });
  if (!profile) {
    throw new Error("Tutor profile not found");
  }
  return profile;
};
var updateTutorProfile = async (userId, bio, pricePerHour, categoryIds) => {
  const profile = await prisma.tutorProfile.findUnique({
    where: { userId },
    include: {
      categories: true
      // fetch existing categories
    }
  });
  if (!profile) {
    throw new Error("Tutor profile not found");
  }
  const existingCategoryIds = profile.categories.map((c) => c.categoryId);
  const newCategoryIds = categoryIds?.filter((id) => !existingCategoryIds.includes(id));
  return await prisma.tutorProfile.update({
    where: { id: profile.id },
    data: {
      bio,
      pricePerHour,
      categories: newCategoryIds?.length ? {
        create: newCategoryIds.map((categoryId) => ({ categoryId }))
      } : void 0
      // skip if no new categories
    },
    include: {
      categories: {
        include: {
          category: true
        }
      }
    }
  });
};
var getAllTutors = async (filters) => {
  const { categoryId, minPrice, maxPrice } = filters;
  return await prisma.tutorProfile.findMany({
    where: {
      ...minPrice || maxPrice ? {
        pricePerHour: {
          ...minPrice && { gte: minPrice },
          ...maxPrice && { lte: maxPrice }
        }
      } : {},
      ...categoryId ? {
        categories: {
          some: {
            categoryId
          }
        }
      } : {}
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
  });
};
var getTutorById = async (id) => {
  const tutor = await prisma.tutorProfile.findUnique({
    where: { id },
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
  if (!tutor) {
    throw new Error("Tutor not found");
  }
  return tutor;
};
var getUserById = async (id) => {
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
      updatedAt: true
    }
  });
};
var updateUserById = async (id, data) => {
  const { status, ...rest } = data;
  return await prisma.user.update({
    where: { id },
    data: {
      ...rest,
      ...status ? { status } : {}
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
      updatedAt: true
    }
  });
};
var getTutorUsers = async () => {
  return await prisma.user.findMany({
    where: {
      role: "TUTOR"
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      image: true,
      phone: true,
      createdAt: true
    }
  });
};
var tutorProfileServices = {
  createTutorProfile,
  getTutorProfileByUserId,
  updateTutorProfile,
  getAllTutors,
  getTutorById,
  getUserById,
  updateUserById,
  getTutorUsers
};

// src/modules/tutorProfile/tutor.controller.ts
var createTutorProfile2 = async (req, res) => {
  try {
    const userId = req.user.id;
    const { bio, pricePerHour, categoryIds } = req.body;
    const profile = await tutorProfileServices.createTutorProfile(
      userId,
      bio,
      pricePerHour,
      categoryIds
    );
    res.status(201).json({
      success: true,
      profile
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
var getMyTUtorProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const profile = await tutorProfileServices.getTutorProfileByUserId(userId);
    res.json({
      success: true,
      profile
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};
var updateTutorProfile2 = async (req, res) => {
  try {
    const userId = req.user.id;
    const { bio, pricePerHour, categoryIds } = req.body;
    const profile = await tutorProfileServices.updateTutorProfile(userId, bio, pricePerHour, categoryIds);
    res.json({
      success: true,
      profile
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
var getAllTutors2 = async (req, res) => {
  try {
    const { categoryId, minPrice, maxPrice } = req.query;
    const tutors = await tutorProfileServices.getAllTutors({
      categoryId,
      minPrice: minPrice ? Number(minPrice) : void 0,
      maxPrice: maxPrice ? Number(maxPrice) : void 0
    });
    res.json({
      success: true,
      data: tutors
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
var getTutorById2 = async (req, res) => {
  try {
    const tutorProfileId = req.params.tutorProfileId;
    const tutor = await tutorProfileServices.getTutorById(tutorProfileId);
    res.json({
      success: true,
      data: tutor
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};
var getMeController = async (req, res) => {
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
var updateMeController = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Not logged in" });
    }
    const { name, phone, email, image, status } = req.body;
    let enumStatus;
    if (status && ["ACTIVE", "BANNED"].includes(status)) {
      enumStatus = status;
    }
    const updatedUser = await tutorProfileServices.updateUserById(req.user.id, {
      name,
      phone,
      email,
      image,
      status: enumStatus
    });
    res.json({ success: true, user: updatedUser });
  } catch (error) {
    console.error("Update Me Error:", error);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};
var getTutorUsers2 = async (req, res) => {
  try {
    const tutors = await tutorProfileServices.getTutorUsers();
    res.status(200).json({
      success: true,
      data: tutors
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch tutor users"
    });
  }
};
var tutorProfileController = {
  createTutorProfile: createTutorProfile2,
  getMyTUtorProfile,
  updateTutorProfile: updateTutorProfile2,
  getAllTutors: getAllTutors2,
  getTutorById: getTutorById2,
  getMeController,
  updateMeController,
  getTutorUsers: getTutorUsers2
};

// src/modules/tutorProfile/tutor.router.ts
var router2 = Router2();
router2.post("/", auth_default("TUTOR" /* TUTOR */), tutorProfileController.createTutorProfile);
router2.get("/", auth_default("TUTOR" /* TUTOR */), tutorProfileController.getMyTUtorProfile);
router2.put("/", auth_default("TUTOR" /* TUTOR */), tutorProfileController.updateTutorProfile);
router2.get("/tutors", tutorProfileController.getAllTutors);
router2.get("/tutor/:tutorProfileId", tutorProfileController.getTutorById);
router2.get("/tutorsUser", tutorProfileController.getTutorUsers);
router2.get("/me", auth_default(), tutorProfileController.getMeController);
router2.patch("/me", auth_default(), tutorProfileController.updateMeController);
var tutorProfileRouter = router2;

// src/modules/availability/availability.router.ts
import { Router as Router3 } from "express";

// src/modules/availability/availability.services.ts
var updateAvailability = async (tutorProfileId, slots) => {
  const existingSlots = await prisma.tutorAvailability.findMany({
    where: { tutorProfileId }
  });
  const newSlots = slots.filter(
    (slot) => !existingSlots.some(
      (e) => e.day === slot.day && e.startTime === slot.startTime && e.endTime === slot.endTime
    )
  );
  if (!newSlots.length) {
    return { message: "No new slots to add" };
  }
  const created = await prisma.tutorAvailability.createMany({
    data: newSlots.map((slot) => ({
      tutorProfileId,
      day: slot.day,
      startTime: slot.startTime,
      endTime: slot.endTime
    })),
    skipDuplicates: true
  });
  return created;
};
var getAvailability = async (tutorProfileId) => {
  return prisma.tutorAvailability.findMany({
    where: { tutorProfileId },
    orderBy: { day: "asc" }
  });
};
var availabilityServices = {
  updateAvailability,
  getAvailability
};

// src/modules/availability/availability.controller.ts
var updateTutorAvailability = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const { slots } = req.body;
    if (!slots?.length) {
      return res.status(400).json({ success: false, message: "No slots provided" });
    }
    for (const slot of slots) {
      if (!slot.day || !slot.startTime || !slot.endTime) {
        return res.status(400).json({
          success: false,
          message: "All slot fields are required"
        });
      }
      if (slot.startTime >= slot.endTime) {
        return res.status(400).json({
          success: false,
          message: `Start time must be before end time for day ${slot.day}`
        });
      }
    }
    const profile = await prisma.tutorProfile.findUnique({
      where: { userId }
    });
    if (!profile) {
      return res.status(404).json({ success: false, message: "Tutor profile not found" });
    }
    await availabilityServices.updateAvailability(profile.id, slots);
    res.status(200).json({ success: true, message: "Availability updated" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};
var getTutorAvailability = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const profile = await prisma.tutorProfile.findUnique({ where: { userId } });
    if (!profile) {
      return res.status(404).json({ success: false, message: "Tutor profile not found" });
    }
    const slots = await availabilityServices.getAvailability(profile.id);
    res.status(200).json({ success: true, data: slots });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
var availabilityController = {
  updateTutorAvailability,
  getTutorAvailability
};

// src/modules/availability/availability.router.ts
var router3 = Router3();
router3.put("/", auth_default("TUTOR" /* TUTOR */), availabilityController.updateTutorAvailability);
router3.get("/", auth_default("TUTOR" /* TUTOR */), availabilityController.getTutorAvailability);
var availabilityRouter = router3;

// src/modules/Booking/booking.router.ts
import { Router as Router4 } from "express";

// src/modules/Booking/booking.services.ts
var createBooking = async (data) => {
  const { studentId, tutorId, categoryId, date, timeSlot } = data;
  if (studentId === tutorId) {
    throw new Error("You cannot book your own session");
  }
  const now = /* @__PURE__ */ new Date();
  if (date < now) {
    throw new Error("You cannot book a past date");
  }
  const tutorExists = await prisma.user.findUnique({
    where: { id: tutorId }
  });
  if (!tutorExists) {
    throw new Error("Tutor not found");
  }
  const existingBooking = await prisma.booking.findFirst({
    where: {
      tutorId,
      date,
      timeSlot,
      status: BookingStatus.CONFIRMED
    }
  });
  if (existingBooking) {
    throw new Error("This slot is already booked for the tutor");
  }
  const booking = await prisma.booking.create({
    data: {
      student: { connect: { id: studentId } },
      tutor: { connect: { id: tutorId } },
      category: { connect: { id: categoryId } },
      date,
      timeSlot,
      status: BookingStatus.CONFIRMED
    },
    include: {
      student: {
        select: { id: true, name: true, email: true }
      },
      tutor: {
        select: { id: true, name: true, email: true }
      },
      category: true
    }
  });
  return booking;
};
var getBookingsByStudent = async (studentId) => {
  return prisma.booking.findMany({
    where: { studentId },
    include: {
      tutor: { select: { id: true, name: true, email: true } },
      category: true
    },
    orderBy: { date: "asc" }
  });
};
var getBookingsByTutor = async (tutorId) => {
  return prisma.booking.findMany({
    where: { tutorId },
    include: {
      student: { select: { id: true, name: true, email: true } },
      category: true
    },
    orderBy: { date: "asc" }
  });
};
var updateBookingStatus = async (bookingId, status, userId) => {
  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
  if (!booking) throw new Error("Booking not found");
  if (booking.studentId !== userId && booking.tutorId !== userId) {
    throw new Error("You don't have permission to update this booking");
  }
  if (["CANCELLED", "COMPLETED"].includes(booking.status)) {
    throw new Error("Booking already finalized");
  }
  return prisma.booking.update({
    where: { id: bookingId },
    data: { status }
  });
};
var bookingServices = {
  createBooking,
  getBookingsByStudent,
  getBookingsByTutor,
  updateBookingStatus
};

// src/modules/Booking/booking.controller.ts
var createBooking2 = async (req, res) => {
  try {
    const studentId = req.user?.id;
    if (!studentId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
    }
    const { tutorId, categoryId, date, timeSlot } = req.body;
    if (!tutorId || !categoryId || !date || !timeSlot) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }
    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format"
      });
    }
    const booking = await bookingServices.createBooking({
      studentId,
      tutorId,
      categoryId,
      date: parsedDate,
      timeSlot
    });
    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking
    });
  } catch (error) {
    console.error("Booking error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Booking failed"
    });
  }
};
var getStudentBookings = async (req, res) => {
  try {
    const studentId = req.user.id;
    const bookings = await bookingServices.getBookingsByStudent(studentId);
    res.json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
var getTutorBookings = async (req, res) => {
  try {
    const tutorId = req.user.id;
    const bookings = await bookingServices.getBookingsByTutor(tutorId);
    res.json({ success: true, date: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
var updateBookingStatus2 = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const { status } = req.body;
    const userId = req.user.id;
    if (!["CANCELLED", "COMPLETED"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }
    const updatedBooking = await bookingServices.updateBookingStatus(
      bookingId,
      status,
      userId
    );
    res.json({ success: true, data: updatedBooking });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
var bookingController = {
  createBooking: createBooking2,
  getStudentBookings,
  getTutorBookings,
  updateBookingStatus: updateBookingStatus2
};

// src/modules/Booking/booking.router.ts
var router4 = Router4();
router4.post("/", auth_default("STUDENT" /* USER */), bookingController.createBooking);
router4.get("/", auth_default("STUDENT" /* USER */), bookingController.getStudentBookings);
router4.get("/tutor", auth_default("TUTOR" /* TUTOR */), bookingController.getTutorBookings);
router4.patch("/:id", auth_default("STUDENT" /* USER */, "TUTOR" /* TUTOR */), bookingController.updateBookingStatus);
var bookingRouter = router4;

// src/modules/admin/admin.router.ts
import { Router as Router5 } from "express";

// src/modules/admin/admin.service.ts
var userServices = {
  // Get all users with optional search
  getAllUsers: async (search) => {
    try {
      const where = search ? {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
          { role: { contains: search, mode: "insensitive" } }
        ]
      } : {};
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
          updatedAt: true
        },
        orderBy: { createdAt: "desc" }
      });
      return { data: users, error: null };
    } catch (error) {
      console.error(error);
      return { data: null, error: { message: error.message || "Failed to fetch users" } };
    }
  },
  // Get user details by ID
  getUserById: async (id) => {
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
          updatedAt: true
        }
      });
      if (!user) throw new Error("User not found");
      return { data: user, error: null };
    } catch (error) {
      return { data: null, error: { message: error.message || "Failed to fetch user" } };
    }
  },
  // Update user status or role
  updateUserById: async (id, data) => {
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
          updatedAt: true
        }
      });
      return { data: updatedUser, error: null };
    } catch (error) {
      return { data: null, error: { message: error.message || "Failed to update user" } };
    }
  }
};
var adminService = {
  userServices
};

// src/modules/admin/admin.controller.ts
var getAllUsers = async (req, res) => {
  const search = req.query.search;
  const { data, error } = await adminService.userServices.getAllUsers(search);
  if (error) return res.status(500).json({ message: error.message });
  res.status(200).json(data);
};
var getUserDetails = async (req, res) => {
  const id = req.params.id;
  const { data, error } = await adminService.userServices.getUserById(id);
  if (error) return res.status(404).json({ message: error.message });
  res.status(200).json(data);
};
var updateUser = async (req, res) => {
  const id = req.params.id;
  const { status, role } = req.body;
  const { data, error } = await adminService.userServices.updateUserById(id, { status, role });
  if (error) return res.status(400).json({ message: error.message });
  res.status(200).json(data);
};
var adminController = {
  getAllUsers,
  getUserDetails,
  updateUser
};

// src/modules/admin/admin.router.ts
var router5 = Router5();
router5.get("/alluser", adminController.getAllUsers);
router5.get("/:id", adminController.getUserDetails);
router5.put("/:id", adminController.updateUser);
var adminRouter = router5;

// src/modules/review/review.router.ts
import { Router as Router6 } from "express";

// src/modules/review/review.service.ts
var createReview = async (data) => {
  return await prisma.review.create({
    data: {
      bookingId: data.bookingId,
      studentId: data.studentId,
      tutorId: data.tutorId,
      rating: data.rating,
      comment: data.comment
    }
  });
};
var getReviewsByTutor = async (tutorId) => {
  return await prisma.review.findMany({
    where: { tutorId },
    include: { student: { select: { id: true, name: true, email: true, image: true } } },
    orderBy: { createdAt: "desc" }
  });
};
var getReviewsByStudent = async (studentId) => {
  return await prisma.review.findMany({
    where: { studentId },
    include: { tutor: { select: { id: true, name: true, email: true } } },
    orderBy: { createdAt: "desc" }
  });
};
var getReviewByBooking = async (bookingId) => {
  return await prisma.review.findUnique({
    where: { bookingId }
  });
};
var reviewService = {
  createReview,
  getReviewByBooking,
  getReviewsByStudent,
  getReviewsByTutor
};

// src/modules/review/review.controller.ts
var createReview2 = async (req, res) => {
  try {
    const { bookingId, studentId, tutorId, rating, comment } = req.body;
    const existing = await reviewService.getReviewByBooking(bookingId);
    if (existing) {
      return res.status(400).json({ message: "Review for this booking already exists." });
    }
    const review = await reviewService.createReview({
      bookingId,
      studentId,
      tutorId,
      rating,
      comment
    });
    res.status(201).json({ message: "Review created", data: review });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create review" });
  }
};
var getTutorReviews = async (req, res) => {
  try {
    const { tutorId } = req.params;
    const reviews = await reviewService.getReviewsByTutor(tutorId);
    res.json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
};
var getStudentReviews = async (req, res) => {
  try {
    const { studentId } = req.params;
    const reviews = await reviewService.getReviewsByStudent(studentId);
    res.json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
};
var reviewController = {
  getTutorReviews,
  createReview: createReview2,
  getStudentReviews
};

// src/modules/review/review.router.ts
var router6 = Router6();
router6.post("/", reviewController.createReview);
router6.get("/tutor/:tutorId", reviewController.getTutorReviews);
router6.get("/student/:studentId", reviewController.getStudentReviews);
var reviewRouter = router6;

// src/app.ts
var app = express2();
app.use((req, res, next) => {
  console.log("Origin:", req.headers.origin);
  next();
});
app.use(
  cors({
    origin: process.env.APP_URL || "http://localhost:3000",
    credentials: true
  })
);
app.use(express2.json());
app.all("/api/auth/*splat", toNodeHandler(auth));
app.use("/api", categoryRouter);
app.use("/profile", tutorProfileRouter);
app.use("/booking", bookingRouter);
app.use("/availability", availabilityRouter);
app.use("/admin", adminRouter);
app.use("/review", reviewRouter);
app.get("/", (req, res) => {
  res.send("SkillBridge API is running \u{1F680}");
});
var app_default = app;

// src/server.ts
var PORT = process.env.PORT || 3e3;
async function main() {
  try {
    await prisma.$connect();
    console.log("Connected to the database successfully.");
    app_default.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("An error occurred:", error);
    await prisma.$disconnect();
    process.exit(1);
  }
}
main();
