'use client';

import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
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

export function DictationAccuracyChart() {
    return (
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
    );
}
