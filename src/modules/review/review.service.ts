import { prisma } from "../../lib/prisma";


interface CreateReviewInput {
  bookingId: string;
  studentId: string;
  tutorId: string;
  rating: number;
  comment: string;
}

const createReview =  async (data: CreateReviewInput) => {
    return await prisma.review.create({
      data: {
        bookingId: data.bookingId,
        studentId: data.studentId,
        tutorId: data.tutorId,
        rating: data.rating,
        comment: data.comment,
      },
    });
  }

  const getReviewsByTutor =  async (tutorId: string) => {
    return await prisma.review.findMany({
      where: { tutorId },
      include: { student: { select: { id: true, name: true, email: true, image: true } } },
      orderBy: { createdAt: "desc" },
    });
  }

  const getReviewsByStudent = async (studentId: string) => {
    return await prisma.review.findMany({
      where: { studentId },
      include: { tutor: { select: { id: true, name: true, email: true } } },
      orderBy: { createdAt: "desc" },
    });
  }
const getReviewByBooking = async (bookingId: string) => {
    return await prisma.review.findUnique({
      where: { bookingId },
    });
  }


export  const reviewService = {
    createReview,
    getReviewByBooking,
    getReviewsByStudent,
    getReviewsByTutor
  }