"use server";

import prisma from "@/lib/prisma";
import { CreatePatientInput } from "@/types";
import { auth } from "@clerk/nextjs/server";

export async function getPatients() {
  try {
    const { userId } = await auth()
    if (!userId) throw new Error("Unauthorized");

    const patients = await prisma.patient.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: "desc",
      },
      include: {
        treatment: true
      }
    })
    return { success: true, data: patients };
  } catch (error) {
    console.error("GET_PATIENTS_ERROR:", error);
    return { success: false, error: "Failed to fetch patients" };
  }
}

export async function getPatientById(id: string) {
  try {
    const patient = await prisma.patient.findUnique({
      where: { id },
      include: {
        treatment: true,
      },
    });
    if (!patient) {
      return { success: false, error: "Patient not found" };
    }
    return { success: true, data: patient };
  } catch (error) {
    console.error("GET_PATIENT_BY_ID_ERROR:", error);
    return { success: false, error: "Failed to fetch patient" };
  }
}

export async function getPatientByUserId() {
  try {
    const { userId } = await auth()
    if (!userId) throw new Error("Unauthorized");

    const patient = await prisma.patient.findMany({
      where: {
        userId,
      },
    });

    if (!patient) {
      return { success: false, error: "Patient not found" };
    }

    return { success: true, data: patient };
  } catch (error) {
    console.error("GET_PATIENT_BY_USER_ID_ERROR:", error);
    return { success: false, error: "Failed to fetch patient" };
  }
}

export async function createPatients(data: CreatePatientInput) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    const email = data.email?.trim() || null;

    if (email) {
      const existingPatient = await prisma.patient.findUnique({
        where: { email },
      });

      if (existingPatient) {
        return {
          success: false,
          error: "Cet email existe déjà",
        };
      }
    }

    const patient = await prisma.patient.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email,
        phone: data.phone,
        gender: data.gender,
        address: data.address,
        status: data.status as any,
        NationalCardNumber: data.NationalCardNumber,
        userId,
        treatmentId: data.treatmentType,
        lastVisit: data.lastVisit ? new Date(data.lastVisit) : null,
      },
    });

    return { success: true, data: patient };
  } catch (error: any) {
    if (error.code === "P2002") {
      return { success: false, error: "Email déjà utilisé" };
    }

    return { success: false, error: "Erreur serveur" };
  }
}

export async function updatePatient(id: string, data: CreatePatientInput) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    const patient = await prisma.patient.update({
      where: {
        id,
      },
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        gender: data.gender,
        address: data.address,
        status: data.status as any,
        NationalCardNumber: data.NationalCardNumber,
        treatmentId: data.treatmentType || null,
        lastVisit: data.lastVisit && data.lastVisit !== "" ? new Date(data.lastVisit) : null,
      },
    });

    return { success: true, data: patient };
  } catch (error: any) {
    console.error("CREATE_PATIENT_ERROR:", error);
    return {
      success: false, 
      error: error.message || "Failed to create patient" 
    };
  }
}

export async function deletePatient(id: string) {
  try {
    await prisma.patient.delete({
      where: {
        id,
      },
    });
    return { success: true };
  } catch (error) {
    console.error("DELETE_PATIENT_ERROR:", error);
    return { success: false, error: "Failed to delete patient" };
  }
}