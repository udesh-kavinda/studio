'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { generateSpeechTopicAction } from '@/lib/actions';
import type { SpeechTopicOutput } from '@/ai/flows/impromptu-speech-topic-generation';
import { Loader2, Wand2 } from 'lucide-react';

type Difficulty = 'easy' | 'medium' | 'hard';

export default function SpeechTopicGeneratorPage() {
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [topic, setTopic] = useState<SpeechTopicOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setTopic(null);

    const result = await generateSpeechTopicAction({ difficulty });

    if ('error' in result) {
      setError(result.error);
    } else {
      setTopic(result);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div>
        <h1 className="text-3xl font-headline font-bold">Impromptu Speech Topic Generator</h1>
        <p className="text-muted-foreground">
          Generate a topic for a 2-3 minute speech.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate a Topic</CardTitle>
          <CardDescription>
            Select a difficulty level and get a speech topic instantly.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="difficulty-select" className="text-sm font-medium">Difficulty</label>
              <Select
                value={difficulty}
                onValueChange={(value: Difficulty) => setDifficulty(value)}
              >
                <SelectTrigger id="difficulty-select" className="w-full">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Generate Topic
            </Button>
          </form>
        </CardContent>
      </Card>

      {error && <p className="text-destructive text-center">{error}</p>}

      {topic && (
        <Card className="animate-in fade-in">
          <CardHeader>
            <CardTitle className="font-headline text-primary">{topic.topic}</CardTitle>
            <CardDescription>Your generated topic</CardDescription>
          </CardHeader>
          {topic.keyPoints && topic.keyPoints.length > 0 && (
            <CardContent>
              <h3 className="font-semibold mb-2">Key Points to Consider:</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                {topic.keyPoints.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </CardContent>
          )}
        </Card>
      )}
    </div>
  );
}
