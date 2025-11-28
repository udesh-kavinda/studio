'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { analyzeDictationAction, getDifficultyAdjustmentAction } from '@/lib/actions';
import type { AnalyzeDictationOutput } from '@/ai/flows/dictation-practice-ai-analysis';
import type { AdjustDifficultyOutput } from '@/ai/flows/adaptive-learning-path';
import { Loader2, X, Sparkles, Lightbulb } from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';

const dictationText = "The quick brown fox jumps over the lazy dog. This sentence contains all of the letters of the alphabet. Technology has revolutionized the way we communicate, work, and entertain ourselves. It's essential to adapt to these changes to stay competitive in the modern world. Perseverance and dedication are keys to success in any field.";

export default function DictationPracticePage() {
  const [userTranscription, setUserTranscription] = useState('');
  const [customDictionary, setCustomDictionary] = useLocalStorage<string[]>('dictation-dictionary', []);
  const [newWord, setNewWord] = useState('');
  const [analysis, setAnalysis] = useState<AnalyzeDictationOutput | null>(null);
  const [difficultyAdjustment, setDifficultyAdjustment] = useState<AdjustDifficultyOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddWord = () => {
    if (newWord && !customDictionary.includes(newWord.toLowerCase())) {
      setCustomDictionary([...customDictionary, newWord.toLowerCase()]);
      setNewWord('');
    }
  };

  const handleRemoveWord = (wordToRemove: string) => {
    setCustomDictionary(customDictionary.filter(word => word !== wordToRemove));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setAnalysis(null);
    setDifficultyAdjustment(null);

    const result = await analyzeDictationAction({
      text: dictationText,
      userTranscription,
      customDictionary,
    });

    if ('error' in result) {
      setError(result.error);
    } else {
      setAnalysis(result);
    }
    setLoading(false);
  };
  
  useEffect(() => {
    if (analysis) {
      const totalWords = dictationText.split(/\s+/).length;
      const accuracy = totalWords > 0 ? ((totalWords - analysis.errorCount) / totalWords) * 100 : 100;
      
      const fetchAdjustment = async () => {
        const adjustmentResult = await getDifficultyAdjustmentAction({
          userPerformance: accuracy,
          currentDifficulty: 'medium',
          exerciseType: 'dictation'
        });

        if (!('error' in adjustmentResult)) {
          setDifficultyAdjustment(adjustmentResult);
        }
      };

      fetchAdjustment();
    }
  }, [analysis]);

  const renderTranscriptionWithErrors = () => {
    if (!analysis) return <p>{userTranscription}</p>;

    const words = userTranscription.split(/(\s+)/);
    let wordIndex = 0;
    
    return (
      <p className="leading-relaxed whitespace-pre-wrap">
        {words.map((word, i) => {
          if (/\s+/.test(word)) {
            return <span key={i}>{word}</span>;
          }
          const error = analysis.errorList.find(e => e.index === wordIndex);
          wordIndex++;
          if (error) {
            return (
              <TooltipProvider key={i}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="bg-destructive/20 text-destructive-foreground rounded px-1 cursor-pointer">
                      {error.word}
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Correct: <span className="font-semibold text-primary">{error.correctWord}</span></p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            );
          }
          return <span key={i}>{word}</span>;
        })}
      </p>
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Dictation Practice</h1>
        <p className="text-muted-foreground">Listen to the text and write what you hear. Then, get AI-powered feedback.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Dictation Text</CardTitle>
              <CardDescription>Read or listen to this text, then type it below.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground italic leading-relaxed">{dictationText}</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Your Transcription</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Start typing here..."
                value={userTranscription}
                onChange={(e) => setUserTranscription(e.target.value)}
                rows={8}
              />
              <Button onClick={handleSubmit} disabled={loading || !userTranscription} className="mt-4 w-full">
                {loading ? <Loader2 className="animate-spin" /> : 'Analyze My Dictation'}
              </Button>
              {error && <p className="text-destructive text-sm mt-2">{error}</p>}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Custom Dictionary</CardTitle>
              <CardDescription>Add words that shouldn't be marked as errors.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Input value={newWord} onChange={(e) => setNewWord(e.target.value)} placeholder="e.g., Helper-E" />
                <Button onClick={handleAddWord}>Add</Button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {customDictionary.map(word => (
                  <Badge key={word} variant="secondary" className="pl-3">
                    {word}
                    <button onClick={() => handleRemoveWord(word)} className="ml-2 rounded-full hover:bg-destructive/20 p-0.5">
                      <X className="size-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {analysis && (
        <Card className="animate-in fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Sparkles className="text-primary" />AI Analysis</CardTitle>
            <CardDescription>Here's the feedback on your transcription.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Transcription with Corrections</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {renderTranscriptionWithErrors()}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>Total Errors: <span className="font-bold text-destructive">{analysis.errorCount}</span></p>
                    </CardContent>
                </Card>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Error Patterns</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">{analysis.patternAnalysis}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Personalized Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">{analysis.feedback}</p>
                </CardContent>
            </Card>
            {difficultyAdjustment && (
              <Card className="bg-primary/10 border-primary/50">
                  <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2"><Lightbulb className="text-primary"/> Adaptive Learning Suggestion</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <p className="text-sm font-semibold">Recommended Next Difficulty: <Badge>{difficultyAdjustment.newDifficulty}</Badge></p>
                      <p className="text-sm text-muted-foreground mt-2">{difficultyAdjustment.reasoning}</p>
                  </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
