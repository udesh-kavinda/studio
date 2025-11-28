import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  ArrowRightLeft,
  BookText,
  LayoutDashboard,
  Mic,
  BookHeadphones,
  ArrowRight,
} from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const chartData = [
  { date: 'Week 1', accuracy: 65 },
  { date: 'Week 2', accuracy: 72 },
  { date: 'Week 3', accuracy: 78 },
  { date: 'Week 4', accuracy: 85 },
];

const chartConfig = {
  accuracy: {
    label: 'Accuracy',
    color: 'hsl(var(--primary))',
  },
};

const features = [
  {
    title: 'Currency-to-Text',
    description: 'Convert currency numbers to words.',
    href: '/currency-converter',
    icon: <ArrowRightLeft className="size-8 text-primary" />,
  },
  {
    title: 'Speech Topic Generator',
    description: 'Get topics for impromptu speeches.',
    href: '/speech-topic-generator',
    icon: <Mic className="size-8 text-primary" />,
  },
  {
    title: 'Dictation Practice',
    description: 'Practice dictation with AI analysis.',
    href: '/dictation-practice',
    icon: <BookHeadphones className="size-8 text-primary" />,
  },
  {
    title: 'Vocabulary Builder',
    description: 'Create and practice word lists.',
    href: '/vocabulary-builder',
    icon: <BookText className="size-8 text-primary" />,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s a summary of your progress.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookText className="size-5" />
              Vocabulary Size
            </CardTitle>
            <CardDescription>Total words you are tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">120</p>
            <p className="text-xs text-muted-foreground">+20 from last month</p>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookHeadphones className="size-5" />
              Dictation Accuracy
            </CardTitle>
            <CardDescription>Your weekly accuracy trend</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={chartData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                  <YAxis tickLine={false} axisLine={false} tickMargin={8} fontSize={12} unit="%" />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Bar dataKey="accuracy" fill="var(--color-accuracy)" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-2xl font-headline font-semibold mb-4">Tools</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <Link href={feature.href} key={feature.href}>
              <Card className="hover:border-primary/80 hover:bg-accent transition-all group">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-lg font-medium font-headline">{feature.title}</CardTitle>
                  {feature.icon}
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                  <div className="flex items-center gap-2 mt-4 text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform">
                    Go to tool <ArrowRight className="size-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
