'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Shield, Printer, Calculator, AlertCircle, CheckCircle, Info, BookOpen, FileText, RotateCcw } from 'lucide-react';
import { printCalculation } from './print-utils';

const loadTypes = [
  { value: 'resistiva', label: 'Resistiva (Aquecedores, Lâmpadas)', factor: 1.0, curve: 'B' },
  { value: 'motor_leve', label: 'Motor Leve (< 5 CV)', factor: 1.25, curve: 'C' },
  { value: 'motor_pesado', label: 'Motor Pesado (≥ 5 CV)', factor: 1.50, curve: 'D' },
  { value: 'ar_condicionado', label: 'Ar Condicionado', factor: 1.35, curve: 'C' },
  { value: 'iluminacao', label: 'Iluminação Fluorescente/LED', factor: 1.15, curve: 'B' },
  { value: 'computadores', label: 'Computadores/Nobreaks/UPS', factor: 1.40, curve: 'C' },
  { value: 'solda', label: 'Máquina de Solda', factor: 1.60, curve: 'D' },
  { value: 'capacitor', label: 'Banco de Capacitores', factor: 1.30, curve: 'C' },
];

const breakerTypes = [
  { value: 'mini', label: 'Mini (DIN Rail)', description: 'Disjuntores termomagnéticos para trilhos din até 63A' },
  { value: 'molded_case', label: 'Molded Case', description: 'Disjuntores para quadros de distribuição' },
  { value: 'air_breaker', label: 'Air Breaker', description: 'Disjuntores para proteção geral' },
];

const standardBreakers = [6, 10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 320, 400, 500, 630, 800, 1000, 1250];

const curveDescriptions: Record<string, string> = {
  'B': 'Proteção contra curtos-circuitos e sobrecargas leves. Ideal para cargas resistivas e iluminação.',
  'C': 'Uso geral. Proteção equilibrada contra curtos-circuitos e sobrecargas moderadas. Mais comum.',
  'D': 'Proteção contra fortes correntes de partida. Ideal para motores e cargas indutivas.',
};

export default function CircuitBreakerCalculator() {
  const [power, setPower] = useState<string>('3000');
  const [voltage, setVoltage] = useState<string>('220');
  const [systemType, setSystemType] = useState<string>('monofasico');
  const [loadType, setLoadType] = useState<string>('resistiva');
  const [breakerType, setBreakerType] = useState<string>('mini');

  const clearAll = () => {
    setPower('3000');
    setVoltage('220');
    setSystemType('monofasico');
    setLoadType('resistiva');
    setBreakerType('mini');
  };

  const results = useMemo(() => {
    const P = parseFloat(power) || 0;
    const V = parseFloat(voltage) || 220;
    const loadInfo = loadTypes.find(l => l.value === loadType) || { factor: 1.0, curve: 'C' };

    // Cálculo da corrente nominal
    let I: number;
    if (systemType === 'trifasico') {
      I = P / (Math.sqrt(3) * V);
    } else if (systemType === 'bifasico') {
      I = P / (2 * V);
    } else {
      I = P / V;
    }

    // Corrente de projeto com fator de demanda
    const designCurrent = I * loadInfo.factor;

    // Seleção do disjuntor mais próximo (acima de 100% da corrente de projeto)
    let breaker = standardBreakers[0];
    for (const b of standardBreakers) {
      if (b >= designCurrent * 1.0) {
        breaker = b;
        break;
      }
    }

    // Capacidade de ruptura (kA) típica
    const breakingCapacity = breaker * 10; // Aproximado: 10x a corrente nominal

    // Determinação da curva baseado no tipo de carga
    const curve = loadInfo.curve;

    // Verificação de proteção
    const isProperlySized = breaker >= designCurrent;

    return { 
      current: I, 
      demandFactor: loadInfo.factor, 
      designCurrent, 
      breaker, 
      curve,
      breakingCapacity,
      isProperlySized
    };
  }, [power, voltage, systemType, loadType]);

  const handlePrint = () => {
    printCalculation(
      'Calculadora de Disjuntores - NBR 5410 / IEC 60947-2',
      [
        { label: 'Potência da Carga', value: `${power} W` },
        { label: 'Tensão do Sistema', value: `${voltage} V` },
        { label: 'Tipo de Sistema', value: systemType === 'trifasico' ? 'Trifásico' : systemType === 'bifasico' ? 'Bifásico' : 'Monofásico' },
        { label: 'Tipo de Carga', value: loadTypes.find(l => l.value === loadType)?.label || '' },
        { label: 'Tipo de Disjuntor', value: breakerTypes.find(b => b.value === breakerType)?.label || '' },
      ],
      [
        { label: 'Corrente Nominal', value: `${results.current.toFixed(2)} A` },
        { label: 'Fator de Demanda', value: results.demandFactor.toFixed(2) },
        { label: 'Corrente de Projeto', value: `${results.designCurrent.toFixed(2)} A` },
        { label: 'Disjuntor Recomendado', value: `${results.breaker} A`, highlight: true },
        { label: 'Curva do Disjuntor', value: `Curva ${results.curve}` },
        { label: 'Capacidade de Ruptura', value: `${results.breakingCapacity} kA` },
        { label: 'Conformidade NBR 5410', value: results.isProperlySized ? 'CONFORME' : 'NÃO CONFORME' },
      ]
    );
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Calculadora de Disjuntores
          </CardTitle>
          <div className="flex gap-2">
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              <BookOpen className="w-3 h-3 mr-1" />
              NBR 5410 / IEC 60947-2
            </Badge>
          </div>
        </div>
        <p className="text-emerald-100 text-sm">Dimensionamento de proteção contra sobrecorrentes</p>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Dados de Entrada */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <FileText className="w-4 h-4" />
              Dados de Entrada
            </div>
            <Button onClick={clearAll} size="sm" variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-100">
              <RotateCcw className="w-4 h-4 mr-1" />
              Limpar
            </Button>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Potência (W)</Label>
              <Input type="number" value={power} onChange={(e) => setPower(e.target.value)} placeholder="Ex: 3000" />
              <p className="text-xs text-gray-500">Potência nominal da carga</p>
            </div>
            
            <div className="space-y-2">
              <Label>Tensão (V)</Label>
              <Select value={voltage} onValueChange={setVoltage}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="127">127 V - Monofásico</SelectItem>
                  <SelectItem value="220">220 V</SelectItem>
                  <SelectItem value="380">380 V - Trifásico</SelectItem>
                  <SelectItem value="440">440 V - Trifásico</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Sistema Elétrico</Label>
              <Select value={systemType} onValueChange={setSystemType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="monofasico">Monofásico (2 fios)</SelectItem>
                  <SelectItem value="bifasico">Bifásico (3 fios)</SelectItem>
                  <SelectItem value="trifasico">Trifásico (4 fios)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Tipo de Carga</Label>
              <Select value={loadType} onValueChange={setLoadType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {loadTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Tipo de Disjuntor</Label>
              <Select value={breakerType} onValueChange={setBreakerType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {breakerTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Resultados */}
        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
          <div className="flex items-center gap-2 text-gray-700 font-semibold">
            <Calculator className="w-4 h-4" />
            Resultados do Dimensionamento
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Corrente Nominal</p>
              <p className="text-lg font-bold text-gray-900">{results.current.toFixed(2)} A</p>
            </div>
            
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Corrente de Projeto</p>
              <p className="text-lg font-bold text-gray-900">{results.designCurrent.toFixed(2)} A</p>
            </div>
            
            <div className="bg-emerald-100 rounded-lg p-3 border-2 border-emerald-300">
              <p className="text-xs text-emerald-600 font-medium">Disjuntor Recomendado</p>
              <p className="text-2xl font-bold text-emerald-700">{results.breaker} A</p>
              <p className="text-xs text-emerald-500">{breakerTypes.find(b => b.value === breakerType)?.label}</p>
            </div>
            
            <div className="bg-emerald-50 rounded-lg p-3 border-2 border-emerald-200">
              <p className="text-xs text-emerald-600 font-medium">Curva {results.curve}</p>
              <p className="text-lg font-bold text-emerald-700">{curveDescriptions[results.curve]}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-3 rounded-lg bg-emerald-50 border border-emerald-200">
            {results.isProperlySized ? (
              <>
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <div>
                  <p className="font-semibold text-emerald-800">Dimensionamento Adequado</p>
                  <p className="text-sm text-emerald-600">Disjuntor atende aos requisitos da NBR 5410</p>
                </div>
              </>
            ) : (
              <>
                <AlertCircle className="w-5 h-5 text-red-600" />
                <div>
                  <p className="font-semibold text-red-800">Verificar Dimensionamento</p>
                  <p className="text-sm text-red-600">Disjuntor pode estar subdimensionado</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Informações Técnicas */}
        <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-100">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-emerald-500 mt-0.5" />
            <div className="text-xs text-emerald-700">
              <p className="font-medium mb-1">Referência NBR 5410:2004 e IEC 60947-2:</p>
              <p>• Seção 6.3.3: Dispositivos de proteção contra sobrecorrentes</p>
              <p>• Tabela 47: Correntes de projeto para dispositivos de proteção</p>
              <p>• Curva B: Cargas resistivas | Curva C: Uso geral | Curva D: Motores</p>
            </div>
          </div>
        </div>

        <Button onClick={handlePrint} className="w-full bg-emerald-600 hover:bg-emerald-700">
          <Printer className="w-4 h-4 mr-2" />
          Imprimir Relatório Técnico
        </Button>
      </CardContent>
    </Card>
  );
}
