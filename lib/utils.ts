import { clsx, type ClassValue } from "clsx"
import { BarChart3, CalendarCheck, CalendarDays, CreditCard, FileText, LayoutDashboard, Receipt, Shield, Stethoscope, UserPlus, Users } from "lucide-react";
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Add Patients",
    description: "Quickly onboard patients with digital forms and auto-filled records.",
  },
  {
    icon: CalendarCheck,
    step: "02",
    title: "Schedule Appointments",
    description: "Book and manage appointments with an intuitive drag-and-drop calendar.",
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Manage & Get Paid",
    description: "Track treatments, generate invoices, and accept payments seamlessly.",
  },
];

export const features = [
  {
    icon: Users,
    title: "Patient Management",
    description: "Comprehensive patient profiles with medical history, treatment plans, and document storage.",
  },
  {
    icon: CalendarDays,
    title: "Appointment Scheduling",
    description: "Smart calendar with drag-and-drop booking, reminders, and conflict detection.",
  },
  {
    icon: Receipt,
    title: "Billing & Invoices",
    description: "Automated invoicing, insurance claims, and payment tracking in one place.",
  },
  {
    icon: Stethoscope,
    title: "Treatment Tracking",
    description: "Track ongoing treatments, procedures, and follow-ups with detailed records.",
  },
  {
    icon: BarChart3,
    title: "Dashboard Analytics",
    description: "Real-time insights on revenue, appointments, patient growth, and clinic performance.",
  },
  {
    icon: Shield,
    title: "HIPAA Compliant",
    description: "Enterprise-grade security with encrypted data storage and access controls.",
  },
];

export const testimonial1 = "/images/testimonial-1.jpg";
export const testimonial2 = "/images/testimonial-2.jpg";
export const testimonial3 = "/images/testimonial-3.jpg";

export const testimonials = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Owner, Bright Smile Dental",
    image: testimonial1,
    text: "DentalCare transformed how we manage our practice. Scheduling is effortless and our revenue has increased by 30% since switching.",
  },
  {
    name: "Dr. James Rivera",
    role: "Lead Dentist, City Dental Group",
    image: testimonial2,
    text: "The dashboard analytics give me instant visibility into clinic performance. It's like having a business consultant on call 24/7.",
  },
  {
    name: "Emily Chen",
    role: "Office Manager, Evergreen Dental",
    image: testimonial3,
    text: "Patient onboarding used to take 15 minutes. Now it takes 2. Our patients love the digital experience and so does our team.",
  },
];

export const plans = [
  {
    name: "Basic",
    price: "$29",
    period: "/month",
    description: "Perfect for solo practitioners",
    features: [
      "Up to 100 patients",
      "Appointment scheduling",
      "Basic reporting",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "$79",
    period: "/month",
    description: "Best for growing clinics",
    features: [
      "Unlimited patients",
      "Advanced scheduling",
      "Billing & invoicing",
      "Treatment tracking",
      "Dashboard analytics",
      "Priority support",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "$149",
    period: "/month",
    description: "For multi-location practices",
    features: [
      "Everything in Pro",
      "Multi-location support",
      "Custom integrations",
      "Dedicated account manager",
      "API access",
      "White-label options",
    ],
    popular: false,
  },
];

export const footerLinks = {
  Product: ["Features", "Pricing", "Integrations", "Changelog"],
  Company: ["About", "Blog", "Careers", "Contact"],
  Resources: ["Documentation", "Help Center", "API Reference", "Status"],
  Legal: ["Privacy", "Terms", "Security", "HIPAA"],
};

export const mainItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Patients", url: "/dashboard/patients", icon: Users },
  { title: "Rendez-vous", url: "/dashboard/appointments", icon: CalendarDays },
  { title: "Traitements", url: "/dashboard/treatments", icon: Stethoscope },
  { title: "Facturation", url: "/dashboard/facturations", icon: FileText },
];