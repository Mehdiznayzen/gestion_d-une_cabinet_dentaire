"use server";

import { auth } from "@clerk/nextjs/server";
import prisma from "../prisma";
import { AppointmentStatus } from "../generated/prisma/enums";
import { startOfDay, endOfDay } from "date-fns";
import { CreateAppointmentInput } from "@/types";

export const getAppointments = async () => {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    const appointments = await prisma.appointment.findMany({
      where: { userId },
      include: {
        patient: true,
        treatment: true,
      },
    });

    return { success: true, data: appointments };
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return { success: false, error: "Failed to fetch appointments" };
  }
}

export const getAppointmentsByDate = async (dateString: string) => {
  try {
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    const date = new Date(dateString);

    const appointments = await prisma.appointment.findMany({
      where: {
        userId,
        date: {
          gte: startOfDay(date),
          lte: endOfDay(date),
        },
      },
      include: {
        patient: true,
        treatment: true,
      },
    });

    return { success: true, data: appointments };
  } catch (error) {
    console.error("Error fetching appointments by date:", error);
    return { success: false, error: "Failed to fetch appointments by date" };
  }
};

export const getAppointmentsDateDesc = async () => {
  try {
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    const today = startOfDay(new Date());
    const appointments = await prisma.appointment.findMany({
      where: {
        userId,
        date: {
          gte: today, 
        },
        status: {
          not : "ANNULE"
        }
      },
      orderBy: {
        date: "desc",
      },
      include: {
        patient: true,
        treatment: true,
      },
    });

    return { success: true, data: appointments };
  } catch (error) {
    console.error("Error fetching appointments by date desc:", error);
    return { success: false, error: "Failed to fetch appointments by date desc" };
  }
};

export const createAppointment = async (data: CreateAppointmentInput) => {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    const appointment = await prisma.appointment.create({
      data: {
        patientId: data.patientId,
        userId: userId,
        date: data.date,
        time: data.time,
        treatmentId: data.treatment,
        status: data.status ?? AppointmentStatus.EN_ATTENTE,
        notes: data.notes,
      },
      include: {
        patient: true,
        treatment: true,
      },
    });

    return { success: true, data: appointment };
  } catch (error) {
    console.error("Error creating appointment:", error);
    return { success: false, error: "Failed to create appointment" };
  }
};

export const updateAppointment = async (appointmentId: string, data: Partial<CreateAppointmentInput>) => {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    const appointment = await prisma.appointment.update({
      where: {
        id: appointmentId,
      },
      data: {
        patientId: data.patientId,
        date: data.date,
        time: data.time,
        treatmentId: data.treatment,
        status: data.status,
        notes: data.notes,
      },
    });

    return { success: true, data: appointment };
  } catch (error) {
    console.error("Error updating appointment:", error);
    return { success: false, error: "Failed to update appointment", msg: error };
  }
};

export const deleteAppointment = async (appointmentId: string) => {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    await prisma.appointment.delete({
      where: {
        id: appointmentId,
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Error deleting appointment:", error);
    return { success: false, error: "Failed to delete appointment" };
  }
}