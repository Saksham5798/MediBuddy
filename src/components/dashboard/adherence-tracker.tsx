"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useEffect, useState } from "react";

export function AdherenceTracker() {
  const [adherence, setAdherence] = useState(0);

  useEffect(() => {
    // In a real app, you would calculate this based on logs and schedules.
    // Here we simulate it with a random value for visual representation.
    setAdherence(Math.floor(Math.random() * 21) + 80); // Random between 80-100
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Adherence Rate</CardTitle>
        <CardDescription>Your medication adherence this week.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold tracking-tighter">
              {adherence}%
            </span>
          </div>
          <Progress value={adherence} aria-label={`${adherence}% adherence`} />
          <p className="text-xs text-muted-foreground">
            {adherence > 95
              ? "Excellent work! Keep it up."
              : "Good job, let's aim for 100%!"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
