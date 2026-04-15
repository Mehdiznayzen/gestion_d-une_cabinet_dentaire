"use client";

import { Card, CardContent } from "@/components/ui/card";
import { getAppointments, getAppointmentsByDate } from "@/lib/actions/appointments.actions";
import { getPatients } from "@/lib/actions/patients.actions";
import { StatCardProps } from "@/types";
import { CalendarDays, Clock, DollarSign, LucideProps, Users } from "lucide-react";
import { ForwardRefExoticComponent, RefAttributes, useEffect, useState } from "react";

const stats = [
  {
    label: "Revenus Mensuels",
    value: "32,450 €",
    change: "+8.2%",
    icon: DollarSign,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    label: "En Attente",
    value: "7",
    change: "-2",
    icon: Clock,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];

export function StatsCards() {
  const [patientsCount, setPatientsCount] = useState(0);
  const [appointmentsCount, setAppointmentsCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [patientsRes, appointmentsRes] = await Promise.all([
          getPatients(),
          getAppointmentsByDate(new Date().toString())
        ]);

        if (patientsRes.success && patientsRes.data) {
          setPatientsCount(patientsRes.data.length);
        }

        if (appointmentsRes.success && appointmentsRes.data) {
          setAppointmentsCount(appointmentsRes.data.length);
        }

      } catch (error) {
        console.error("FETCH_ERROR:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);


  const statsData: StatCardProps[] = [
    {
      label: "Total Patients",
      value: patientsCount.toString(),
      icon: Users,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "RDV Aujourd'hui",
      value: appointmentsCount.toString(),
      icon: CalendarDays,
      color: "text-secondary",
      bg: "bg-secondary/10",
    },
    {
      label: "Revenus Mensuels",
      value: "32,450 €",
      icon: DollarSign,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "En Attente",
      value: "7",
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {
        statsData?.map((stat) => (
        <Card
          key={stat.label}
          className="shadow-card border-border/50 hover:shadow-elevated transition-shadow duration-300"
        >
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
              <div className={`${stat.bg} ${stat.color} p-2.5 rounded-xl`}>
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))
      }
    </div>
  );
}
