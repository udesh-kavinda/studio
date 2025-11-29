'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Trash2, Volume2, Play, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { textToSpeechAction } from '@/lib/actions';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

interface VocabItem {
  id: number;
  word: string;
  sentence: string;
}

interface SessionResult extends VocabItem {
  userAnswer: string;
  isCorrect: boolean;
}

export default function VocabularyBuilderPage() {
  const [vocabList, setVocabList] = useLocalStorage<VocabItem[]>('vocab-list', [
    { id: 1, word: 'ephemeral', sentence: 'The beauty of the cherry blossoms is ephemeral.' },
    { id: 2, word: 'ubiquitous', sentence: 'Smartphones have become ubiquitous in modern society.' },
    { id: 3, word: 'mellifluous', sentence: 'Her mellifluous voice captivated the audience.' },
    { id: 4, word: 'pulchritudinous', sentence: 'The sunset over the ocean was pulchritudinous.' },
    { id: 5, word: 'serendipity', sentence: 'Discovering the quaint cafe was a moment of pure serendipity.' },
  ]);
  const [newWord, setNewWord] = useState('');
  const [newSentence, setNewSentence] = useState('');
  const audioRef = useRef<HTMLAudioElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Session State
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionWords, setSessionWords] = useState<VocabItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [lastResult, setLastResult] = useState<'correct' | 'incorrect' | null>(null);
  const [sessionResults, setSessionResults] = useState<SessionResult[]>([]);
  const [sessionFinished, setSessionFinished] = useState(false);

  const speak = async (text: string) => {
    try {
      const result = await textToSpeechAction(text);
      if ('audio' in result && audioRef.current) {
        audioRef.current.src = result.audio;
        await audioRef.current.play();
      }
    } catch (e) {
      console.error("Audio playback failed:", e);
    }
  };

  useEffect(() => {
    if (sessionActive && sessionWords.length > 0 && currentIndex < sessionWords.length) {
      speak(sessionWords[currentIndex].word);
      inputRef.current?.focus();
    }
  }, [sessionActive, currentIndex, sessionWords]);
  
  const handleAddWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (newWord && newSentence) {
      const newItem: VocabItem = {
        id: Date.now(),
        word: newWord,
        sentence: newSentence,
      };
      setVocabList([newItem, ...vocabList]);
      setNewWord('');
      setNewSentence('');
    }
  };

  const handleRemoveWord = (id: number) => {
    setVocabList(vocabList.filter(item => item.id !== id));
  };
  
  const startSession = () => {
    if (vocabList.length === 0) return;
    setSessionWords([...vocabList].sort(() => 0.5 - Math.random()));
    setCurrentIndex(0);
    setSessionResults([]);
    setSessionActive(true);
    setSessionFinished(false);
    setLastResult(null);
    setUserAnswer('');
  };
  
  const endSession = () => {
    setSessionActive(false);
    setSessionFinished(true);
  }
  
  const handleAnswerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer) return;

    const currentWord = sessionWords[currentIndex];
    const isCorrect = userAnswer.trim().toLowerCase() === currentWord.word.toLowerCase();
    
    setLastResult(isCorrect ? 'correct' : 'incorrect');
    setSessionResults([...sessionResults, { ...currentWord, userAnswer, isCorrect }]);

    setUserAnswer('');

    setTimeout(() => {
        setLastResult(null);
        if (currentIndex + 1 < sessionWords.length) {
            setCurrentIndex(currentIndex + 1);
        } else {
            endSession();
        }
    }, 1200);
  };
  
  const score = useMemo(() => {
    return sessionResults.filter(r => r.isCorrect).length;
  }, [sessionResults]);

  if (sessionActive) {
    const currentWord = sessionWords[currentIndex];
    const progress = (currentIndex / sessionWords.length) * 100;
    return (
        <div className="space-y-6 max-w-md mx-auto">
            <audio ref={audioRef} className="hidden" />
            <Card>
                <CardHeader>
                    <CardTitle className="text-center">Spelling Practice</CardTitle>
                    <CardDescription className="text-center">Listen to the word and type the correct spelling.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-center items-center h-24">
                      {lastResult === 'correct' && <CheckCircle2 className="size-20 text-green-500 animate-in zoom-in" />}
                      {lastResult === 'incorrect' && <XCircle className="size-20 text-destructive animate-in zoom-in" />}
                      {!lastResult && (
                        <Button variant="ghost" size="icon" className="h-24 w-24" onClick={() => speak(currentWord.word)}>
                          <Volume2 className="size-16 text-primary" />
                        </Button>
                      )}
                    </div>
                    <form onSubmit={handleAnswerSubmit}>
                      <Input
                        ref={inputRef}
                        placeholder="Type the word here..."
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        disabled={!!lastResult}
                        className="text-center text-lg h-12"
                      />
                    </form>
                    <div className="space-y-2">
                        <Progress value={progress} />
                        <p className="text-center text-sm text-muted-foreground">{currentIndex + 1} of {sessionWords.length}</p>
                    </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" onClick={() => setSessionActive(false)} className="w-full">End Session</Button>
                </CardFooter>
            </Card>
        </div>
    )
  }

  if (sessionFinished) {
    return (
      <div className="space-y-6 max-w-lg mx-auto">
        <Card className="animate-in fade-in">
          <CardHeader>
            <CardTitle className="text-center">Session Complete!</CardTitle>
            <CardDescription className="text-center">You scored {score} out of {sessionWords.length}.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {sessionResults.map(result => (
              <div key={result.id} className="flex items-center justify-between p-2 rounded-md bg-muted/50">
                <div>
                  <p className="font-semibold">{result.word}</p>
                  {!result.isCorrect && <p className="text-sm text-destructive">{result.userAnswer}</p>}
                </div>
                {result.isCorrect 
                  ? <CheckCircle2 className="size-5 text-green-500"/> 
                  : <XCircle className="size-5 text-destructive" />
                }
              </div>
            ))}
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button onClick={startSession} className="w-full">
              <RotateCcw className="mr-2" />
              Practice Again
            </Button>
            <Button variant="outline" onClick={() => setSessionFinished(false)} className="w-full">Back to Word List</Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <audio ref={audioRef} className="hidden" />
      <div>
        <h1 className="text-3xl font-headline font-bold">Vocabulary Builder</h1>
        <p className="text-muted-foreground">
          Create word lists and practice your spelling with an interactive quiz.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Start Practice</CardTitle>
              <CardDescription>Test your spelling knowledge.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={startSession} disabled={vocabList.length === 0} className="w-full">
                <Play className="mr-2"/>
                Start Spelling Session
              </Button>
              {vocabList.length === 0 && <p className="text-xs text-muted-foreground text-center mt-2">Add some words to start practicing.</p>}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Add a New Word</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddWord} className="space-y-4">
                <Input
                  placeholder="Enter a new word..."
                  value={newWord}
                  onChange={(e) => setNewWord(e.target.value)}
                  required
                />
                <Input
                  placeholder="Use it in a sentence..."
                  value={newSentence}
                  onChange={(e) => setNewSentence(e.target.value)}
                  required
                />
                <Button type="submit" className="w-full">Add to Vocabulary</Button>
              </form>
            </CardContent>
          </Card>
        </div>
        
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-2xl font-headline font-semibold">Your Vocabulary List</h2>
          {vocabList.length === 0 ? (
            <Card className="flex items-center justify-center h-64">
              <p className="text-muted-foreground text-center">Your vocabulary list is empty. <br/>Add a new word to get started!</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {vocabList.map(item => (
                <Card key={item.id} className="flex flex-col">
                  <CardHeader className="flex-1 pb-4">
                    <CardTitle className="font-headline text-primary">{item.word}</CardTitle>
                    <CardDescription className="pt-2 italic">"{item.sentence}"</CardDescription>
                  </CardHeader>
                  <CardContent className="flex justify-end gap-2 pt-0">
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary" onClick={() => speak(item.word)}>
                      <Volume2 className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground hover:text-destructive"
                      onClick={() => handleRemoveWord(item.id)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
