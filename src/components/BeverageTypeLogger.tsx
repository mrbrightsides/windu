'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const BEVERAGE_TYPES = [
  { id: 'water', name: 'Air Putih', emoji: '💧', hydration: 1.0, color: 'bg-blue-500' },
  { id: 'tea', name: 'Teh', emoji: '🍵', hydration: 0.9, color: 'bg-amber-700' },
  { id: 'coffee', name: 'Kopi', emoji: '☕', hydration: 0.85, color: 'bg-amber-900' },
  { id: 'juice', name: 'Jus Buah', emoji: '🧃', hydration: 0.95, color: 'bg-orange-500' },
  { id: 'milk', name: 'Susu', emoji: '🥛', hydration: 0.9, color: 'bg-gray-100' },
  { id: 'coconut', name: 'Air Kelapa', emoji: '🥥', hydration: 1.0, color: 'bg-green-600' },
  { id: 'infused', name: 'Infused Water', emoji: '🍋', hydration: 1.0, color: 'bg-yellow-400' },
] as const;

const AMOUNTS = [100, 200, 250, 300, 350, 500, 750, 1000] as const;

interface BeverageTypeLoggerProps {
  onLog: (amount: number, beverageType: string, hydrationFactor: number) => void;
}

export function BeverageTypeLogger({ onLog }: BeverageTypeLoggerProps): JSX.Element {
  const [selectedType, setSelectedType] = useState<string>('water');
  const [selectedAmount, setSelectedAmount] = useState<string>('250');

  const currentBeverage = BEVERAGE_TYPES.find((b) => b.id === selectedType) || BEVERAGE_TYPES[0];

  const handleLog = (): void => {
    const amount = parseInt(selectedAmount);
    const effectiveAmount = Math.round(amount * currentBeverage.hydration);
    onLog(effectiveAmount, currentBeverage.name, currentBeverage.hydration);
  };

  return (
    <Card className="border-blue-200 shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-blue-800 flex items-center gap-2">
          <span>🥤</span>
          Catat Jenis Minuman
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Beverage Type Selection */}
        <div className="space-y-2">
          <Label htmlFor="beverage-type" className="text-sm text-blue-800">
            Jenis Minuman
          </Label>
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger id="beverage-type" className="border-blue-300">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {BEVERAGE_TYPES.map((beverage) => (
                <SelectItem key={beverage.id} value={beverage.id}>
                  <span className="flex items-center gap-2">
                    <span>{beverage.emoji}</span>
                    <span>{beverage.name}</span>
                    <span className="text-xs text-gray-500">
                      ({(beverage.hydration * 100).toFixed(0)}% hidrasi)
                    </span>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Amount Selection */}
        <div className="space-y-2">
          <Label htmlFor="amount" className="text-sm text-blue-800">
            Jumlah (ml)
          </Label>
          <Select value={selectedAmount} onValueChange={setSelectedAmount}>
            <SelectTrigger id="amount" className="border-blue-300">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {AMOUNTS.map((amount) => (
                <SelectItem key={amount} value={amount.toString()}>
                  {amount} ml
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Preview */}
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-3xl">{currentBeverage.emoji}</span>
              <div>
                <p className="font-semibold text-blue-900">{currentBeverage.name}</p>
                <p className="text-xs text-blue-700">{selectedAmount}ml</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-blue-600">Efek Hidrasi</p>
              <p className="text-lg font-bold text-blue-900">
                {Math.round(parseInt(selectedAmount) * currentBeverage.hydration)}ml
              </p>
            </div>
          </div>
          {currentBeverage.hydration < 1.0 && (
            <p className="text-xs text-blue-700 mt-2 p-2 bg-blue-100 rounded">
              💡 <span className="font-semibold">Info:</span> {currentBeverage.name} memiliki efek hidrasi {(currentBeverage.hydration * 100).toFixed(0)}% 
              dari air putih {currentBeverage.id === 'coffee' || currentBeverage.id === 'tea' ? 
                'karena mengandung kafein yang bersifat diuretik' : ''}.
            </p>
          )}
        </div>

        {/* Log Button */}
        <Button
          onClick={handleLog}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3"
        >
          {currentBeverage.emoji} Catat {currentBeverage.name} {selectedAmount}ml
        </Button>

        {/* Quick Water Buttons */}
        <div className="pt-3 border-t border-blue-200">
          <p className="text-xs text-blue-700 mb-2 font-medium">💧 Catat Air Putih Cepat:</p>
          <div className="grid grid-cols-4 gap-2">
            {[200, 250, 350, 500].map((amount) => (
              <Button
                key={amount}
                onClick={() => onLog(amount, 'Air Putih', 1.0)}
                variant="outline"
                size="sm"
                className="border-blue-300 text-blue-700 hover:bg-blue-50"
              >
                {amount}ml
              </Button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-xs text-yellow-800">
            ⚠️ <span className="font-semibold">Catatan:</span> Minuman berkafein (kopi, teh) dan jus 
            memiliki efek hidrasi lebih rendah dari air putih. Sistem otomatis adjust nilai berdasarkan 
            jenis minuman yang Anda pilih.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
