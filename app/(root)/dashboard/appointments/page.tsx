"use client";

import { useEffect, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  Clock,
  MoreVertical,
  Pencil,
  Trash2,
  CalendarDays,
  User,
  Stethoscope,
  Notebook,
} from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { getPatientByUserId } from "@/lib/actions/patients.actions";
import { AppointmentStatus } from "@/lib/generated/prisma/enums";
import { createAppointment, deleteAppointment, getAppointmentsByDate, updateAppointment } from "@/lib/actions/appointments.actions";
import { toast } from "sonner";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { getTreatments } from "@/lib/actions/treatments.actions";
import { CustomSelect } from "@/components/CustomSelect";
import { Appointment, Patient2, TreamentsProps } from "@/types";
import GradientButton from "@/components/GradientButton";

const statusConfig: Record<Appointment["status"], { label: string; className: string }> = {
  confirmed: { label: "Confirmé", className: "bg-emerald-100 text-emerald-700 border-emerald-200" },
  pending: { label: "En attente", className: "bg-amber-100 text-amber-700 border-amber-200" },
  cancelled: { label: "Annulé", className: "bg-red-100 text-red-700 border-red-200" },
};



const AppointmentsPage = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [dialogOpen, setDialogOpen] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [patients, setPatients] = useState<Patient2[]>([]);
  const [treatments, setTreatments] = useState<TreamentsProps[]>([]);

  useEffect(() => {
    const fetchTreatments = async () => {
      try {
        const res = await getTreatments();
        if (res.success) {
          setTreatments(res.data ?? []);
        } 
      } catch (error) {
        toast.error("Erreur lors du chargement des traitements");
      }
    }

    fetchTreatments();
  }, []);
  const treatmentOptions = treatments.map((t) => ({
    label: t.name,
    value: t.id,
  }));

  // Appointments state
  const [formStatus, setFormStatus] = useState<AppointmentStatus>(AppointmentStatus.EN_ATTENTE);
  const formatStatus = (status: string) => {
    switch (status) {
      case "CONFIRME":
        return "Confirmé";
      case "EN_ATTENTE":
        return "En attente";
      case "ANNULE":
        return "Annulé";
      default:
        return status;
    }
  };

  // Form state
  const [formPatient, setFormPatient] = useState("");
  const [formTime, setFormTime] = useState("");
  const [formTreatment, setFormTreatment] = useState("");
  const [formNotes, setFormNotes] = useState("");
  const [formDate, setFormDate] = useState<string>("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const statusList = Object.values(AppointmentStatus);

  // Function fetching patients from the database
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
  }, []);

  const fetchAppointmentsByDateFn = async (date: Date) => {
    try {
      setIsLoading(true);

      const res = await getAppointmentsByDate(date.toString());

      if (res.success && res.data) {
        const formattedAppointments: Appointment[] = res.data.map((appt: any) => ({
          id: appt.id,
          patientId: appt.patient.id, 
          patient: `${appt.patient.firstName} ${appt.patient.lastName}`,
          time: appt.time,
          treatment: appt.treatment.name,
          treatmentId: appt.treatment.id,
          status:
            appt.status === "CONFIRME"
              ? "confirmed"
              : appt.status === "EN_ATTENTE"
              ? "pending"
              : "cancelled",
          notes: appt.notes,
        }));

        setAppointments(formattedAppointments);
      } else {
        toast.error("Erreur lors du chargement des rendez-vous");
      }
    } catch (error) {
      console.error(error);
      toast.error("Erreur serveur");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (selectedDate) {
      fetchAppointmentsByDateFn(selectedDate);
    }
  }, [selectedDate]);
  
  const resetForm = () => {
    setFormPatient("");
    setFormTime("");
    setFormTreatment("");
    setFormNotes("");
    setEditingId(null);
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        const res = await updateAppointment(editingId, {
          patientId: formPatient,
          date: new Date(formDate),
          time: formTime,
          treatment: formTreatment,
          status: formStatus,
          notes: formNotes,
        });
        console.log(res);

        if (res.success) {
          toast.success("Rendez-vous modifié avec succès !");
        }
      } else {
        const res = await createAppointment({
          patientId: formPatient,
          date: selectedDate || new Date(),
          time: formTime,
          treatment: formTreatment,
          status: formStatus,
          notes: formNotes,
        });

        if (res.success) {
          toast.success("Rendez-vous créé avec succès !");
        }
      }

      resetForm();
      setDialogOpen(false);

      fetchAppointmentsByDateFn(selectedDate!);

    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de l'enregistrement");
    }
  };

  const handleEdit = (appt: Appointment) => {
    setEditingId(appt.id);

    setFormPatient(appt.patientId); 
    setFormTime(appt.time);
    setFormTreatment(appt.treatmentId);
    setFormNotes(appt.notes || "");
    setFormDate(format(selectedDate || new Date(), "yyyy-MM-dd"));

    setFormStatus(
      appt.status === "confirmed"
        ? AppointmentStatus.CONFIRME
        : appt.status === "pending"
        ? AppointmentStatus.EN_ATTENTE
        : AppointmentStatus.ANNULE
    );

    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await deleteAppointment(id);
      if (res.success) {
        toast.success("Rendez-vous supprimé avec succès !");
        window.location.reload();
      } else {
        console.error(res.error); 
        toast.error("Une erreur est survenue lors de la suppression du rendez-vous.");
      }
    } catch (error) {
      console.error("DELETE_ERROR:", error);
    }
  };
  const sortedAppointments = [...appointments].sort((a, b) => a.time.localeCompare(b.time));

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Rendez-vous</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Gérez les rendez-vous de votre cabinet dentaire
            </p>
          </div>
          <GradientButton
            onClick={() => {
              resetForm();
              setDialogOpen(true);
            }}
            className="gap-2 rounded-xl shadow-sm"
            icon={Plus}

          >
            Nouveau rendez-vous
          </GradientButton>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
          {/* Calendar Sidebar */}
          <Card className="shadow-card border-border/50 rounded-2xl h-[420px] flex flex-col">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-blue-500" />
                Calendrier
              </CardTitle>
            </CardHeader>
            <CardContent className="h-full flex items-center justify-center">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                locale={fr}
                className="w-full h-full"
                classNames={{
                  day_selected:
                    "bg-blue-500 text-white hover:bg-blue-600 focus:bg-blue-500",
                  day_today: "bg-blue-100 text-blue-700",
                }}
              />
            </CardContent>
          </Card>

          {/* Appointments List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">
                {selectedDate
                  ? format(selectedDate, "EEEE d MMMM yyyy", { locale: fr })
                  : "Sélectionnez une date"}
              </h2>
              <Badge variant="secondary" className="rounded-lg text-xs bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
                {sortedAppointments.length} rendez-vous
              </Badge>
            </div>

            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="rounded-2xl border-border/50">
                    <CardContent className="p-4 flex items-center gap-4">
                      <Skeleton className="h-10 w-10 rounded-xl" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-1/3" />
                        <Skeleton className="h-3 w-1/4" />
                      </div>
                      <Skeleton className="h-6 w-20 rounded-full" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : sortedAppointments.length === 0 ? (
              <Card className="rounded-2xl border-border/50 shadow-card">
                <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="p-4 rounded-2xl bg-primary/10 mb-4">
                    <CalendarDays className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">Aucun rendez-vous</h3>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    Il n'y a aucun rendez-vous prévu pour cette date. Cliquez sur "Nouveau rendez-vous" pour en ajouter un.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {sortedAppointments.map((appt) => {
                  const status = statusConfig[appt.status];
                  return (
                    <Card
                      key={appt.id}
                      className="rounded-2xl border-border/50 shadow-sm hover:shadow-md transition-shadow duration-200"
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start sm:items-center justify-between gap-3 flex-col sm:flex-row">
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="flex-shrink-0 h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                              <User className="h-5 w-5 text-blue-500" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-foreground truncate">{appt.patient}</p>
                              <div className="flex items-center gap-3 text-sm text-muted-foreground mt-0.5">
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3.5 w-3.5" />
                                  {appt.time}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Stethoscope className="h-3.5 w-3.5" />
                                  {appt.treatment}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 self-end sm:self-center">
                            <Badge variant="outline" className={`rounded-lg text-xs border ${status.className}`}>
                              {status.label}
                            </Badge>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg cursor-pointer">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="rounded-xl">
                                <DropdownMenuItem onClick={() => handleEdit(appt)} className="gap-2 cursor-pointer">
                                  <Pencil className="h-4 w-4" />
                                  Modifier
                                </DropdownMenuItem>

                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <DropdownMenuItem
                                      onSelect={(e) => e.preventDefault()} 
                                      className="gap-2 text-destructive focus:text-destructive cursor-pointer"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                      Supprimer
                                    </DropdownMenuItem>
                                  </AlertDialogTrigger>

                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>
                                        Confirmer la suppression
                                      </AlertDialogTitle>

                                      <AlertDialogDescription>
                                        Êtes-vous sûr de vouloir supprimer ce rendez-vous ? 
                                        Cette action est irréversible et les données seront définitivement perdues.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>

                                    <AlertDialogFooter>
                                      <AlertDialogCancel>
                                        Annuler
                                      </AlertDialogCancel>

                                      <AlertDialogAction
                                        onClick={() => handleDelete(appt.id)}
                                        className="bg-destructive text-white hover:bg-destructive/90"
                                      >
                                        Supprimer définitivement
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                                
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <Dialog
        open={dialogOpen} 
        onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}
      >
        <DialogContent className="sm:max-w-lg rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-center">{editingId ? "Modifier le rendez-vous" : "Nouveau rendez-vous"}</DialogTitle>
            <DialogDescription className="text-center">
              {editingId
                ? "Modifiez les informations du rendez-vous."
                : "Remplissez les informations pour créer un nouveau rendez-vous."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2 w-full">
              <Label htmlFor="patient">Patient</Label>

              <Select value={formPatient} onValueChange={setFormPatient}>
                <SelectTrigger id="patient" className="w-full rounded-xl">
                  <SelectValue placeholder="Sélectionner un patient" />
                </SelectTrigger>

                <SelectContent className="rounded-xl">
                  {
                    patients.length === 0 && (
                      <SelectItem value="empty" disabled>
                        Aucun patient trouvé
                      </SelectItem>
                    )
                  }

                  {
                    patients.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.firstName} {p.lastName}
                      </SelectItem>
                    ))
                  }
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  className="rounded-xl"
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Heure</Label>
                <Input
                  id="time"
                  type="time"
                  className="rounded-xl"
                  value={formTime}
                  onChange={(e) => setFormTime(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2 w-full">
              <CustomSelect
                label="Type de traitement"
                value={formTreatment}
                onValueChange={setFormTreatment}
                options={treatmentOptions}
              />
            </div>

            <div className="space-y-2 w-full">
              <Label htmlFor="status">Statut</Label>

              <Select
                value={formStatus}
                onValueChange={(value) => setFormStatus(value as AppointmentStatus)}
              >
                <SelectTrigger className="w-full rounded-xl">
                  <SelectValue placeholder="Sélectionner un statut" />
                </SelectTrigger>

                <SelectContent className="rounded-xl">
                  {statusList.map((s) => (
                    <SelectItem key={s} value={s}>
                      {formatStatus(s)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                placeholder="Ajouter des notes..."
                className="rounded-xl resize-none"
                rows={3}
                value={formNotes}
                onChange={(e) => setFormNotes(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <DialogClose asChild>
              <Button 
                variant="outline"
                className="flex-1 px-4 py-2.5 border border-slate-100 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 cursor-pointer"
              >
                Annuler
              </Button>
            </DialogClose>
            <Button
              onClick={handleSave}
              disabled={!formPatient || !formTime || !formTreatment || !formStatus}
              className="flex-1 px-4 py-2.5 cursor-pointer bg-gradient-to-r from-[hsl(199,89%,48%)] to-[hsl(152,60%,52%)] text-white font-semibold rounded-xl shadow-lg hover:opacity-90"

            >
              {editingId ? "Enregistrer" : "Créer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default AppointmentsPage;