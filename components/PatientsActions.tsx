"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { deletePatient, getPatientById, updatePatient } from "@/lib/actions/patients.actions"
import { Calendar, Mail, MoreHorizontal, Phone, User } from "lucide-react"
import { toast } from "sonner"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useEffect, useState } from "react"
import { CustomInput } from "./CustomInput"
import { CustomSelect } from "./CustomSelect"
import { CustomTextarea } from "./CustomTextarea"
import { getTreatments } from "@/lib/actions/treatments.actions"
import { TreamentsProps } from "@/types"

const PatientsActions = ({ id }: { id : string }) => {
    const [isUpdating, setIsUpdating] = useState(false);
    const [open, setOpen] = useState(false);
    const [treatments, setTreatments] = useState<TreamentsProps[]>([]);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        gender: "",
        address: "",
        status: "NOUVEAU",
        NationalCardNumber: "",
        treatmentType: "",
        lastVisit: ""
    });

    useEffect(() => {
        const fetchPatient = async () => {
            try {
                const res = await getPatientById(id);
                if (res.success && res.data) {
                    const p = res.data;
                    console.log("p",p.treatment?.name);

                    setFormData({
                        firstName: p.firstName || "",
                        lastName: p.lastName || "",
                        email: p.email || "",
                        phone: p.phone || "",
                        gender: p.gender || "",
                        address: p.address || "",
                        status: p.status || "NOUVEAU",
                        NationalCardNumber: p.NationalCardNumber || "",
                        treatmentType: p.treatmentId || "",
                        lastVisit: p.lastVisit
                        ? new Date(p.lastVisit).toISOString().split("T")[0]
                        : "",
                    });
                }
            } catch (error) {
                toast.error("Erreur lors du chargement");
            }
        };
        const fetchTreatments = async () => {
            try {
            const res = await getTreatments();
            if (res.success) {
                setTreatments(res.data ?? []);
            }
            } catch (error) {
            toast.error("Erreur chargement traitements");
            }
        };

        fetchTreatments();
        fetchPatient();
    }, [id]); 
    const treatmentOptions = treatments.map((t: any) => ({
        label: t.name,
        value: t.id,
    }));

    const handleChange = (name: string, value: string) => {
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const deletePatientAction = async () => {
        try {
            const patient = await deletePatient(id);
            if(patient.success) {
                toast.success("Patient supprimé avec succès");
            }
        } catch (error) {
            console.error("DELETE_PATIENT_ERROR:", error);
            toast.error("Erreur lors de la suppression du patient");
        }
    }

    const handleEditPatient = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsUpdating(true);

        try {
            const res = await updatePatient(id, formData);

            if (res.success) {
                toast.success("Patient mis à jour avec succès");
                setOpen(false);
                window.location.reload(); 
            } else {
                toast.error(res.error || "Une erreur est survenue");
            }
        } catch (error) {
            console.error("UPDATE_ERROR:", error);
            toast.error("Erreur de connexion au serveur");
        } finally {
            setIsUpdating(false);
        }
    };
        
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
                                className="cursor-pointer"
                                onSelect={(e) => e.preventDefault()}
                            >
                                Modifier un patient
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
                            <form className="p-6 space-y-4" onSubmit={handleEditPatient}>
                                <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <CustomInput
                                    label="First Name"
                                    placeholder="John"
                                    icon={<User size={16} />}
                                    value={formData.firstName}
                                    onChange={(e: any) => handleChange("firstName", e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <CustomInput
                                    label="Last Name"
                                    placeholder="Doe"
                                    icon={<User size={16} />}
                                    value={formData.lastName}
                                    onChange={(e: any) => handleChange("lastName", e.target.value)}
                                    />
                                </div>
                                </div>
                                
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <CustomInput
                                            label="Phone"
                                            placeholder="0690123456"
                                            icon={<Phone size={16} />}
                                            value={formData.phone}
                                            onChange={(e: any) => handleChange("phone", e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <CustomInput
                                            label="Email"
                                            placeholder="john@example.com"
                                            icon={<Mail size={16} />}
                                            value={formData.email}
                                            onChange={(e: any) => handleChange("email", e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <CustomInput
                                            label="Numéro nationale"
                                            placeholder="BK569842"
                                            icon={<Mail size={16} />}
                                            value={formData.NationalCardNumber}
                                            onChange={(e: any) => handleChange("NationalCardNumber", e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                <CustomSelect
                                    label="Gender"
                                    value={formData.gender}
                                    onValueChange={(value) => handleChange("gender", value)}
                                    options={[
                                    { label: "Male", value: "male" },
                                    { label: "Female", value: "female" },
                                    ]}
                                />
                                </div>

                                <CustomSelect
                                    label="Type de traitement"
                                    value={formData.treatmentType}
                                    onValueChange={(value) => handleChange("treatmentType", value)}
                                    options={treatmentOptions}
                                />

                                <div className="space-y-2">
                                <CustomSelect
                                    label="Status"
                                    value={formData.status}
                                    onValueChange={(value) => handleChange("status", value)}
                                    options={[
                                    { label: "Nouveau", value: "NOUVEAU" },
                                    { label: "Suivi", value: "SUIVI" },
                                    { label: "Actif", value: "ACTIF" },
                                    { label: "Inactif", value: "INACTIF" },
                                    ]}
                                />
                                </div>
                                
                                <div className="space-y-2">
                                <label className="text-sm text-slate-600 font-medium">Last Visit</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                    <input
                                        type="date"
                                        value={formData.lastVisit}
                                        onChange={(e) => handleChange("lastVisit", e.target.value)}
                                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[hsl(199,89%,48%)]/20 text-slate-600"
                                    />
                                </div>
                                </div>

                                <div className="space-y-2">
                                <CustomTextarea
                                    label="Home Address"
                                    value={formData.address}
                                    onChange={(e: any) => handleChange("address", e.target.value)}
                                />
                                </div>

                                <div className="pt-4 flex gap-3">
                                <button 
                                    type="button"
                                    className="flex-1 px-4 py-2.5 border border-slate-100 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit"
                                    className="flex-1 px-4 py-2.5 cursor-pointer bg-gradient-to-r from-[hsl(199,89%,48%)] to-[hsl(152,60%,52%)] text-white font-semibold rounded-xl shadow-lg hover:opacity-90"
                                >
                                    Save Patient
                                </button>
                                </div>
                            </form>
                        </DialogContent>
                    </Dialog>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="cursor-pointer bg-red-50 text-red-600 px-2 py-1.5 text-sm rounded-sm"
                            >
                                Supprimer un patient
                            </div>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Cette action est irréversible. Toutes les données liées à ce patient seront définitivement supprimées.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel className="cursor-pointer">Annuler</AlertDialogCancel>
                                <AlertDialogAction onClick={deletePatientAction} className="cursor-pointer">
                                    Supprimer
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default PatientsActions