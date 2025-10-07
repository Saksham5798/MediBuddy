'use server';

/**
 * @fileOverview A smart schedule adjustment AI agent.
 *
 * - adjustSchedule - A function that handles the schedule adjustment process.
 * - AdjustScheduleInput - The input type for the adjustSchedule function.
 * - AdjustScheduleOutput - The return type for the adjustSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustScheduleInputSchema = z.object({
  medicationSchedule: z
    .string()
    .describe('The current medication schedule, including medication names, dosages, and times.'),
  dailyHabits: z
    .string()
    .describe('Description of the user\'s daily habits, routines, and typical wake/sleep times.'),
});
export type AdjustScheduleInput = z.infer<typeof AdjustScheduleInputSchema>;

const AdjustScheduleOutputSchema = z.object({
  adjustedSchedule: z
    .string()
    .describe(
      'The adjusted medication schedule, taking into account the user\'s daily habits and suggesting optimal times for medication intake.'
    ),
  reasoning: z
    .string()
    .describe('The reasoning behind the schedule adjustments, explaining why the new times are recommended.'),
});
export type AdjustScheduleOutput = z.infer<typeof AdjustScheduleOutputSchema>;

export async function adjustSchedule(
  input: AdjustScheduleInput
): Promise<AdjustScheduleOutput> {
  return adjustScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustSchedulePrompt',
  input: {schema: AdjustScheduleInputSchema},
  output: {schema: AdjustScheduleOutputSchema},
  prompt: `You are an AI assistant designed to optimize medication schedules based on user habits.

  Analyze the provided medication schedule and the user\'s daily habits to suggest adjustments that promote better adherence and convenience.
  Consider factors such as meal times, sleep schedule, and other daily activities.

  Medication Schedule: {{{medicationSchedule}}}
  Daily Habits: {{{dailyHabits}}}

  Provide an adjusted schedule with clear reasoning for each change.
  The adjusted schedule should be easy to understand and implement.

  Format your response as follows:

  Adjusted Schedule: [Adjusted Medication Schedule]
  Reasoning: [Explanation of why the schedule was adjusted]`,
});

const adjustScheduleFlow = ai.defineFlow(
  {
    name: 'adjustScheduleFlow',
    inputSchema: AdjustScheduleInputSchema,
    outputSchema: AdjustScheduleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
