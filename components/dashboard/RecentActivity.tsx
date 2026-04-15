"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserPlus, CreditCard, CalendarCheck, FileText } from "lucide-react";

const activities = [
  {
    icon: UserPlus,
    text: "Nouveau patient ajouté",
    detail: "Sophie Laurent",
    time: "Il y a 5 min",
    color: "text-primary bg-primary/10",
  },
  {
    icon: CreditCard,
    text: "Paiement reçu",
    detail: "245 € — Marc Dupont",
    time: "Il y a 23 min",
    color: "text-secondary bg-secondary/10",
  },
  {
    icon: CalendarCheck,
    text: "RDV confirmé",
    detail: "Julie Bernard — 11:00",
    time: "Il y a 1h",
    color: "text-emerald-600 bg-emerald-50",
  },
  {
    icon: FileText,
    text: "Facture générée",
    detail: "Facture #1284",
    time: "Il y a 2h",
    color: "text-amber-600 bg-amber-50",
  },
  {
    icon: UserPlus,
    text: "Nouveau patient ajouté",
    detail: "Pierre Martin",
    time: "Il y a 3h",
    color: "text-primary bg-primary/10",
  },
];

export function RecentActivity() {
  return (
    <Card className="shadow-card border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">Activité récente</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {activities.map((act, i) => (
            <div key={i} className="flex items-start gap-3 px-6 py-3.5">
              <div className={`p-2 rounded-lg ${act.color} mt-0.5`}>
                <act.icon className="h-3.5 w-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{act.text}</p>
                <p className="text-xs text-muted-foreground">{act.detail}</p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{act.time}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
