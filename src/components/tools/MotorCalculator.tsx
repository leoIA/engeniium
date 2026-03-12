'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Settings, Printer, Calculator, RotateCcw } from 'lucide-react';
import { printCalculation, findConductorSection } from './print-utils';

const starterTypes = [
  { value: 'direta', label: 'Partida Direta', factor: 7.0 },
  { value: 'estrela_triangulo', label: 'Estrela-Triângulo', factor: 2.5 },
  { value: 'soft_starter', label: 'Soft-Starter', factor: 3.0 },
  { value: 'inversor', label: 'Inversor', factor: 1.5 },
];

export default function MotorCalculator() {
  const [powerHP, setPowerHP] = useState('20');
  const [voltage, setVoltage] = useState('380');
  const [starterType, setStarterType] = useState('estrela_triangulo');

  const clearAll = () => {
    setPowerHP('20');
    setVoltage('380');
    setStarterType('estrela_triangulo');
  };

  const results = useMemo(() => {
    const HP = parseFloat(powerHP) || 0;
    const V = parseFloat(voltage) || 380;
    const starter = starterTypes.find(s => s.value === starterType) || { factor: 7.0 };
    const PkW = HP * 0.746;
    const In = PkW * 1000 / (Math.sqrt(3) * V * 0.87 * 0.89);
    const Ip = In * starter.factor;
    const { section } = findConductorSection(In * 1.25);
    const standardBreakers = [10, 15, 20, 25, 32, 40, 50, 63, 80, 100, 125, 150, 200];
    let breaker = standardBreakers[0];
    for (const b of standardBreakers) { if (b >= In * 1.25) { breaker = b; break; } }
    return { powerKW: PkW, nominalCurrent: In, startingCurrent: Ip, conductorSection: section, breaker };
  }, [powerHP, voltage, starterType]);

  const handlePrint = () => {
    printCalculation('Calculadora de Motor Elétrico',
      [{ label: 'Potência', value: `${powerHP} CV` }, { label: 'Tensão', value: `${voltage} V` }, { label: 'Partida', value: starterTypes.find(s => s.value === starterType)?.label || '' }],
      [{ label: 'Corrente Nominal', value: `${results.nominalCurrent.toFixed(2)} A` }, { label: 'Condutor', value: `${results.conductorSection} mm²`, highlight: true }, { label: 'Disjuntor', value: `${results.breaker} A`, highlight: true }]
    );
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-slate-600 to-slate-700 text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2"><Settings className="w-5 h-5" /> Motor Elétrico</CardTitle>
        <p className="text-slate-200 text-sm">Dimensionamento completo</p>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="flex justify-end">
          <Button onClick={clearAll} size="sm" variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-100">
            <RotateCcw className="w-4 h-4 mr-1" />
            Limpar
          </Button>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="space-y-2"><Label>Potência (CV)</Label>
            <Select value={powerHP} onValueChange={setPowerHP}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{[1, 2, 3, 5, 7.5, 10, 15, 20, 25, 30, 40, 50, 75, 100].map((hp) => (<SelectItem key={hp} value={hp.toString()}>{hp} CV</SelectItem>))}</SelectContent>
            </Select>
          </div>
          <div className="space-y-2"><Label>Tensão (V)</Label>
            <Select value={voltage} onValueChange={setVoltage}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="220">220 V</SelectItem><SelectItem value="380">380 V</SelectItem><SelectItem value="440">440 V</SelectItem></SelectContent>
            </Select>
          </div>
          <div className="space-y-2"><Label>Partida</Label>
            <Select value={starterType} onValueChange={setStarterType}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{starterTypes.map((s) => (<SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>))}</SelectContent>
            </Select>
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          <div className="flex items-center gap-2 text-gray-700 font-semibold"><Calculator className="w-4 h-4" /> Resultados</div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 border"><p className="text-xs text-gray-500">Corrente</p><p className="text-lg font-bold">{results.nominalCurrent.toFixed(2)} A</p></div>
            <div className="bg-slate-100 rounded-lg p-3 border-2 border-slate-300"><p className="text-xs text-slate-600">Condutor</p><p className="text-2xl font-bold text-slate-700">{results.conductorSection} mm²</p></div>
            <div className="bg-slate-100 rounded-lg p-3 border-2 border-slate-300"><p className="text-xs text-slate-600">Disjuntor</p><p className="text-2xl font-bold text-slate-700">{results.breaker} A</p></div>
          </div>
        </div>
        <Button onClick={handlePrint} className="w-full bg-slate-600 hover:bg-slate-700"><Printer className="w-4 h-4 mr-2" /> Imprimir</Button>
      </CardContent>
    </Card>
  );
}
