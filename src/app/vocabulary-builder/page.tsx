'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';

interface VocabItem {
  id: number;
  word: string;
  sentence: string;
}

export default function VocabularyBuilderPage() {
  const [vocabList, setVocabList] = useLocalStorage<VocabItem[]>('vocab-list', []);
  const [newWord, setNewWord] = useState('');
  const [newSentence, setNewSentence] = useState('');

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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Vocabulary Builder</h1>
        <p className="text-muted-foreground">
          Create personalized word lists and practice using them in sentences.
        </p>
      </div>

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
      
      <div className="space-y-4">
        <h2 className="text-2xl font-headline font-semibold">Your Vocabulary List</h2>
        {vocabList.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">Your vocabulary list is empty. Add a new word to get started!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {vocabList.map(item => (
              <Card key={item.id} className="flex flex-col">
                <CardHeader className="flex-1">
                  <CardTitle className="font-headline text-primary">{item.word}</CardTitle>
                  <CardDescription className="pt-2">{item.sentence}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-destructive w-full justify-end"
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
  );
}
