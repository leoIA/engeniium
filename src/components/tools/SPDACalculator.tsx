'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CloudLightning, Printer, Calculator, RotateCcw } from 'lucide-react';
import { printCalculation } from './print-utils';

const protectionLevels = [
  { value: 'I', label: 'Nível I', distance: 20 },
  { value: 'II', label: 'Nível II', distance: 30 },
  { value: 'III', label: 'Nível III', distance: 45 },
];

export default function SPDACalculator() {
  const [length, setLength] = useState('50');
  const [width, setWidth] = useState('30');
  const [height, setHeight] = useState('15');
  const [level, setLevel] = useState('II');

  const clearAll = () => {
    setLength('50');
    setWidth('30');
    setHeight('15');
    setLevel('II');
  };

  const results = useMemo(() => {
    const L = parseFloat(length) || 0;
    const W = parseFloat(width) || 0;
    const levelInfo = protectionLevels.find(l => l.value === level) || protectionLevels[1];
    const A = L * W;
    const P = 2 * (L + W);
    const downConductors = Math.max(2, Math.ceil(P / levelInfo.distance));
    return { area: A, perimeter: P, downConductors, captureRadius: levelInfo.distance };
  }, [length, width, height, level]);

  const handlePrint = () => {
    printCalculation('Calculadora de SPDA',
      [{ label: 'Comprimento', value: `${length} m` }, { label: 'Largura', value: `${width} m` }, { label: 'Altura', value: `${height} m` }, { label: 'Nível', value: protectionLevels.find(l => l.value === level)?.label || '' }],
      [{ label: 'Área', value: `${results.area} m²` }, { label: 'Descidas', value: `${results.downConductors} un`, highlight: true }, { label: 'Raio Captação', value: `${results.captureRadius} m` }]
    );
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-violet-500 to-violet-600 text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2"><CloudLightning className="w-5 h-5" /> Calculadora de SPDA</CardTitle>
        <p className="text-violet-100 text-sm">NBR 5419</p>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="flex justify-end">
          <Button onClick={clearAll} size="sm" variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-100">
            <RotateCcw className="w-4 h-4 mr-1" />
            Limpar
          </Button>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2"><Label>Comprimento (m)</Label><Input type="number" value={length} onChange={(e) => setLength(e.target.value)} /></div>
          <div className="space-y-2"><Label>Largura (m)</Label><Input type="number" value={width} onChange={(e) => setWidth(e.target.value)} /></div>
          <div className="space-y-2"><Label>Altura (m)</Label><Input type="number" value={height} onChange={(e) => setHeight(e.target.value)} /></div>
          <div className="space-y-2"><Label>Nível</Label>
            <Select value={level} onValueChange={setLevel}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{protectionLevels.map((l) => (<SelectItem key={l.value} value={l.value}>{l.label}</SelectItem>))}</SelectContent>
            </Select>
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          <div className="flex items-center gap-2 text-gray-700 font-semibold"><Calculator className="w-4 h-4" /> Resultados</div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 border"><p className="text-xs text-gray-500">Área</p><p className="text-lg font-bold">{results.area} m²</p></div>
            <div className="bg-violet-100 rounded-lg p-3 border-2 border-violet-300"><p className="text-xs text-violet-600">Descidas</p><p className="text-2xl font-bold text-violet-700">{results.downConductors}</p></div>
          </div>
        </div>
        <Button onClick={handlePrint} className="w-full bg-violet-600 hover:bg-violet-700"><Printer className="w-4 h-4 mr-2" /> Imprimir</Button>
      </CardContent>
    </Card>
  );
}
