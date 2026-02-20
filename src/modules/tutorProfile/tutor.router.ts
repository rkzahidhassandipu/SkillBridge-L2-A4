import { Router } from "express";
import { tutorProfileController } from "./tutor.controller";
import auth, { TutorRole } from "../../middlewares/auth";

const router = Router();

router.post("/", auth(TutorRole.TUTOR), tutorProfileController.createTutorProfile)
router.get("/", auth(TutorRole.TUTOR), tutorProfileController.getMyTUtorProfile)
router.put("/", auth(TutorRole.TUTOR), tutorProfileController.updateTutorProfile)
router.get("/tutors", tutorProfileController.getAllTutors)
router.get("/tutor/:tutorProfileId", tutorProfileController.getTutorById)
router.get("/tutorsUser", tutorProfileController.getTutorUsers);
// GET current logged-in user
router.get("/me", auth(), tutorProfileController.getMeController);
router.patch("/me", auth(), tutorProfileController.updateMeController);



export const tutorProfileRouter: Router = router

// export const categoryRouter: Router = router