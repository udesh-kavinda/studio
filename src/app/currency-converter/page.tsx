'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { convertCurrencyToText } from '@/lib/currency-converter';
import { CheckCircle2, XCircle, Lightbulb, RefreshCw } from 'lucide-react';

export default function CurrencyConverterPracticePage() {
  const [randomNumber, setRandomNumber] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);

  const generateRandomNumber = () => {
    // Generates a random number up to 1,000,000 with two decimal places
    const num = Math.random() * 1000000;
    setRandomNumber(parseFloat(num.toFixed(2)));
    setUserAnswer('');
    setIsCorrect(null);
    setShowHint(false);
  };

  // Generate the first random number on component mount
  useEffect(() => {
    generateRandomNumber();
  }, []);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const correctAnswer = convertCurrencyToText(String(randomNumber));
    // Case-insensitive and ignoring extra spaces/punctuation for a more lenient check
    const simplifiedUserAnswer = userAnswer.toLowerCase().replace(/[.,!]/g, '').replace(/\s+/g, ' ').trim();
    const simplifiedCorrectAnswer = correctAnswer.toLowerCase().replace(/[.,!]/g, '').replace(/\s+/g, ' ').trim();
    setIsCorrect(simplifiedUserAnswer === simplifiedCorrectAnswer);
  };

  const correctAnswerText = convertCurrencyToText(String(randomNumber));

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div>
        <h1 className="text-3xl font-headline font-bold">Currency Writing Practice</h1>
        <p className="text-muted-foreground">
          Write the given currency amount in words to practice.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Challenge</CardTitle>
          <CardDescription>Convert the number below into its text representation.</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-4xl font-bold font-headline text-primary tracking-wider">
            {randomNumber.toLocaleString('en-US', { style: 'currency', currency: 'LKR' })}
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Your Answer</CardTitle>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleCheck} className="space-y-4">
                <Textarea
                    placeholder="Type the currency in words here..."
                    value={userAnswer}
                    onChange={(e) => {
                        setUserAnswer(e.target.value);
                        setIsCorrect(null); // Reset correctness on new input
                    }}
                    rows={4}
                />
                <div className="flex flex-col sm:flex-row gap-2">
                    <Button type="submit" className="w-full">Check Answer</Button>
                    <Button type="button" variant="outline" onClick={() => setShowHint(!showHint)} className="w-full">
                        <Lightbulb className="mr-2" />
                        {showHint ? 'Hide' : 'Show'} Hint
                    </Button>
                    <Button type="button" variant="secondary" onClick={generateRandomNumber} className="w-full">
                        <RefreshCw className="mr-2" />
                        New Number
                    </Button>
                </div>
            </form>
        </CardContent>
      </Card>
      
      {isCorrect !== null && (
        <Alert variant={isCorrect ? 'default' : 'destructive'} className="animate-in fade-in">
          {isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
          <AlertTitle>{isCorrect ? 'Correct!' : 'Needs Improvement'}</AlertTitle>
          <AlertDescription>
            {isCorrect ? 'Great job! You wrote the number perfectly.' : 'Not quite right. Try again or use the hint.'}
          </AlertDescription>
        </Alert>
      )}

      {showHint && (
        <Card className="animate-in fade-in bg-primary/10 border-primary/50">
            <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                    <Lightbulb className="text-primary"/>
                    Correct Answer
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="font-semibold text-primary/90">{correctAnswerText}</p>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
