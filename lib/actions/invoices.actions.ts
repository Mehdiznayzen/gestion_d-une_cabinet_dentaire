"use server";

import { auth } from "@clerk/nextjs/server";
import prisma from "../prisma";
import { CreateInvoice } from "@/types";
import { InvoiceStatus } from "../generated/prisma/enums";

export const getInvoiceById = async (invoiceId: string) => {
  try {
    const { userId } = await auth();
    if (!userId) {
      return { success: false, data: null, error: "Unauthorized" }; 
    }

    const invoice = await prisma.invoice.findUnique({
      where: {
        id: invoiceId,
        userId,
      },
      include: {
        patient: true,
      },
    });

    return { success: true, data: invoice };
  } catch (error) {
    console.error("GET_INVOICE_BY_ID_ERROR:", error);
    return { success: false, data: null, error: "Failed to fetch invoice" }; 
  }
};

export const getInvoices = async () => {
  try {
    const { userId } = await auth();
    if (!userId) {
      return { success: false, data: [], error: "Unauthorized" };
    }

    const invoices = await prisma.invoice.findMany({
      where: { userId },
      include: {
        patient: true,
      },
    });

    return { success: true, data: invoices };
  } catch (error) {
    console.error("GET_INVOICES_ERROR:", error);
    return { success: false, data: [], error: "Failed to fetch invoices" };
  }
};

const generateInvoiceNumber = async (userId: string) => {
  const year = new Date().getFullYear();

  const lastInvoice = await prisma.invoice.findFirst({
    where: {
      userId,
      invoiceNumber: {
        startsWith: `FAC-${year}-`,
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  let nextNumber = 1;

  if (lastInvoice) {
    const lastNumber = parseInt(
      lastInvoice.invoiceNumber.split("-")[2]
    );
    nextNumber = lastNumber + 1;
  }

  const paddedNumber = String(nextNumber).padStart(4, "0");
  return `FAC-${year}-${paddedNumber}`;
};
export const createInvoice = async (data: CreateInvoice) => {
  try {
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    const invoiceNumber = await generateInvoiceNumber(userId);

    const total = Number(data.totalAmount);
    const paid = Number(data.paidAmount);

    const invoice = await prisma.invoice.create({
      data: {
        patientId: data.patientId,
        invoiceNumber,

        issueDate: new Date(data.issueDate),
        dueDate: data.dueDate ? new Date(data.dueDate) : null,

        status: data.status as InvoiceStatus,

        totalAmount: total,
        paidAmount: paid,
        balance: total - paid,

        notes: data.notes,
        userId,
      },
      include: {
        patient: true,
      },
    });

    return { success: true, data: invoice };
  } catch (error) {
    console.error("CREATE_INVOICE_ERROR:", error);
    return { success: false, error: "Failed to create invoice" };
  }
};

export const updateInvoice = async (invoiceId: string,data: Partial<CreateInvoice>) => {
  try {
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    const existingInvoice = await prisma.invoice.findUnique({
      where: { id: invoiceId },
    });

    if (!existingInvoice || existingInvoice.userId !== userId) {
      return { success: false, error: "Invoice not found or unauthorized" };
    }

    const total = data.totalAmount !== undefined ? Number(data.totalAmount) : existingInvoice.totalAmount;
    const paid = data.paidAmount !== undefined ? Number(data.paidAmount) : existingInvoice.paidAmount;
    const issueDate = data.issueDate ? new Date(data.issueDate) : existingInvoice.issueDate;
    const dueDate =
      data.dueDate !== undefined
        ? data.dueDate
          ? new Date(data.dueDate)
          : null
        : existingInvoice.dueDate;

    const updatedInvoice = await prisma.invoice.update({
      where: { id: invoiceId },
      data: {
        patientId: data.patientId ?? existingInvoice.patientId,
        issueDate,
        dueDate,
        status: data.status ? (data.status as InvoiceStatus) : existingInvoice.status,
        totalAmount: total,
        paidAmount: paid,
        balance: total - paid,
        notes: data.notes ?? existingInvoice.notes,
      },
      include: {
        patient: true,
      },
    });

    return { success: true, data: updatedInvoice };
  } catch (error) {
    console.error("UPDATE_INVOICE_ERROR:", error);
    return { success: false, error: "Failed to update invoice" };
  }
};

export const deleteInvoice = async (invoiceId: string) => {
  try {
    const { userId } = await auth();
    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    await prisma.invoice.delete({
          where: {
            id: invoiceId,
          },
        });
        return { success: true };
  } catch (error) {
    console.error("DELETE_INVOICE_ERROR:", error);
    return { success: false, error: "Failed to delete invoice" };
  }
}