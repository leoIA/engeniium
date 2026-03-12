'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Flame, Printer, Calculator, RotateCcw } from 'lucide-react';
import { printCalculation } from './print-utils';

export default function FirePumpCalculator() {
  const [flowRate, setFlowRate] = useState('60');
  const [head, setHead] = useState('50');

  const clearAll = () => {
    setFlowRate('60');
    setHead('50');
  };

  const results = useMemo(() => {
    const Q = parseFloat(flowRate) || 0;
    const H = parseFloat(head) || 0;
    const Ph = (Q * H * 1000 * 9.81) / (3600 * 1000);
    const Ps = Ph / 0.75;
    const Pm = Ps * 1.1;
    const HP = Pm / 0.746;
    const standardMotors = [1, 2, 3, 5, 7.5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 100];
    let motorHP = standardMotors[0];
    for (const hp of standardMotors) { if (hp >= HP) { motorHP = hp; break; } }
    const standardDiameters = [50, 65, 80, 100, 125, 150, 200];
    const diameterMM = Math.sqrt((4 * (Q / 3600) / 2.5) / Math.PI) * 1000;
    let recommendedDiameter = standardDiameters[0];
    for (const d of standardDiameters) { if (d >= diameterMM) { recommendedDiameter = d; break; } }
    return { hydraulicPower: Ph, motorHP, recommendedDiameter };
  }, [flowRate, head]);

  const handlePrint = () => {
    printCalculation('Calculadora de Bomba de Incêndio',
      [{ label: 'Vazão', value: `${flowRate} m³/h` }, { label: 'Altura Manométrica', value: `${head} mca` }],
      [{ label: 'Potência Hidráulica', value: `${results.hydraulicPower.toFixed(2)} kW` }, { label: 'Motor', value: `${results.motorHP} CV`, highlight: true }, { label: 'Tubulação', value: `${results.recommendedDiameter} mm`, highlight: true }]
    );
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2"><Flame className="w-5 h-5" /> Bomba de Incêndio</CardTitle>
        <p className="text-red-100 text-sm">Dimensionamento</p>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="flex justify-end">
          <Button onClick={clearAll} size="sm" variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-100">
            <RotateCcw className="w-4 h-4 mr-1" />
            Limpar
          </Button>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2"><Label>Vazão (m³/h)</Label><Input type="number" value={flowRate} onChange={(e) => setFlowRate(e.target.value)} /></div>
          <div className="space-y-2"><Label>Altura (mca)</Label><Input type="number" value={head} onChange={(e) => setHead(e.target.value)} /></div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          <div className="flex items-center gap-2 text-gray-700 font-semibold"><Calculator className="w-4 h-4" /> Resultados</div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="bg-red-100 rounded-lg p-3 border-2 border-red-300"><p className="text-xs text-red-600">Motor</p><p className="text-2xl font-bold text-red-700">{results.motorHP} CV</p></div>
            <div className="bg-red-100 rounded-lg p-3 border-2 border-red-300"><p className="text-xs text-red-600">Tubulação</p><p className="text-2xl font-bold text-red-700">{results.recommendedDiameter} mm</p></div>
          </div>
        </div>
        <Button onClick={handlePrint} className="w-full bg-red-600 hover:bg-red-700"><Printer className="w-4 h-4 mr-2" /> Imprimir</Button>
      </CardContent>
    </Card>
  );
}
