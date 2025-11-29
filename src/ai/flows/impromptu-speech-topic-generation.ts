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
  keyPoints: z
    .array(z.string())
    .optional()
    .describe(
      'Optional key points to guide the speech, fewer key points for lower difficulty.'
    ),
  speech: z
    .string()
    .optional()
    .describe('A 1-2 minute sample speech for the generated topic.'),
});
export type SpeechTopicOutput = z.infer<typeof SpeechTopicOutputSchema>;

export async function generateSpeechTopic(
  input: SpeechTopicInput
): Promise<SpeechTopicOutput> {
  return generateSpeechTopicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'impromptuSpeechTopicPrompt',
  input: {schema: SpeechTopicInputSchema},
  output: {schema: SpeechTopicOutputSchema},
  prompt: `You are an expert in generating topics and content for impromptu speeches.

  Generate a topic for an impromptu speech with the specified difficulty level: {{{difficulty}}}.
  Also, generate a sample speech for the topic that is approximately 1-2 minutes long.

  Difficulty levels:
  - Easy: A broad topic. Also provide 1-2 key points to help guide the speaker.
  - Medium: A more specific topic. Also provide 2-3 key points to help guide the speaker.
  - Hard: A challenging or abstract topic. Do not provide any key points.

  Topic:`,
});

const generateSpeechTopicFlow = ai.defineFlow(
  {
    name: 'generateSpeechTopicFlow',
    inputSchema: SpeechTopicInputSchema,
    outputSchema: SpeechTopicOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
