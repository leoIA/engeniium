'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CircleDot, Printer, Calculator, RotateCcw } from 'lucide-react';
import { printCalculation } from './print-utils';

const soilTypes = [
  { value: 'argiloso', label: 'Argiloso', resistivity: 200 },
  { value: 'arenoso', label: 'Arenoso', resistivity: 500 },
  { value: 'seco', label: 'Seco', resistivity: 1000 },
];

export default function GroundingCalculator() {
  const [soilResistivity, setSoilResistivity] = useState('200');
  const [electrodeLength, setElectrodeLength] = useState('2.4');
  const [targetResistance, setTargetResistance] = useState('10');

  const clearAll = () => {
    setSoilResistivity('200');
    setElectrodeLength('2.4');
    setTargetResistance('10');
  };

  const results = useMemo(() => {
    const rho = parseFloat(soilResistivity) || 200;
    const L = parseFloat(electrodeLength) || 2.4;
    const Rt = parseFloat(targetResistance) || 10;
    const d = 0.016;
    const R = (rho / (2 * Math.PI * L)) * Math.log((4 * L) / d);
    const electrodesNeeded = Math.max(1, Math.ceil(Math.pow(R / Rt, 1.5)));
    const Req = R / (electrodesNeeded * 0.65);
    return { singleRodResistance: R, electrodesRequired: electrodesNeeded, spacing: L, totalResistance: Req };
  }, [soilResistivity, electrodeLength, targetResistance]);

  const handlePrint = () => {
    printCalculation('Calculadora de Aterramento',
      [{ label: 'Resistividade', value: `${soilResistivity} Ω·m` }, { label: 'Comprimento Haste', value: `${electrodeLength} m` }, { label: 'Resistência Alvo', value: `${targetResistance} Ω` }],
      [{ label: 'Resistência 1 Haste', value: `${results.singleRodResistance.toFixed(2)} Ω` }, { label: 'Hastes Necessárias', value: `${results.electrodesRequired} un`, highlight: true }, { label: 'Resistência Equivalente', value: `${results.totalResistance.toFixed(2)} Ω`, highlight: true }]
    );
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2"><CircleDot className="w-5 h-5" /> Calculadora de Aterramento</CardTitle>
        <p className="text-green-100 text-sm">Dimensionamento de aterramento</p>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="flex justify-end">
          <Button onClick={clearAll} size="sm" variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-100">
            <RotateCcw className="w-4 h-4 mr-1" />
            Limpar
          </Button>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="space-y-2"><Label>Resistividade (Ω·m)</Label>
            <Select value={soilResistivity} onValueChange={setSoilResistivity}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{soilTypes.map((s) => (<SelectItem key={s.value} value={s.resistivity.toString()}>{s.label}</SelectItem>))}</SelectContent>
            </Select>
          </div>
          <div className="space-y-2"><Label>Comprimento (m)</Label>
            <Select value={electrodeLength} onValueChange={setElectrodeLength}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="1.2">1,2 m</SelectItem><SelectItem value="2.4">2,4 m</SelectItem><SelectItem value="3.0">3,0 m</SelectItem></SelectContent>
            </Select>
          </div>
          <div className="space-y-2"><Label>Resistência Alvo (Ω)</Label>
            <Select value={targetResistance} onValueChange={setTargetResistance}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="5">5 Ω</SelectItem><SelectItem value="10">10 Ω</SelectItem><SelectItem value="25">25 Ω</SelectItem></SelectContent>
            </Select>
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          <div className="flex items-center gap-2 text-gray-700 font-semibold"><Calculator className="w-4 h-4" /> Resultados</div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="bg-green-100 rounded-lg p-3 border-2 border-green-300"><p className="text-xs text-green-600">Hastes</p><p className="text-2xl font-bold text-green-700">{results.electrodesRequired} un</p></div>
            <div className="bg-green-100 rounded-lg p-3 border-2 border-green-300"><p className="text-xs text-green-600">Resistência Eq.</p><p className="text-2xl font-bold text-green-700">{results.totalResistance.toFixed(2)} Ω</p></div>
          </div>
        </div>
        <Button onClick={handlePrint} className="w-full bg-green-600 hover:bg-green-700"><Printer className="w-4 h-4 mr-2" /> Imprimir</Button>
      </CardContent>
    </Card>
  );
}
