'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { convertCurrencyToText } from '@/lib/currency-converter';

export default function CurrencyConverterPage() {
  const [amount, setAmount] = useState('');
  const [result, setResult] = useState('');

  const handleConvert = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount) {
      setResult(convertCurrencyToText(amount));
    } else {
      setResult('');
    }
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div>
        <h1 className="text-3xl font-headline font-bold">Currency-to-Text Converter</h1>
        <p className="text-muted-foreground">
          Enter a Sri Lankan currency amount to convert it to words.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Converter</CardTitle>
          <CardDescription>
            Enter a number like 2534.50 to see its text representation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleConvert} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="amount-input" className="text-sm font-medium">Amount</label>
              <Input
                id="amount-input"
                type="number"
                step="0.01"
                placeholder="e.g., 1234.56"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-lg"
              />
            </div>
            <Button type="submit" className="w-full">Convert to Text</Button>
          </form>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Result</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-semibold text-primary font-headline">
              {result}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
