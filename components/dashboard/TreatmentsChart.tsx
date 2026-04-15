"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Pie, PieChart, Cell } from "recharts";

const data = [
  { name: "Détartrage", value: 35, color: "hsl(199 89% 48%)" },
  { name: "Extraction", value: 20, color: "hsl(152 60% 52%)" },
  { name: "Implant", value: 15, color: "hsl(45 93% 58%)" },
  { name: "Orthodontie", value: 18, color: "hsl(280 60% 55%)" },
  { name: "Blanchiment", value: 12, color: "hsl(0 84% 60%)" },
];

const chartConfig = {
  value: { label: "Traitements" },
} satisfies ChartConfig;

export function TreatmentsChart() {
  return (
    <Card className="shadow-card border-border/50">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Répartition des traitements</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[220px] w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent />} />
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
              nameKey="name"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} stroke="none" />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="flex flex-wrap gap-3 mt-2 justify-center">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-1.5 text-xs">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-muted-foreground">{item.name}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
