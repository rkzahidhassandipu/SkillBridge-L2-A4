import { BookingStatus } from "../../../generated/prisma/enums";
import { prisma } from "../../lib/prisma";


interface CreateBookingInput {
  studentId: string;   
  tutorId: string;     
  categoryId: string;  
  date: Date;          
  timeSlot: string;    
}

const createBooking = async (data: CreateBookingInput) => {
  const { studentId, tutorId, categoryId, date, timeSlot } = data;

  // 1️⃣ Prevent self booking
  if (studentId === tutorId) {
    throw new Error("You cannot book your own session");
  }

  // 2️⃣ Prevent booking in the past
  const now = new Date();
  if (date < now) {
    throw new Error("You cannot book a past date");
  }

  // 3️⃣ Check if tutor exists
  const tutorExists = await prisma.user.findUnique({
    where: { id: tutorId },
  });

  if (!tutorExists) {
    throw new Error("Tutor not found");
  }

  // 4️⃣ Prevent double booking
  const existingBooking = await prisma.booking.findFirst({
    where: {
      tutorId,
      date,
      timeSlot,
      status: BookingStatus.CONFIRMED,
    },
  });

  if (existingBooking) {
    throw new Error("This slot is already booked for the tutor");
  }

  // 5️⃣ Create booking
  const booking = await prisma.booking.create({
    data: {
      student: { connect: { id: studentId } },
      tutor: { connect: { id: tutorId } },
      category: { connect: { id: categoryId } },
      date,
      timeSlot,
      status: BookingStatus.CONFIRMED,
    },
    include: {
      student: {
        select: { id: true, name: true, email: true },
      },
      tutor: {
        select: { id: true, name: true, email: true },
      },
      category: true,
    },
  });

  return booking;
};



const getBookingsByStudent = async (studentId: string) => {
  return prisma.booking.findMany({
    where: {studentId},
    include: {
      tutor: {select: {id: true, name: true, email: true}},
      category: true
    },
    orderBy: {date: "asc"}
  })
}


const getBookingsByTutor = async (tutorId: string) => {
  return prisma.booking.findMany({
    where: {tutorId},
    include: {
      student: {select: {id: true, name: true, email: true}},
      category: true
    },
    orderBy: {date: "asc"}
  })
}


const updateBookingStatus = async (
  bookingId: string,
  status: "CANCELLED" | "COMPLETED",
  userId: string
) => {
  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });

  if (!booking) throw new Error("Booking not found");

  // Only student who booked or the tutor can update
  if (booking.studentId !== userId && booking.tutorId !== userId) {
    throw new Error("You don't have permission to update this booking");
  }

  // Prevent updating already completed/cancelled bookings
  if (["CANCELLED", "COMPLETED"].includes(booking.status)) {
    throw new Error("Booking already finalized");
  }

  return prisma.booking.update({
    where: { id: bookingId },
    data: { status },
  });
};
export const bookingServices = {
  createBooking,
  getBookingsByStudent,
  getBookingsByTutor,
  updateBookingStatus
};
