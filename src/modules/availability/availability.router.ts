import { Router } from "express";
import auth, { TutorRole } from "../../middlewares/auth";
import { availabilityController } from "./availability.controller";


const router = Router();

router.put("/", auth(TutorRole.TUTOR), availabilityController.updateTutorAvailability)
router.get("/", auth(TutorRole.TUTOR), availabilityController.getTutorAvailability);

export const availabilityRouter: Router = router;
// export const categoryRouter: Router = router