"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ScheduleItem } from "@/lib/types";
import { useEffect, useState, useMemo } from "react";

export function AdherenceTracker({ schedule }: { schedule: ScheduleItem[] }) {
  const adherence = useMemo(() => {
    if (!schedule || schedule.length === 0) {
      return 100;
    }
    const takenCount = schedule.filter(
      (item) => item.status === "taken"
    ).length;
    const totalCount = schedule.length;
    
    if (totalCount === 0) return 100;
    
    const relevantCount = schedule.filter(item => item.status !== 'pending').length;
    if (relevantCount === 0) return 100;

    return Math.floor((takenCount / relevantCount) * 100);

  }, [schedule]);

  const relevantItems = schedule.filter(item => item.status !== 'pending').length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Adherence Rate</CardTitle>
        <CardDescription>Your medication adherence today.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold tracking-tighter">
              {relevantItems > 0 ? `${adherence}%` : 'N/A'}
            </span>
          </div>
          <Progress value={relevantItems > 0 ? adherence : 0} aria-label={`${adherence}% adherence`} />
          <p className="text-xs text-muted-foreground">
            {relevantItems === 0
              ? "Log your first medication for today."
              : adherence > 95
              ? "Excellent work! Keep it up."
              : "Good job, let's aim for 100%!"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
