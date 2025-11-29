import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ArrowRightLeft,
  BookText,
  Mic,
  BookHeadphones,
  ArrowRight,
} from 'lucide-react';

const features = [
  {
    title: 'Currency-to-Text',
    description: 'Convert currency numbers to words.',
    href: '/currency-converter',
    icon: <ArrowRightLeft className="size-10 text-primary" />,
  },
  {
    title: 'Speech Topic Generator',
    description: 'Get topics for impromptu speeches.',
    href: '/speech-topic-generator',
    icon: <Mic className="size-10 text-primary" />,
  },
  {
    title: 'Dictation Practice',
    description: 'Practice dictation with AI analysis.',
    href: '/dictation-practice',
    icon: <BookHeadphones className="size-10 text-primary" />,
  },
  {
    title: 'Vocabulary Builder',
    description: 'Create and practice word lists.',
    href: '/vocabulary-builder',
    icon: <BookText className="size-10 text-primary" />,
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col h-full">
      <div className="text-center py-8 md:py-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Helper-E</h1>
        <p className="text-muted-foreground mt-2">
          Your personal learning assistant.
        </p>
      </div>

      <div className="flex-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {features.map((feature) => (
            <Link href={feature.href} key={feature.href} className="flex">
              <Card className="w-full hover:border-primary/80 hover:bg-accent transition-all group flex flex-col">
                <CardHeader className="flex-1">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl font-headline text-center">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground text-center">{feature.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
