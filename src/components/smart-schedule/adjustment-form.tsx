"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { adjustSchedule, type AdjustScheduleOutput } from "@/ai/flows/smart-schedule-adjustment";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";

export function AdjustmentForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AdjustScheduleOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setResult(null);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const medicationSchedule = formData.get("medicationSchedule") as string;
    const dailyHabits = formData.get("dailyHabits") as string;

    try {
      const response = await adjustSchedule({
        medicationSchedule,
        dailyHabits,
      });
      setResult(response);
    } catch (e) {
      console.error(e);
      setError("Failed to adjust schedule. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const exampleSchedule = `- Lisinopril 10mg: 8:00 AM
- Metformin 500mg: 8:00 AM
- Simvastatin 20mg: 10:00 PM`;

  const exampleHabits = `I wake up at 7:00 AM, have breakfast around 7:30 AM.
I work from 9:00 AM to 5:00 PM with a lunch break at 12:30 PM.
Dinner is usually around 6:30 PM. I go to bed at 11:00 PM.`;

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Your Information</CardTitle>
            <CardDescription>
              Provide your current schedule and habits so our AI can find the
              best times for you.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="medicationSchedule">Current Medication Schedule</Label>
              <Textarea
                id="medicationSchedule"
                name="medicationSchedule"
                placeholder="e.g., Aspirin 81mg at 8:00 AM"
                rows={5}
                required
                defaultValue={exampleSchedule}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="dailyHabits">Daily Habits</Label>
              <Textarea
                id="dailyHabits"
                name="dailyHabits"
                placeholder="e.g., Wake up at 7 AM, breakfast at 8 AM..."
                rows={5}
                required
                defaultValue={exampleHabits}
              />
            </div>
          </CardContent>
        </Card>
        <Button type="submit" disabled={loading}>
          <Sparkles className="mr-2 h-4 w-4" />
          {loading ? "Optimizing..." : "Optimize My Schedule"}
        </Button>
      </form>

      {loading && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </CardContent>
          </Card>
        </div>
      )}

      {error && (
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive">An Error Occurred</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
        </Card>
      )}

      {result && (
        <div className="space-y-6 animate-in fade-in-50">
          <Card>
            <CardHeader>
              <CardTitle>Optimized Schedule</CardTitle>
              <CardDescription>
                Here is your new AI-powered medication schedule.
              </CardDescription>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none text-foreground dark:prose-invert whitespace-pre-wrap font-sans">
              {result.adjustedSchedule}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Reasoning</CardTitle>
              <CardDescription>
                This explains the changes made to your schedule.
              </CardDescription>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none text-foreground dark:prose-invert whitespace-pre-wrap font-sans">
              {result.reasoning}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
