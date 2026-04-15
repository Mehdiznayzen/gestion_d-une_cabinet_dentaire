"use client";

import { deleteTreatment, getTreatments, updateTreatment } from "@/lib/actions/treatments.actions";
import { FileText, Loader2, MoreVertical, Pencil, Search, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "./ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { 
    Dialog, 
    DialogContent, 
    DialogHeader, 
    DialogTitle, 
    DialogFooter 
} from "@/components/ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { TraitementProps } from "@/types";

const TraitementData = () => {
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [traitements, setTraitements] = useState<TraitementProps[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    
    // États pour la modification
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [selectedTreatment, setSelectedTreatment] = useState<TraitementProps | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fetchTraitements = async () => {
        try {
            setIsLoading(true);
            const res = await getTreatments();
            if(res.success) setTraitements(res.data ?? []);
        } catch (error) {
            toast.error("Erreur lors du chargement des traitements");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchTraitements();
    }, []);

    const filteredTraitements = traitements.filter((tr) =>
        tr.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleEditClick = (item: TraitementProps) => {
        setSelectedTreatment(item);
        setIsEditDialogOpen(true);
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedTreatment) return;

        try {
            setIsSubmitting(true);
            const res = await updateTreatment({
                id: selectedTreatment.id,
                name: selectedTreatment.name,
                description: selectedTreatment.description ?? undefined,
                defaultCost: selectedTreatment.defaultCost ?? undefined
            });

            if (res.success) {
                toast.success("Traitement mis à jour");
                setIsEditDialogOpen(false);
                fetchTraitements();
                window.location.reload();
            }
        } catch (error) {
            toast.error("Erreur lors de la modification");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            const res = await deleteTreatment(id);
            if(res.success) {
                toast.success("Traitement supprimé");
                setTraitements(prev => prev.filter(t => t.id !== id));
            }
        } catch (error) {
            toast.error("Erreur lors de la suppression");
        }
    };

    return (
        <>
            {/* SEARCH BAR */}
            <div className="bg-white p-2 my-4 rounded-2xl mb-6 flex flex-col md:flex-row gap-4 items-center shadow-sm border border-slate-100">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                        type="text"
                        placeholder="Rechercher par le nom du traitement..."
                        className="w-full text-[14px] pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 text-slate-600"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {isLoading ? (
                <div className="flex flex-col items-center justify-center p-20 text-slate-400">
                    <Loader2 className="animate-spin mb-2" size={32} />
                    <p>Chargement des traitements...</p>
                </div>
            ) : (
                <div className="overflow-x-auto bg-white rounded-xl border border-slate-100">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-400 text-xs uppercase font-semibold">
                                <th className="px-6 py-4">Nom</th>
                                <th className="px-6 py-4">Description</th>
                                <th className="px-6 py-4">Coût</th>
                                <th className="px-6 py-4">Créé À</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredTraitements.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                                                <FileText size={20} />
                                            </div>
                                            <span className="font-medium text-slate-700">{item.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-500 max-w-xs truncate">
                                        {item.description || "-"}
                                    </td>
                                    <td className="px-6 py-4 text-sm font-semibold text-emerald-600">
                                        {item.defaultCost?.toLocaleString() ?? "0"} €
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-500">
                                        {new Date(item.createdAt).toLocaleDateString('fr-FR')}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon"><MoreVertical size={16}/></Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="rounded-xl">
                                                <DropdownMenuItem onClick={() => handleEditClick(item)} className="gap-2 cursor-pointer">
                                                    <Pencil className="h-4 w-4" /> Modifier
                                                </DropdownMenuItem>
                                                
                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <button className="relative flex w-full cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-red-50 hover:text-red-600">
                                                            <Trash2 className="mr-2 h-4 w-4" /> Supprimer
                                                        </button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
                                                            <AlertDialogDescription>Cette action est irréversible.</AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>Annuler</AlertDialogCancel>
                                                            <AlertDialogAction onClick={() => handleDelete(item.id)} className="bg-red-600 hover:bg-red-700">Supprimer</AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* MODALE DE MODIFICATION */}
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogContent>
                    <DialogHeader><DialogTitle>Modifier le traitement</DialogTitle></DialogHeader>
                    <form onSubmit={handleUpdate} className="space-y-4 pt-4">
                        <div className="space-y-2">
                            <Label>Nom du traitement</Label>
                            <Input 
                                value={selectedTreatment?.name || ""} 
                                onChange={(e) => setSelectedTreatment(prev => prev ? {...prev, name: e.target.value} : null)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Coût (€)</Label>
                            <Input 
                                type="number"
                                value={selectedTreatment?.defaultCost || 0} 
                                onChange={(e) => setSelectedTreatment(prev => prev ? {...prev, defaultCost: Number(e.target.value)} : null)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Description</Label>
                            <Input 
                                value={selectedTreatment?.description || ""} 
                                onChange={(e) => setSelectedTreatment(prev => prev ? {...prev, description: e.target.value} : null)}
                            />
                        </div>
                        <DialogFooter className="pt-4">
                            <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>Annuler</Button>
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Enregistrer les modifications
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default TraitementData;
