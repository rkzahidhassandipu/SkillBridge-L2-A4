import { prisma } from "../../lib/prisma";


type Slot = { date: string; startTime: string; endTime: string };

export interface UpdateAvailabilityResult {
  message?: string;
  count?: number;
}

 
const updateAvailability = async (
  tutorProfileId: string,
  slots: { day: string; startTime: string; endTime: string }[]
) => {
  // Fetch existing slots for this tutor
  const existingSlots = await prisma.tutorAvailability.findMany({
    where: { tutorProfileId },
  });

  // Filter only new slots
  const newSlots = slots.filter(
    (slot) =>
      !existingSlots.some(
        (e) =>
          e.day === slot.day &&
          e.startTime === slot.startTime &&
          e.endTime === slot.endTime
      )
  );

  if (!newSlots.length) {
    return { message: "No new slots to add" };
  }

  // Create new slots
  const created = await prisma.tutorAvailability.createMany({
    data: newSlots.map((slot) => ({
      tutorProfileId,
      day: slot.day,
      startTime: slot.startTime,
      endTime: slot.endTime,
    })),
    skipDuplicates: true,
  });

  return created;
};



const getAvailability = async (tutorProfileId: string) => {
  return prisma.tutorAvailability.findMany({
    where: { tutorProfileId },
    orderBy: { day: "asc" },
  });
};

export const availabilityServices = {
  updateAvailability,
  getAvailability,
};
