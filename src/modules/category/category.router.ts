import express, { Router } from "express";
import { categoryController } from "./category.controller";
import auth, { TutorRole } from "../../middlewares/auth";

const router = express.Router();


router.get("/categories", categoryController.getCategories)
router.post("/categories", auth(TutorRole.ADMIN), categoryController.createCategory)
router.put("/:id", auth(TutorRole.ADMIN), categoryController.updateCategory);
router.delete("/:id", auth(TutorRole.ADMIN), categoryController.deleteCategory);

export const categoryRouter: Router = router