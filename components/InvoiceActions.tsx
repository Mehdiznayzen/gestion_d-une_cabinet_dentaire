import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { toast } from "sonner";
import { deleteInvoice, getInvoiceById, updateInvoice } from "@/lib/actions/invoices.actions";
import { CustomSelect } from "./CustomSelect";
import { useEffect, useState } from "react";
import { getPatientByUserId } from "@/lib/actions/patients.actions";
import { Patient2 } from "@/types";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { CustomInput } from "./CustomInput";
import { CustomTextarea } from "./CustomTextarea";
import { InvoiceStatus } from "@/lib/generated/prisma/enums";

type InvoiceActionsProps = {
  id: string;
};

const InvoiceActions = ({ id }: InvoiceActionsProps) => {
    const [patients, setPatients] = useState<Patient2[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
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

    const fetchInvoiceData = async () => {
        try {
            const res = await getInvoiceById(id);

            if (res.success && res.data) {
            const invoice = res.data;

            setFormData({
                patientId: invoice.patientId,
                invoiceNumber: invoice.invoiceNumber,
                issueDate: invoice.issueDate?.toISOString().split("T")[0] || "",
                dueDate: invoice.dueDate?.toISOString().split("T")[0] || "",
                status: invoice.status,
                totalAmount: String(invoice.totalAmount),
                paidAmount: String(invoice.paidAmount),
                notes: invoice.notes || "",
            });
            }
        } catch (error) {
            console.error("FETCH_INVOICE_ERROR:", error);
        }
    };
    
    useEffect(() => {
        fetchInvoiceData();
        fetchPatients();
    }, []);

    const handleChange = (name: string, value: string) => {
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleUpdateInvoice = async () => {
        try {
            if(formData.totalAmount < formData.paidAmount) {
                toast.error("Le montant payé ne peut pas être supérieur au montant total");
                return;
            }
            const res = await updateInvoice(id, formData);
            console.log("res", res);
            if (res.success) {
                toast.success("Facture mise à jour avec succès");
                setIsModalOpen(false);
            }
        } catch (error) {
            console.error("UPDATE_INVOICE_ERROR:", error);
            toast.error("Erreur lors de la mise à jour de la facture");
        }
    }

    const handleDelete = async (id: string) => {
        try {
            const res = await deleteInvoice(id);
            if (res.success) {
                toast.success("Facture supprimée avec succès");
                window.location.reload();
            }
        } catch (error) {
            console.error("DELETE_INVOICE_ERROR:", error);
            toast.error("Erreur lors de la suppression de la facture");
        }
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button 
                    variant="outline" 
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                >
                    <MoreHorizontal size={16} />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[180px] mx-1">
                <DropdownMenuGroup>
                        <Dialog>
                            <DialogTrigger asChild>
                                <DropdownMenuItem 
                                    onSelect={(e) => e.preventDefault()}
                                    className="gap-2 cursor-pointer"
                                >
                                    <Pencil className="h-4 w-4" /> Modifier
                                </DropdownMenuItem>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[550px] w-full">
                                <DialogHeader>
                                    <DialogTitle>Edit profile</DialogTitle>
                                    <DialogDescription>
                                        Make changes to your profile here. Click save when you&apos;re
                                        done.
                                    </DialogDescription>
                                </DialogHeader>
                                <form className="py-6 space-y-4" onSubmit={handleUpdateInvoice}>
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
                            </DialogContent>
                        </Dialog>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="gap-2 cursor-pointer">
                            <Trash2 className="mr-2 h-4 w-4" /> Supprimer
                        </DropdownMenuItem>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
                                <AlertDialogDescription>Cette action est irréversible.</AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel className="cursor-pointer">Annuler</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDelete(id)} className="bg-red-600 hover:bg-red-700 cursor-pointer">Supprimer</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default InvoiceActions