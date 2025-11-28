'use server';

/**
 * @fileOverview An adaptive learning path AI agent.
 *
 * - adjustDifficulty - A function that adjusts the difficulty of exercises based on user performance.
 * - AdjustDifficultyInput - The input type for the adjustDifficulty function.
 * - AdjustDifficultyOutput - The return type for the adjustDifficulty function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustDifficultyInputSchema = z.object({
  userPerformance: z
    .number()
    .describe(
      'A numerical representation of the user performance, e.g. average score in dictation practice, or progress percentage in vocabulary building'
    ),
  currentDifficulty: z
    .string()
    .describe(
      'The current difficulty level of the exercises (e.g., easy, medium, hard).'
    ),
  exerciseType: z
    .string()
    .describe('The type of exercise (e.g., dictation, vocabulary).'),
});
export type AdjustDifficultyInput = z.infer<typeof AdjustDifficultyInputSchema>;

const AdjustDifficultyOutputSchema = z.object({
  newDifficulty: z
    .string()
    .describe(
      'The recommended new difficulty level of the exercises (e.g., easy, medium, hard).'
    ),
  reasoning: z
    .string()
    .describe(
      'Explanation of the recommendation, based on the user performance and exercise type.'
    ),
});
export type AdjustDifficultyOutput = z.infer<typeof AdjustDifficultyOutputSchema>;

export async function adjustDifficulty(
  input: AdjustDifficultyInput
): Promise<AdjustDifficultyOutput> {
  return adjustDifficultyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustDifficultyPrompt',
  input: {schema: AdjustDifficultyInputSchema},
  output: {schema: AdjustDifficultyOutputSchema},
  prompt: `You are an AI assistant designed to adjust the difficulty of learning exercises based on user performance.

You will receive information about the user's performance, the current difficulty level, and the exercise type.
Based on this information, you will determine the appropriate new difficulty level and provide a clear explanation for your decision.

Here are the guidelines for adjusting difficulty:
- If the user performance is consistently high (e.g., above 85%), increase the difficulty level.
- If the user performance is consistently low (e.g., below 60%), decrease the difficulty level.
- If the user performance is moderate (e.g., between 60% and 85%), maintain the current difficulty level.
- Take into account the exercise type. Some exercise types might require more gradual adjustments than others.

User Performance: {{{userPerformance}}}%
Current Difficulty: {{{currentDifficulty}}}
Exercise Type: {{{exerciseType}}}

New Difficulty:`,
});

const adjustDifficultyFlow = ai.defineFlow(
  {
    name: 'adjustDifficultyFlow',
    inputSchema: AdjustDifficultyInputSchema,
    outputSchema: AdjustDifficultyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
