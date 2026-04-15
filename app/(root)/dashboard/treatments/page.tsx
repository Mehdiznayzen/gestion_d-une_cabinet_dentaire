"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Plus, DollarSign, Hash } from "lucide-react";
import { CustomInput } from "@/components/CustomInput";
import { createTreatment } from "@/lib/actions/treatments.actions";
import { toast } from "sonner";
import TraitementData from "@/components/TraitementData";
import { Treatment } from "@/types";
import GradientButton from "@/components/GradientButton";

const mockTreatments: Treatment[] = [
  { id: "1", patient: "Marie Dupont", type: "Détartrage", tooth: "-", status: "completed", date: "2026-04-01", cost: 80 },
  { id: "2", patient: "Jean Martin", type: "Extraction", tooth: "36", status: "in_progress", date: "2026-04-03", cost: 150 },
  { id: "3", patient: "Sophie Bernard", type: "Couronne céramique", tooth: "14", status: "planned", date: "2026-04-10", cost: 650 },
  { id: "4", patient: "Pierre Leroy", type: "Blanchiment", tooth: "-", status: "completed", date: "2026-03-28", cost: 350 },
  { id: "5", patient: "Claire Moreau", type: "Implant dentaire", tooth: "46", status: "in_progress", date: "2026-04-05", cost: 1200 },
  { id: "6", patient: "Lucas Petit", type: "Plombage composite", tooth: "25", status: "completed", date: "2026-04-02", cost: 120 },
  { id: "7", patient: "Emma Roux", type: "Orthodontie", tooth: "-", status: "planned", date: "2026-04-15", cost: 3500 },
];

const statusLabelMap: Record<string, string> = {
  PLANNED: "Planifié",
  IN_PROGRESS: "En cours",
  COMPLETED: "Terminé",
};

const TreatmentsPage = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    defaultCost: ""
  });
  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      defaultCost: ""
    });
    setEditingId(null);
  };

  const handleSave = async () => {
    try {
      const traitement = await createTreatment({
        name: formData.name,
        description: formData.description,
        defaultCost: Number(formData.defaultCost),
      })

      if (traitement.success) {
        toast.success("Le traitement a été créé avec succès !");
        resetForm();
        setDialogOpen(false);
      } else {
        toast.error("Erreur lors de la création du traitement !");
        console.error("Erreyur est ", traitement.error);
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground ">Traitements</h1>
            <p className="text-sm text-muted-foreground mt-1">Suivez et gérez les traitements de vos patients</p>
          </div>
           <GradientButton
              onClick={() => { resetForm(); setDialogOpen(true); }}
              icon={Plus}
            >
              Nouveau traitement
            </GradientButton>
        </div>

        
      </div>

      {/* Dialog */}
      <Dialog 
        open={dialogOpen} 
        onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}
      >
        <DialogContent className="sm:max-w-lg rounded-2xl">
          <DialogHeader className="my-1">
            <DialogTitle className="text-center">{editingId ? "Modifier le traitement" : "Nouveau traitement"}</DialogTitle>
            <DialogDescription className="text-center">{editingId ? "Modifiez les informations du traitement." : "Ajoutez un nouveau traitement pour vos patients."}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2 w-full">
              <CustomInput
                label="Le nom du traitement"
                placeholder="ex: Blanchiment"
                icon={<Hash size={16} />}
                value={formData.name}
                onChange={(e: any) => handleChange("name", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <CustomInput
                label="Coût (DH)"
                icon={<DollarSign size={16} />}
                value={formData.defaultCost}
                onChange={(e: any) => handleChange("defaultCost", e.target.value)}
                placeholder={"ex: 100"}
              />
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea 
                className="rounded-xl resize-none" 
                rows={3} 
                placeholder="Ajouter une description du traitement..." 
                value={formData.description} 
                onChange={(e) => setFormData({ ...formData, description: e.target.value })} 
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
              disabled={!formData.name || !formData.description || !formData.defaultCost} 
              className="flex-1 px-4 py-2.5 cursor-pointer bg-gradient-to-r from-[hsl(199,89%,48%)] to-[hsl(152,60%,52%)] text-white font-semibold rounded-xl shadow-lg hover:opacity-90"
            >
              {editingId ? "Enregistrer" : "Créer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/*  */}
      <TraitementData />
    </>
  );
}

export default TreatmentsPage;