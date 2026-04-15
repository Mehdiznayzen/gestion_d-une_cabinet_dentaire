"use server";

import { auth } from "@clerk/nextjs/server";
import prisma from "../prisma";
import { CreateTreatmentData, UpdateTreatmentData } from "@/types";

export const getTreatments = async () => {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    const treatments = await prisma.treatmentCategory.findMany({
      where: { userId },
    });

    return { success: true, data: treatments };
  } catch (error) {
    console.error("GET_TREATMENTS_ERROR:", error);
    return { success: false, error: "Failed to fetch treatments" };
  }
}

export const createTreatment = async (data: CreateTreatmentData) => {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    const treatmentCategory = await prisma.treatmentCategory.create({
      data: {
        name: data.name,
        description: data.description,
        defaultCost: data.defaultCost,
        userId,
      },
    });

    return { success: true, data: treatmentCategory };
  } catch (error: any) {
    console.error("CREATE_TREATMENT_ERROR:", error);
    return { 
      success: false, 
      error: error.message 
    };
  }
};

export const updateTreatment = async (data: UpdateTreatmentData) => {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    const updatedTreatment = await prisma.treatmentCategory.update({
      where: {
        id: data.id,
      },
      data: {
        name: data.name,
        description: data.description,
        defaultCost: data.defaultCost,
      }
    });
    return { success: true, data: updatedTreatment };
  } catch (error: any) {
    console.error("UPDATE_TREATMENT_ERROR:", error);
    return { 
      success: false, 
      error: error.message 
    };
  }
}

export const deleteTreatment = async (treatmentId: string) => {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    await prisma.treatmentCategory.delete({
      where: {
        id: treatmentId,
      },
    });

    return { success: true};
  } catch (error: any) {
    console.error("DELETE_TREATMENT_ERROR:", error);
    return { 
      success: false, 
      error: error.message 
    };
  }
}