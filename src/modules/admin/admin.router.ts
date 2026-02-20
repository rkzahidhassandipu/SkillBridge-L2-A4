import { Router } from "express";
import { adminController } from "./admin.controller";

const router = Router();

router.get("/alluser", adminController.getAllUsers);
router.get("/:id",  adminController.getUserDetails);
router.put("/:id", adminController.updateUser);


export const adminRouter: Router = router
