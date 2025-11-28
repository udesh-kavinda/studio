'use server';

/**
 * @fileOverview Analyzes dictation practice sessions, tracks spelling errors, identifies patterns, and provides personalized feedback.
 *
 * - analyzeDictation - A function that handles the dictation analysis process.
 * - AnalyzeDictationInput - The input type for the analyzeDictation function.
 * - AnalyzeDictationOutput - The return type for the analyzeDictation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeDictationInputSchema = z.object({
  text: z
    .string()
    .describe('The original text that was dictated.'),
  userTranscription: z.string().describe('The user transcription of the dictated text.'),
  customDictionary: z.array(z.string()).optional().describe('An array of user-defined words.'),
});
export type AnalyzeDictationInput = z.infer<typeof AnalyzeDictationInputSchema>;

const AnalyzeDictationOutputSchema = z.object({
  errorCount: z.number().describe('The total number of spelling errors.'),
  errorList: z.array(
    z.object({
      word: z.string().describe('The misspelled word.'),
      correctWord: z.string().describe('The correct spelling of the word.'),
      index: z.number().describe('The word index of misspelled word in the user transcription.'),
    })
  ),
  patternAnalysis: z
    .string()
    .describe('Analysis of common error patterns (e.g., common vowel confusions, etc.).'),
  feedback: z
    .string()
    .describe('Personalized feedback and suggestions for improvement.'),
});
export type AnalyzeDictationOutput = z.infer<typeof AnalyzeDictationOutputSchema>;

export async function analyzeDictation(input: AnalyzeDictationInput): Promise<AnalyzeDictationOutput> {
  return analyzeDictationFlow(input);
}

const analyzeDictationPrompt = ai.definePrompt({
  name: 'analyzeDictationPrompt',
  input: {schema: AnalyzeDictationInputSchema},
  output: {schema: AnalyzeDictationOutputSchema},
  prompt: `You are a language learning assistant specializing in dictation analysis. You will receive the original text, the user's transcription, and an optional custom dictionary.

  Analyze the user's transcription for spelling errors, identify patterns in their mistakes, and provide personalized feedback. If any words are present in the customDictionary, do not penalize or "correct" those words.

Original Text: {{{text}}}
User Transcription: {{{userTranscription}}}
Custom Dictionary: {{#if customDictionary}}{{{customDictionary}}}{{else}}No custom words{{/if}}

Provide the total number of spelling errors, the list of misspelled words with their correct spellings and word index in the user transcription, analysis of error patterns, and personalized feedback.

Output in JSON format.
`,
});

const analyzeDictationFlow = ai.defineFlow(
  {
    name: 'analyzeDictationFlow',
    inputSchema: AnalyzeDictationInputSchema,
    outputSchema: AnalyzeDictationOutputSchema,
  },
  async input => {
    const {output} = await analyzeDictationPrompt(input);
    return output!;
  }
);
