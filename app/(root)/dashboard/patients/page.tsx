"use client";

import { useEffect, useState } from 'react';
import { 
  Plus, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  X,
} from 'lucide-react';
import { CustomInput } from '@/components/CustomInput';
import { CustomTextarea } from '@/components/CustomTextarea';
import { CustomSelect } from '@/components/CustomSelect';
import { createPatients } from '@/lib/actions/patients.actions';
import { toast } from 'sonner';
import PatientsDataPage from '@/components/PatientsData';
import { getTreatments } from '@/lib/actions/treatments.actions';
import { PatientType, TreamentsProps } from '@/types';
import GradientButton from '@/components/GradientButton';

const PatientsManagementPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [patients, setPatients] = useState<PatientType[]>([]);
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


  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await createPatients(formData);

      if (res.success) {
        setPatients((prev) => [
          ...prev,
          {
            id: Date.now(),
            name: `${formData.firstName} ${formData.lastName}`,
            email: formData.email,
            phone: formData.phone,
            lastVisit: new Date().toISOString().split("T")[0],
            status: "New",
            treatmentType: formData.treatmentType,
            NationalCardNumber: formData.NationalCardNumber
          },
        ]);

        toast.success("Patient created successfully!");
        setIsModalOpen(false);

        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          gender: "",
          address: "",
          status: "",
          NationalCardNumber: "",
          treatmentType: "",
          lastVisit: ""
        });
      } else {
        toast.error("Erreur lors de la création du patient");
        console.log(res.error)
        console.error(res.error);
      }
    } catch (error) {
      console.error("CREATE_PATIENT_ERROR:", error);
    }
  };

  return (
    <div className="flex min-h-screen">
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-[18px] font-bold text-slate-900">Patients</h1>
            <p className="text-slate-500 text-[14px]">Suivez vos dossiers patients et accédez à leurs antécédents de santé.</p>
          </div>
          <GradientButton
            onClick={() => setIsModalOpen(true)}
            icon={Plus}
          >
            Add New Patient
          </GradientButton>
        </header>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <PatientsDataPage />
        </div>
      </main>

      {
        isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
            <div className="relative bg-white w-full max-w-[550px] rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800">New Patient Registration</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                  <X size={24} />
                </button>
              </div>

              <form className="p-6 space-y-4" onSubmit={handleSubmit}>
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
                      label="Numéro de carte nationale"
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
                    onClick={() => setIsModalOpen(false)}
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
            </div>
          </div>
        )
      }
    </div>
  );
}

export default PatientsManagementPage;