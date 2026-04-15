export interface Appointment {
  id: string;
  patientId: string;
  patient: string;
  time: string;
  treatment: string;
  treatmentId: string;
  status: "confirmed" | "pending" | "cancelled";
  notes?: string;
}

export interface TreamentsProps {
  id: string;
  name: string; 
}

export interface Payment {
  id: string;
  invoice: string;
  patient: string;
  date: string;
  amount: number;
  method: "card" | "cash" | "transfer" | "check";
  status: "completed" | "refunded";
}

export interface Treatment {
  id: string;
  patient: string;
  type: string;
  tooth: string;
  status: "in_progress" | "completed" | "planned";
  date: string;
  cost: number;
  notes?: string;
}

export interface CustomSelectProps {
  label: string;
  placeholder?: string;
  options: { label: string; value: string }[];
  value?: string;
  onValueChange?: (value: string) => void;
}

export interface NavLinkCompatProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">,
    Omit<LinkProps, "href"> {
  href: LinkProps["href"];
  className?: string;
  activeClassName?: string;
  pendingClassName?: string;
  children: React.ReactNode;
}

export interface Patient {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  gender: string;
  address: string;
  status: string;
  NationalCardNumber: string;
  createdAt: string;
  treatmentType?: string;
  lastVisit?: string;
}

export interface Patient2 {
  id: string;
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string | null;
  userId: string | null;
  createdAt: Date;
};

type PatientType = {
  id: number;
  name: string;
  email: string;
  phone: string;
  lastVisit: string;
  status: string;
  treatmentType: string;
  NationalCardNumber: string;
};

export interface TraitementProps {
    id: string;
    name: string;
    description: string | null;
    defaultCost: number | null;
    userId: string | null;
    createdAt: Date;
}

export interface StatCardProps {
  label: string;
  value: string;
  icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
  color: string;
  bg: string;
}

export interface Appointment {
  name: string;
  time: string;
  date: string; 
  treatment: string;
  status: string;
  initials: string;
}

export interface CreateAppointmentInput {
  patientId: string;
  date: Date;
  time: string;
  treatment: any;
  status?: AppointmentStatus;
  notes?: string;
}

export interface CreatePatientInput {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  gender: string;
  address?: string;
  status: string;
  NationalCardNumber?: string;
  treatmentType?: string;
  lastVisit?: string;
}

interface CreateTreatmentData {
  name : string,
  description: string,
  defaultCost: number
}
interface UpdateTreatmentData {
  id: string;
  name?: string;
  description?: string;
  defaultCost?: number;
}

export interface AppointmentUI {
  name: string;
  time: string;
  date: string;
  treatment: string;
  status: string;
  initials: string;
}

export interface CreateInvoice {
  patientId: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  status: string;
  totalAmount: string;
  paidAmount: string;
  notes: string;
}


export interface FetchInvoice {
  id: string;
  userId: string | null;
  invoiceNumber: string;
  issueDate: Date;
  dueDate: Date | null;
  status: InvoiceStatus;

  totalAmount: number;
  paidAmount: number;
  balance: number;

  notes: string | null;
  createdAt: Date;

  patient: {
    id: string;
    firstName: string;
    lastName: string;
    email: string | null;
    phone: string | null;
    status: PatientStatus;
  };
}