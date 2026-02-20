import { Request, Response } from "express";
import { reviewService } from "./review.service";


const createReview = async (req: Request, res: Response) => {
    try {
      const { bookingId, studentId, tutorId, rating, comment } = req.body;

      // check if review for this booking already exists
      const existing = await reviewService.getReviewByBooking(bookingId);
      if (existing) {
        return res.status(400).json({ message: "Review for this booking already exists." });
      }

      const review = await reviewService.createReview({
        bookingId,
        studentId,
        tutorId,
        rating,
        comment,
      });

      res.status(201).json({ message: "Review created", data: review });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to create review" });
    }
  }

const getTutorReviews = async (req: Request, res: Response) => {
    try {
      const { tutorId } = req.params;
      const reviews = await reviewService.getReviewsByTutor(tutorId as string);
      res.json(reviews);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  }
const getStudentReviews = async (req: Request, res: Response) => {
    try {
      const { studentId } = req.params;
      const reviews = await reviewService.getReviewsByStudent(studentId as string);
      res.json(reviews);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  }


export const reviewController = {
    getTutorReviews,
    createReview,
    getStudentReviews
}