"use client";

import { getInvoices } from "@/lib/actions/invoices.actions";
import { FetchInvoice } from "@/types";
import { Loader2, Search } from "lucide-react"
import { useEffect, useState } from "react";
import InvoiceActions from "./InvoiceActions";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { InvoiceStatus } from "@/lib/generated/prisma/enums";

const INVOICE_STATUS = {
    DRAFT: "DRAFT",
    SENT: "SENT",
    PARTIAL: "PARTIAL",
    PAID: "PAID",
    CANCELLED: "CANCELLED",
} as const;

const InvoicesData = () => {
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [invoices, setInvoices] = useState<FetchInvoice[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [filterStatus, setFilterStatus] = useState<"all" | InvoiceStatus>("all");
    const invoice_status_labels: Record<string, string> = {
        DRAFT: "Brouillon",
        SENT: "Envoyée",
        PARTIAL: "Partiellement payée",
        PAID: "Payée",
        CANCELLED: "Annulée"
    };
    
    const fetchInvoices = async () => {
        try {
            const res = await getInvoices();
            if (res.success) setInvoices(res.data);
        } catch (error) {
            console.error("FETCH_INVOICES_ERROR:", error);
        }finally{
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchInvoices();
    }, []);

    const filteredFacturations = invoices.filter((tr) => {
        const fullName = `${tr.patient.firstName} ${tr.patient.lastName}`.toLowerCase();
        const matchSearch = fullName.includes(searchTerm.toLowerCase());

        const matchStatus = filterStatus === "all" || tr.status === filterStatus;
        return matchSearch && matchStatus;
    });

    return (
        <main className="">
            {/* SEARCH BAR */}
            <div className="bg-white p-2 my-4 rounded-2xl mb-6 flex flex-col md:flex-row gap-4 items-center shadow-sm border border-slate-100">
                <div className="relative flex-1 w-full">
                    <Search 
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" 
                        size={16} 
                    />
                    <input
                        type="text"
                        placeholder="Rechercher par le nom du patient..."
                        className="w-full text-[14px] pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 text-slate-600"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value)}>
                    <SelectTrigger className="w-full sm:w-[180px] rounded-xl p-5 cursor-pointer">
                        <SelectValue placeholder="Statut" />
                    </SelectTrigger>

                    <SelectContent className="rounded-xl">
                        <SelectItem value="all">Tous les statuts</SelectItem>

                        {Object.values(INVOICE_STATUS).map((status) => (
                        <SelectItem key={status} value={status}>
                            {invoice_status_labels[status]}
                        </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {
                isLoading ? (
                    <div className="flex flex-col items-center justify-center p-20 text-slate-400">
                        <Loader2 className="animate-spin mb-2" size={32} />
                        <p>Chargement des facturations...</p>
                    </div>
                ) : (
                    filteredFacturations.length === 0 ? (
                        <div className="flex flex-col items-center justify-center text-slate-400">
                            <div className="bg-slate-100 rounded-full p-4 mb-3">
                                <Search size={28} />
                            </div>

                            <p className="text-lg font-semibold text-slate-600">
                                Aucune facture trouvée
                            </p>

                            <p className="text-sm text-slate-400 mt-1">
                                Essayez de modifier votre recherche ou ajoutez une nouvelle facture
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto bg-white rounded-xl border border-slate-100">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-400 text-xs uppercase font-semibold">
                                        <th className="px-6 py-4">Patient</th>
                                        <th className="px-6 py-4">Facture</th>
                                        <th className="px-6 py-4">Contact</th>
                                        <th className="px-6 py-4">Notes</th>
                                        <th className="px-6 py-4">Total</th>
                                        <th className="px-6 py-4">Balance</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Date</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {
                                        filteredFacturations.map((item) => (
                                            <tr
                                                key={item.id}
                                                className="hover:bg-slate-50/80 transition-colors group"
                                            >
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-sky-500/10 text-sky-600 flex items-center justify-center font-bold">
                                                        {item.patient.firstName.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-slate-700">
                                                            {item.patient.firstName} {item.patient.lastName}
                                                        </p>
                                                    </div>
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4 font-medium text-slate-700">
                                                    {item.invoiceNumber}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <div className="flex flex-col text-sm">
                                                    <span className="text-slate-600">
                                                        {item.patient.phone || "-"}
                                                    </span>
                                                    <span className="text-slate-400 text-xs">
                                                        {item.patient.email || "-"}
                                                    </span>
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-slate-600 max-w-xs truncate">
                                                    {item.notes || "-"}
                                                </td>

                                                <td className="px-6 py-4 text-sm font-semibold text-emerald-600">
                                                    {item.totalAmount.toLocaleString()} DH
                                                </td>

                                                <td className="px-6 py-4 text-sm font-semibold text-red-500">
                                                    {item.balance.toLocaleString()} DH
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                    className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                                                        item.status === "PAID"
                                                        ? "bg-emerald-50 text-emerald-600"
                                                        : item.status === "PARTIAL"
                                                        ? "bg-yellow-50 text-yellow-600"
                                                        : item.status === "SENT"
                                                        ? "bg-blue-50 text-blue-600"
                                                        : item.status === "CANCELLED"
                                                        ? "bg-red-50 text-red-600"
                                                        : "bg-slate-100 text-slate-600"
                                                    }`}
                                                    >
                                                    {item.status}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-slate-600">
                                                    {new Date(item.createdAt).toLocaleDateString("fr-FR")}
                                                </td>

                                                <td className="px-6 py-4 text-right text-slate-400">
                                                    <InvoiceActions id={item.id} />
                                                </td>
                                            </tr>
                                            ))
                                        }
                                    </tbody>
                            </table>
                        </div>
                    )
                    
                )
            }
        </main>
    )
}

export default InvoicesData