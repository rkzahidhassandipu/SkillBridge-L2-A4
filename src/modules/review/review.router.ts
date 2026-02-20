import { Router } from "express";
import { reviewController } from "./review.controller";

const router = Router();

// create a review
router.post("/", reviewController.createReview);

// get all reviews for a tutor
router.get("/tutor/:tutorId", reviewController.getTutorReviews);

// get all reviews by a student
router.get("/student/:studentId", reviewController.getStudentReviews);

// export default router;
export const reviewRouter: Router = router
