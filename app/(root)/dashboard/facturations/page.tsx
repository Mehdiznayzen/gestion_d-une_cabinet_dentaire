"use client";

import { FormEvent, useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { CustomInput } from "@/components/CustomInput";
import { CustomSelect } from "@/components/CustomSelect";
import { CustomTextarea } from "@/components/CustomTextarea";
import { getPatientByUserId } from "@/lib/actions/patients.actions";
import { Patient2 } from "@/types";
import { InvoiceStatus } from "@/lib/generated/prisma/enums";
import { createInvoice } from "@/lib/actions/invoices.actions";
import { toast } from "sonner";
import InvoicesData from "@/components/InvoicesData";
import GradientButton from "@/components/GradientButton";

const FacturationPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [patients, setPatients] = useState<Patient2[]>([]);
  const invoiceStatus = Object.values(InvoiceStatus);
  const [formData, setFormData] = useState({
    patientId: "",
    invoiceNumber: "",
    issueDate: "",
    dueDate: "",
    status: "DRAFT",
    totalAmount: "",
    paidAmount: "",
    notes: "",
  });

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await getPatientByUserId();

        if (res.success && res.data) {
          setPatients(res.data);
        } else {
          console.error(res.error);
        }
      } catch (error) {
        console.error("FETCH_PATIENTS_ERROR:", error);
      }
    };

    fetchPatients();
  }, [])

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateInvoice = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      if(formData.totalAmount < formData.paidAmount) {
        toast.error("Le montant payé ne peut pas être supérieur au montant total");
        return;
      }
      const invoice = await createInvoice(formData);
      if (invoice.success) {
        toast.success("Invoice created successfully!");
        setIsModalOpen(false);
      }
    } catch (error) {
      console.error("CREATE_INVOICE_ERROR:", error);
    }
  }

  return (
    <>
      <div className="space-y-6">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Paiements</h1>
            <p className="text-sm text-muted-foreground mt-1">Historique et suivi des paiements et ds facturations reçus</p>
          </div>
          <GradientButton
            onClick={() => setIsModalOpen(true)}
            icon={Plus}
          >
            Add New invoice
          </GradientButton>
        </header>
      </div>

      {
        isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
            <div className="relative bg-white w-full max-w-[550px] rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800 text-c">New Invoice Registration</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                  <X size={24} />
                </button>
              </div>

              <form className="p-6 space-y-4" onSubmit={handleCreateInvoice}>

                <div className="space-y-2">
                  <CustomSelect
                    label="Patient"
                    value={formData.patientId}
                    onValueChange={(value) => handleChange("patientId", value)}
                    options={patients.map((p) => ({
                      label: `${p.firstName} ${p.lastName}`,
                      value: p.id,
                    }))}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm text-slate-600 font-medium">Issue Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        value={formData.issueDate}
                        onChange={(e) => handleChange("issueDate", e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[hsl(199,89%,48%)]/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-slate-600 font-medium">Due Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        value={formData.dueDate}
                        onChange={(e) => handleChange("dueDate", e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[hsl(199,89%,48%)]/20"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <CustomSelect
                    label="Status"
                    value={formData.status}
                    onValueChange={(value) => handleChange("status", value)}
                    options={invoiceStatus.map((s) => ({
                      label: s,
                      value: s,
                    }))}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <CustomInput
                      label="Total Amount"
                      type="number"
                      placeholder="0 DH"
                      value={formData.totalAmount}
                      onChange={(e: any) => handleChange("totalAmount", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <CustomInput
                      label="Paid Amount"
                      type="number"
                      placeholder="0 DH"
                      value={formData.paidAmount}
                      onChange={(e: any) => handleChange("paidAmount", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <CustomTextarea
                    label="Notes"
                    value={formData.notes}
                    onChange={(e: any) => handleChange("notes", e.target.value)}
                  />
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-4 py-2.5 border border-slate-100 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button 
                    type="submit"
                    className="flex-1 px-4 py-2.5 cursor-pointer bg-gradient-to-r from-[hsl(199,89%,48%)] to-[hsl(152,60%,52%)] text-white font-semibold rounded-xl shadow-lg hover:opacity-90"
                  >
                    Save Invoice
                  </button>
                </div>

              </form>
            </div>
          </div>
        )
      }

      <InvoicesData />
    </>
  );
}

export default FacturationPage;