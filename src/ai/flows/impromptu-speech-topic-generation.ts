'use server';
/**
 * @fileOverview Generates topics for impromptu speeches with adjustable difficulty levels.
 *
 * - generateSpeechTopic - A function that generates a speech topic based on the specified difficulty level.
 * - SpeechTopicInput - The input type for the generateSpeechTopic function, defining the difficulty level.
 * - SpeechTopicOutput - The return type for the generateSpeechTopic function, containing the generated topic.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SpeechTopicInputSchema = z.object({
  difficulty: z
    .enum(['easy', 'medium', 'hard'])
    .describe('The difficulty level of the speech topic.'),
});
export type SpeechTopicInput = z.infer<typeof SpeechTopicInputSchema>;

const SpeechTopicOutputSchema = z.object({
  topic: z.string().describe('The generated topic for the impromptu speech.'),
  keyPoints: z.array(z.string()).optional().describe('Optional key points to guide the speech, fewer key points for lower difficulty.'),
});
export type SpeechTopicOutput = z.infer<typeof SpeechTopicOutputSchema>;

export async function generateSpeechTopic(input: SpeechTopicInput): Promise<SpeechTopicOutput> {
  return generateSpeechTopicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'impromptuSpeechTopicPrompt',
  input: {schema: SpeechTopicInputSchema},
  output: {schema: SpeechTopicOutputSchema},
  prompt: `You are an expert in generating topics for impromptu speeches.

  Generate a topic for an impromptu speech with the specified difficulty level: {{difficulty}}.

  Difficulty levels:
  - Easy: A broad topic with a few key points.
  - Medium: A more specific topic with some suggested key points.
  - Hard: A challenging topic with no key points for guidance.

  {{#if easy}}
  Also provide 1-2 key points to help guide the speaker.
  {{/if}}

  {{#if medium}}
  Also provide 2-3 key points to help guide the speaker.
  {{/if}}

  Topic:`,
});

const generateSpeechTopicFlow = ai.defineFlow(
  {
    name: 'generateSpeechTopicFlow',
    inputSchema: SpeechTopicInputSchema,
    outputSchema: SpeechTopicOutputSchema,
  },
  async input => {
    const promptInput = {
      ...input,
      easy: input.difficulty === 'easy',
      medium: input.difficulty === 'medium',
      hard: input.difficulty === 'hard',
    };
    const {output} = await prompt(promptInput);
    return output!;
  }
);
