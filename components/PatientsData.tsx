"use client";

import { useState } from "react";
import {
  Search,
  Phone,
  Filter,
  Loader2,
  Mail,
} from "lucide-react";
import { getPatients } from "@/lib/actions/patients.actions";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";
import PatientsActions from "./PatientsActions";
import { Patient } from "@/types";

const fetchPatients = async () => {
  const res = await getPatients();

  if (!res.success) {
    throw new Error("Erreur lors de la récupération des patients");
  }

  return res.data;
};

const PatientsDataPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["patients"],
    queryFn: fetchPatients,
  });

  if (isError) {
    toast.error("Erreur lors du chargement des patients");
  }

  const patients: Patient[] =
    data?.map((p: any) => ({
      id: p.id,
      firstname: p.firstName || "N/A",
      lastname: p.lastName || "",
      email: p.email,
      phone: p.phone,
      gender: p.gender || "N/A",
      address: p.address || "N/A",
      status: p.status || "NOUVEAU",
      createdAt: p.createdAt
        ? new Date(p.createdAt).toISOString().split("T")[0]
        : "Date inconnue",
      treatmentType: p.treatment.name || "N/A",
      lastVisit: p.lastVisit
        ? new Date(p.lastVisit).toISOString().split("T")[0]
        : "Jamais",
      NationalCardNumber: p.NationalCardNumber,
    })) || [];

  const filteredPatients = patients.filter((p) => {
    const fullName = `${p.firstname} ${p.lastname}`.toLowerCase();
    return (
      fullName.includes(searchTerm.toLowerCase()) ||
      p.phone.includes(searchTerm)
    );
  });

  return (
    <div className="flex h-[100%] bg-slate-50/30">
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        {/* SEARCH BAR */}
        <div className="bg-white p-2 rounded-2xl mb-6 flex flex-col md:flex-row gap-4 items-center shadow-sm border border-slate-100">
          <div className="relative flex-1 w-full">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={16}
            />
            <input
              type="text"
              placeholder="Rechercher par nom ou téléphone..."
              className="w-full text-[14px] pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[hsl(199,89%,48%)]/20 transition-all text-slate-600"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button className="flex items-center gap-2 px-4 py-2 border border-slate-100 cursor-pointer rounded-xl text-slate-600 hover:bg-slate-50 transition-all">
            <Filter size={16} />
            Filtres
          </button>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center p-20 text-slate-400">
              <Loader2 className="animate-spin mb-2" size={32} />
              <p>Chargement des patients...</p>
            </div>
          ) : filteredPatients.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-400 text-xs uppercase tracking-wider font-semibold">
                    <th className="px-6 py-4">Patient</th>
                    <th className="px-6 py-4">Contact</th>
                    <th className="px-6 py-4">Créé le</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Numéro de carte nationale</th>
                    <th className="px-6 py-4">Traitement</th>
                    <th className="px-6 py-4">Dernière visite</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-50">
                  {filteredPatients.map((patient) => (
                    <tr
                      key={patient.id}
                      className="hover:bg-slate-50/80 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[hsl(199,89%,48%)]/10 text-[hsl(199,89%,48%)] flex items-center justify-center font-bold">
                            {patient.firstname.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-700">
                              {patient.firstname} {patient.lastname}
                            </p>
                            <p className="text-xs text-slate-400">
                              {patient.gender}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1 text-sm">
                          <div className="flex items-center gap-1 text-slate-600">
                            <Phone size={14} className="text-slate-400" />
                            {patient.phone}
                          </div>
                          <div className="text-slate-400 text-xs flex items-center gap-1">
                            <Mail size={14} className="text-slate-400 mt-[2px]" />
                            {patient.email}
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {patient.createdAt}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                            patient.status === "ACTIF"
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-amber-50 text-amber-600"
                          }`}
                        >
                          {patient.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {
                          !patient.NationalCardNumber ? (
                            <span>--------</span>
                          ) : (
                            <span className="">
                              {patient.NationalCardNumber}
                            </span>
                          )
                        }
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {patient.treatmentType}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {patient.lastVisit}
                      </td>

                      <td className="px-6 py-4 text-right text-slate-400">
                        <PatientsActions id={patient.id.toString()} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-20 text-center text-slate-500">
              Aucun patient trouvé.
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default PatientsDataPage;