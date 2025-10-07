"use client";

import { Pie, PieChart, Cell } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { medicationLogs } from "@/lib/data";
import { useMedicationStore } from "@/lib/store";
import { useMemo } from "react";

const chartConfig = {
  taken: {
    label: "Taken",
    color: "hsl(var(--chart-2))",
  },
  skipped: {
    label: "Skipped",
    color: "hsl(var(--chart-5))",
  },
  pending: {
    label: "Pending",
    color: "hsl(var(--muted))",
  },
} satisfies ChartConfig;

export function DailyAdherenceChart() {
  const { medications } = useMedicationStore();
  const chartData = useMemo(() => {
    const today = new Date().toDateString();
    const dailyMeds = medications.filter(med => med.frequency === 'daily');
    
    let taken = 0;
    let skipped = 0;

    dailyMeds.forEach(med => {
      const log = medicationLogs.find(
        (l) =>
          l.medicationId === med.id &&
          new Date(l.timestamp).toDateString() === today
      );
      if (log?.status === 'taken') {
        taken++;
      } else if (log?.status === 'skipped') {
        skipped++;
      }
    });
    
    const pending = dailyMeds.length - taken - skipped;

    return [
      { status: "taken", count: taken, fill: "var(--color-taken)" },
      { status: "skipped", count: skipped, fill: "var(--color-skipped)" },
      { status: "pending", count: pending, fill: "var(--color-pending)" },
    ].filter(d => d.count > 0);
  }, [medications]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily Adherence</CardTitle>
        <CardDescription>
          Your medication adherence for today.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="status"
              innerRadius={60}
              strokeWidth={5}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
