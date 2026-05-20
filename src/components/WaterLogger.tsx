'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface WaterLoggerProps {
  onLog: (amount: number) => void;
}

const cupSizes: Array<{ amount: number; label: string; emoji: string }> = [
  { amount: 200, label: '200ml', emoji: '🥤' },
  { amount: 300, label: '300ml', emoji: '🥛' },
  { amount: 500, label: '500ml', emoji: '🍶' },
  { amount: 750, label: '750ml', emoji: '🍾' },
];

export function WaterLogger({ onLog }: WaterLoggerProps): JSX.Element {
  return (
    <Card className="border-green-200 shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-green-800 flex items-center gap-2">
          <span>💧</span>
          Catat Minum Air Cepat
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {cupSizes.map((size) => (
            <Button
              key={size.amount}
              onClick={() => onLog(size.amount)}
              className="h-20 flex flex-col gap-1 bg-gradient-to-br from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold shadow-md"
            >
              <span className="text-2xl">{size.emoji}</span>
              <span className="text-base">{size.label}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
