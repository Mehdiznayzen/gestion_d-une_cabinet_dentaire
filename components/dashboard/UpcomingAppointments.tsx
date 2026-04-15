"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useEffect, useState } from "react";
import { getAppointmentsDateDesc } from "@/lib/actions/appointments.actions";
import { Skeleton } from "@/components/ui/skeleton";
import {  AppointmentUI } from "@/types";

const statusVariant = (s: string) => s === "Confirmé" ? "default" : "secondary";

const UpcomingAppointments = () => {
  const [appointments, setAppointments] = useState<AppointmentUI[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const appointmentsDateDesc = async () => {
      try {
        setLoading(true);

        const res = await getAppointmentsDateDesc();

        if (res.success && res.data) {
          const formatted: AppointmentUI[] = res.data.map((apt: any) => {
            const name = `${apt.patient.firstName} ${apt.patient.lastName}`;

            const initials = `${apt.patient.firstName[0]}${apt.patient.lastName[0]}`;

            return {
              name,
              time: apt.time,
              date: new Date(apt.date).toLocaleDateString("fr-FR"),
              treatment: apt.treatment.name,
              status: apt.status,
              initials,
            };
          });

          setAppointments(formatted);
        } else {
          console.log(res.error);
        }
      } catch (error) {
        console.error("Error fetching appointments:", error);
      } finally {
        setLoading(false);
      }
    };

    appointmentsDateDesc();
  }, []);

  return (
    <Card className="shadow-card border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">
          Prochains rendez-vous
        </CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        {
          loading && (
            <div className="p-6 space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-12 w-full rounded-lg" />
              ))}
            </div>
          )
        }

        {
          !loading && appointments.length === 0 && (
            <div className="p-6">
              <p className="text-sm text-muted-foreground">
                Aucun rendez-vous à venir.
              </p>
            </div>
          )
        }

        {/* ✅ LIST */}
        {
          !loading && appointments.length > 0 && (
            <div className="divide-y divide-border">
              {
                appointments.map((apt) => (
                  <div
                    key={apt.name + apt.time}
                    className="flex items-center justify-between px-6 py-3.5 hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                          {apt.initials}
                        </AvatarFallback>
                      </Avatar>

                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {apt.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {apt.treatment}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm text-muted-foreground font-medium">
                        {apt.date} • {apt.time}
                      </span>

                      <Badge
                        variant={statusVariant(apt.status)}
                        className="text-xs font-medium"
                      >
                        {apt.status}
                      </Badge>
                    </div>
                  </div>
                ))
              }
            </div>
          )
        }
      </CardContent>
    </Card>
  );
}

export default UpcomingAppointments;