'use server';

import {
  generateSpeechTopic,
  SpeechTopicInput,
  SpeechTopicOutput,
} from '@/ai/flows/impromptu-speech-topic-generation';
import {
  analyzeDictation,
  AnalyzeDictationInput,
  AnalyzeDictationOutput,
} from '@/ai/flows/dictation-practice-ai-analysis';
import {
  adjustDifficulty,
  AdjustDifficultyInput,
  AdjustDifficultyOutput,
} from '@/ai/flows/adaptive-learning-path';
import { textToSpeech, TextToSpeechOutput } from '@/ai/flows/text-to-speech';
import { z } from 'zod';

export async function textToSpeechAction(
  input: string
): Promise<TextToSpeechOutput | { error: string }> {
  try {
    const validatedInput = z.string().min(1).safeParse(input);
    if (!validatedInput.success) {
      return { error: 'Invalid input.' };
    }
    return await textToSpeech(validatedInput.data);
  } catch (e) {
    console.error(e);
    return { error: 'Failed to convert text to speech. Please try again.' };
  }
}

export async function generateSpeechTopicAction(
  input: SpeechTopicInput
): Promise<(SpeechTopicOutput & TextToSpeechOutput) | { error: string }> {
  try {
    const validatedInput = z.object({
      difficulty: z.enum(['easy', 'medium', 'hard']),
    }).safeParse(input);

    if (!validatedInput.success) {
      return { error: 'Invalid input.' };
    }
    
    const topicResult = await generateSpeechTopic(validatedInput.data);

    const topicTextForSpeech = `${topicResult.topic},,,,, Toastmaster udesh,,,,, ${topicResult.topic},,, Toastmaster udesh.`;

    const audioResult = await textToSpeech(topicTextForSpeech);

    return {
      ...topicResult,
      ...audioResult
    };

  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate speech topic. Please try again.' };
  }
}

export async function analyzeDictationAction(
  input: AnalyzeDictationInput
): Promise<AnalyzeDictationOutput | { error: string }> {
  try {
    const validatedInput = z.object({
      text: z.string(),
      userTranscription: z.string(),
      customDictionary: z.array(z.string()).optional(),
    }).safeParse(input);

    if (!validatedInput.success) {
      return { error: 'Invalid input.' };
    }

    return await analyzeDictation(validatedInput.data);
  } catch (e) {
    console.error(e);
    return { error: 'Failed to analyze dictation. Please try again.' };
  }
}

export async function getDifficultyAdjustmentAction(
  input: AdjustDifficultyInput
): Promise<AdjustDifficultyOutput | { error: string }> {
  try {
    const validatedInput = z.object({
        userPerformance: z.number(),
        currentDifficulty: z.string(),
        exerciseType: z.string(),
    }).safeParse(input);

    if (!validatedInput.success) {
        return { error: 'Invalid input.' };
    }
    
    return await adjustDifficulty(validatedInput.data);
  } catch (e) {
    console.error(e);
    return { error: 'Failed to get difficulty adjustment. Please try again.' };
  }
}
