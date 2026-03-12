'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Activity, Printer, Calculator, AlertTriangle, CheckCircle, Info, BookOpen, TrendingUp, DollarSign, Zap, RotateCcw } from 'lucide-react';
import { printCalculation } from './print-utils';

// Tarifas de energia reativa excedente - ANEEL PRODIST Módulo 8
const reactivePenaltyRates = [
  { value: 'convencional', label: 'Tarifa Convencional', rate: 0.30, description: 'Unidades consumidoras em tarifa convencional' },
  { value: 'horaria_azul', label: 'Tarifa Horária Azul', rate: 0.35, description: 'Grandes consumidores com medição horária' },
  { value: 'horaria_verde', label: 'Tarifa Horária Verde', rate: 0.35, description: 'Grandes consumidores com medição horária' },
];

// Tipos de compensação
const compensationTypes = [
  { 
    value: 'individual', 
    label: 'Compensação Individual', 
    description: 'Capacitores em cada carga indutiva',
    advantages: 'Elimina reativo na origem, reduz perdas em toda a instalação',
    disadvantages: 'Maior custo inicial, capacitores distribuídos'
  },
  { 
    value: 'grupo', 
    label: 'Compensação por Grupo', 
    description: 'Capacitores em painéis de distribuição',
    advantages: 'Custo intermediário, controle simplificado',
    disadvantages: 'Circuitos alimentadores permanecem carregados com reativo'
  },
  { 
    value: 'centralizada', 
    label: 'Compensação Centralizada', 
    description: 'Banco de capacitores na entrada principal',
    advantages: 'Menor custo, fácil manutenção, controle automático',
    disadvantages: 'Não reduz perdas nos alimentadores'
  },
  { 
    value: 'automatica', 
    label: 'Compensação Automática', 
    description: 'Banco automático com regulador de reativo',
    advantages: 'Acompanha variação de carga, FP otimizado',
    disadvantages: 'Maior custo, manutenção especializada'
  },
];

// Tensões disponíveis
const voltages = [
  { value: '220', label: '220 V' },
  { value: '380', label: '380 V' },
  { value: '440', label: '440 V' },
  { value: '13800', label: '13,8 kV' },
];

// Limites de fator de potência
const fpLimits = {
  minimum: 0.92, // Limite mínimo ANEEL
  reference: 0.95, // Referência para evitar multas
  optimal: 0.98, // Otimizado para eficiência
};

// Tarifas médias de energia (R$/kWh) - valores aproximados
const energyRates = {
  convencional: { peak: 0.65, offPeak: 0.45 },
  horaria_azul: { peak: 0.95, offPeak: 0.35 },
  horaria_verde: { peak: 0.85, offPeak: 0.30 },
};

export default function PowerFactorCalculator() {
  const [activePower, setActivePower] = useState('100');
  const [reactivePower, setReactivePower] = useState('50');
  const [targetPF, setTargetPF] = useState('0.95');
  const [tariffType, setTariffType] = useState('convencional');
  const [voltage, setVoltage] = useState('380');
  const [monthlyHours, setMonthlyHours] = useState('720');
  const [energyCost, setEnergyCost] = useState('0.55');
  const [compensationType, setCompensationType] = useState('automatica');

  const clearAll = () => {
    setActivePower('100');
    setReactivePower('50');
    setTargetPF('0.95');
    setTariffType('convencional');
    setVoltage('380');
    setMonthlyHours('720');
    setEnergyCost('0.55');
    setCompensationType('automatica');
  };

  const results = useMemo(() => {
    const P = parseFloat(activePower) || 0;
    const Q = parseFloat(reactivePower) || 0;
    const target = parseFloat(targetPF) || 0.95;
    const hours = parseFloat(monthlyHours) || 720;
    const cost = parseFloat(energyCost) || 0.55;
    const tariff = reactivePenaltyRates.find(t => t.value === tariffType) || reactivePenaltyRates[0];

    // Cálculos básicos
    const S = Math.sqrt(P * P + Q * Q);
    const fp = P / S;
    const currentAngle = Math.acos(Math.min(fp, 1));
    const targetAngle = Math.acos(Math.min(target, 1));

    // Potência reativa a ser compensada
    const Qcorrection = P * (Math.tan(currentAngle) - Math.tan(targetAngle));

    // Tamanho do capacitor (padronizado)
    const standardCapacitors = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 100, 125, 150, 175, 200, 250, 300, 350, 400, 500];
    let capacitorSize = standardCapacitors[0];
    for (const cap of standardCapacitors) {
      if (cap >= Qcorrection) {
        capacitorSize = cap;
        break;
      }
    }

    // Novo fator de potência após correção
    const newQ = Math.max(0, Q - capacitorSize);
    const newS = Math.sqrt(P * P + newQ * newQ);
    const newFP = P / newS;

    // Corrente antes e depois da correção
    const V = parseFloat(voltage) || 380;
    const currentBefore = (S * 1000) / (Math.sqrt(3) * V);
    const currentAfter = (newS * 1000) / (Math.sqrt(3) * V);

    // Cálculo de multa por reativo excedente (se FP < 0.92)
    let monthlyPenalty = 0;
    let reactiveExcess = 0;
    if (fp < fpLimits.minimum) {
      // Cálculo do reativo excedente (acima de 0,92)
      const Qlimit = P * Math.tan(Math.acos(fpLimits.minimum));
      reactiveExcess = Q - Qlimit;
      // Faturamento do reativo excedente
      const tariffRate = energyRates[tariffType as keyof typeof energyRates] || energyRates.convencional;
      const avgRate = (tariffRate.peak + tariffRate.offPeak) / 2;
      monthlyPenalty = reactiveExcess * hours * avgRate * tariff.rate;
    }

    // Redução de perdas após correção
    const lossReduction = ((1 - (newFP / fp) ** 2) * 100);
    const estimatedLossSavings = (P * hours * cost * 0.05) * (lossReduction / 100);

    // Economia mensal total
    const monthlySavings = monthlyPenalty + estimatedLossSavings;

    // Economia anual
    const annualSavings = monthlySavings * 12;

    // Estimativa de custo do capacitor (aproximado)
    const capacitorCostPerKvar = 80; // R$/kVAr (valor médio)
    const installationCost = 2000; // Custo fixo de instalação
    const totalCapacitorCost = (capacitorSize * capacitorCostPerKvar) + installationCost;

    // Payback em meses
    const paybackMonths = monthlySavings > 0 ? Math.ceil(totalCapacitorCost / monthlySavings) : 0;

    // Status do fator de potência
    const fpStatus = fp >= fpLimits.reference ? 'good' : fp >= fpLimits.minimum ? 'warning' : 'critical';

    return { 
      apparentPower: S, 
      currentPF: fp, 
      newFP,
      currentPFAngle: currentAngle * (180 / Math.PI), 
      targetPFAngle: targetAngle * (180 / Math.PI), 
      reactiveCorrection: Qcorrection, 
      capacitorSize,
      currentBefore,
      currentAfter,
      monthlyPenalty,
      reactiveExcess,
      lossReduction,
      estimatedLossSavings,
      monthlySavings,
      annualSavings,
      totalCapacitorCost,
      paybackMonths,
      fpStatus,
      newQ,
      tariff
    };
  }, [activePower, reactivePower, targetPF, tariffType, voltage, monthlyHours, energyCost, compensationType]);

  const handlePrint = () => {
    printCalculation('Calculadora de Fator de Potência - NBR 5410 / ANEEL PRODIST Módulo 8',
      [
        { label: 'Potência Ativa', value: `${activePower} kW` },
        { label: 'Potência Reativa', value: `${reactivePower} kVAr` },
        { label: 'FP Desejado', value: targetPF },
        { label: 'Tipo de Tarifa', value: reactivePenaltyRates.find(t => t.value === tariffType)?.label || '' },
        { label: 'Tensão', value: `${voltage} V` },
        { label: 'Horas/Mês', value: monthlyHours },
        { label: 'Custo Energia', value: `R$ ${energyCost}/kWh` },
      ],
      [
        { label: 'Potência Aparente', value: `${results.apparentPower.toFixed(2)} kVA` },
        { label: 'Fator de Potência Atual', value: results.currentPF.toFixed(3), highlight: true },
        { label: 'Fator de Potência Após Correção', value: results.newFP.toFixed(3) },
        { label: 'Capacitor Recomendado', value: `${results.capacitorSize} kVAr`, highlight: true },
        { label: 'Corrente Antes', value: `${results.currentBefore.toFixed(2)} A` },
        { label: 'Corrente Após', value: `${results.currentAfter.toFixed(2)} A` },
        { label: 'Redução de Perdas', value: `${results.lossReduction.toFixed(1)}%` },
        { label: 'Multa Mensal (Reativo)', value: `R$ ${results.monthlyPenalty.toFixed(2)}` },
        { label: 'Economia Mensal', value: `R$ ${results.monthlySavings.toFixed(2)}` },
        { label: 'Economia Anual', value: `R$ ${results.annualSavings.toFixed(2)}` },
        { label: 'Investimento Estimado', value: `R$ ${results.totalCapacitorCost.toFixed(2)}` },
        { label: 'Payback', value: `${results.paybackMonths} meses` },
      ]
    );
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Calculadora de Fator de Potência
          </CardTitle>
          <div className="flex gap-2">
            <span className="bg-white/20 px-2 py-1 rounded text-xs font-medium">NBR 5410</span>
            <span className="bg-white/20 px-2 py-1 rounded text-xs font-medium">ANEEL PRODIST M8</span>
          </div>
        </div>
        <p className="text-purple-100 text-sm">Correção, dimensionamento de capacitores e análise econômica</p>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Dados de Entrada */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b pb-2">
            <h3 className="font-semibold text-gray-700 flex items-center gap-2">
              <Info className="w-4 h-4" />
              Dados de Entrada
            </h3>
            <Button onClick={clearAll} size="sm" variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-100">
              <RotateCcw className="w-4 h-4 mr-1" />
              Limpar
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Potência Ativa (kW)</Label>
              <Input type="number" value={activePower} onChange={(e) => setActivePower(e.target.value)} placeholder="Ex: 100" />
              <p className="text-xs text-gray-500">Potência útil consumida</p>
            </div>
            <div className="space-y-2">
              <Label>Potência Reativa (kVAr)</Label>
              <Input type="number" value={reactivePower} onChange={(e) => setReactivePower(e.target.value)} placeholder="Ex: 50" />
              <p className="text-xs text-gray-500">Potência reativa demandada</p>
            </div>
            <div className="space-y-2">
              <Label>FP Desejado</Label>
              <Select value={targetPF} onValueChange={setTargetPF}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="0.92">0,92 - Mínimo ANEEL</SelectItem>
                  <SelectItem value="0.95">0,95 - Recomendado</SelectItem>
                  <SelectItem value="0.98">0,98 - Otimizado</SelectItem>
                  <SelectItem value="1.00">1,00 - Unitário</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Tipo de Tarifa</Label>
              <Select value={tariffType} onValueChange={setTariffType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {reactivePenaltyRates.map((rate) => (
                    <SelectItem key={rate.value} value={rate.value}>{rate.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500">{results.tariff?.description}</p>
            </div>
            <div className="space-y-2">
              <Label>Tensão (V)</Label>
              <Select value={voltage} onValueChange={setVoltage}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {voltages.map((v) => (
                    <SelectItem key={v.value} value={v.value}>{v.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Horas de Operação/Mês</Label>
              <Input type="number" value={monthlyHours} onChange={(e) => setMonthlyHours(e.target.value)} placeholder="Ex: 720" />
              <p className="text-xs text-gray-500">Horas de funcionamento mensal</p>
            </div>
            <div className="space-y-2">
              <Label>Custo da Energia (R$/kWh)</Label>
              <Input type="number" step="0.01" value={energyCost} onChange={(e) => setEnergyCost(e.target.value)} placeholder="Ex: 0.55" />
            </div>
            <div className="space-y-2 lg:col-span-2">
              <Label>Tipo de Compensação</Label>
              <Select value={compensationType} onValueChange={setCompensationType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {compensationTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500">{compensationTypes.find(t => t.value === compensationType)?.description}</p>
            </div>
          </div>
        </div>

        {/* Resultados */}
        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
          <h3 className="flex items-center gap-2 text-gray-700 font-semibold">
            <Calculator className="w-4 h-4" /> Resultados do Cálculo
          </h3>

          {/* Fator de Potência */}
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Potência Aparente</p>
              <p className="text-xl font-bold">{results.apparentPower.toFixed(2)} kVA</p>
            </div>
            <div className={`rounded-lg p-3 border-2 ${
              results.fpStatus === 'good' ? 'bg-green-100 border-green-300' : 
              results.fpStatus === 'warning' ? 'bg-yellow-100 border-yellow-300' : 
              'bg-red-100 border-red-300'
            }`}>
              <p className={`text-xs ${
                results.fpStatus === 'good' ? 'text-green-600' : 
                results.fpStatus === 'warning' ? 'text-yellow-600' : 
                'text-red-600'
              }`}>FP Atual</p>
              <p className={`text-2xl font-bold ${
                results.fpStatus === 'good' ? 'text-green-700' : 
                results.fpStatus === 'warning' ? 'text-yellow-700' : 
                'text-red-700'
              }`}>{results.currentPF.toFixed(3)}</p>
            </div>
            <div className="bg-green-50 rounded-lg p-3 border-2 border-green-200">
              <p className="text-xs text-green-600">FP Após Correção</p>
              <p className="text-2xl font-bold text-green-700">{results.newFP.toFixed(3)}</p>
            </div>
          </div>

          {/* Capacitor e Corrente */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="bg-purple-100 rounded-lg p-4 border-2 border-purple-300">
              <p className="text-sm text-purple-600 font-medium">Capacitor Recomendado</p>
              <p className="text-3xl font-bold text-purple-700">{results.capacitorSize} kVAr</p>
              <p className="text-xs text-purple-600 mt-1">Necessário: {results.reactiveCorrection.toFixed(1)} kVAr</p>
            </div>
            <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
              <p className="text-sm text-gray-600 font-medium">Redução de Corrente</p>
              <p className="text-lg font-bold text-gray-700">
                {results.currentBefore.toFixed(1)} A → {results.currentAfter.toFixed(1)} A
              </p>
              <p className="text-xs text-gray-500 mt-1">Redução: {((results.currentBefore - results.currentAfter) / results.currentBefore * 100).toFixed(1)}%</p>
            </div>
          </div>

          {/* Indicador de Status */}
          <div className={`flex items-center gap-3 p-4 rounded-lg ${
            results.currentPF >= fpLimits.reference ? 'bg-green-50 text-green-700 border border-green-200' :
            results.currentPF >= fpLimits.minimum ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
            'bg-red-50 text-red-700 border border-red-200'
          }`}>
            {results.currentPF >= fpLimits.reference ? (
              <>
                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Fator de Potência Adequado</p>
                  <p className="text-sm">FP acima de 0,95 - Sem risco de multas por reativo excedente.</p>
                </div>
              </>
            ) : results.currentPF >= fpLimits.minimum ? (
              <>
                <AlertTriangle className="w-6 h-6 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Atenção - FP Baixo</p>
                  <p className="text-sm">FP entre 0,92 e 0,95 - Recomenda-se correção para evitar multas.</p>
                </div>
              </>
            ) : (
              <>
                <AlertTriangle className="w-6 h-6 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Crítico - FP Abaixo do Mínimo</p>
                  <p className="text-sm">FP abaixo de 0,92 - Multas por reativo excedente estão sendo aplicadas.</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Análise Econômica */}
        <div className="bg-green-50 rounded-lg p-4 space-y-4 border border-green-200">
          <h3 className="flex items-center gap-2 text-green-800 font-semibold">
            <DollarSign className="w-4 h-4" />
            Análise Econômica
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Multa Mensal (Reativo)</p>
              <p className="text-xl font-bold text-red-600">R$ {results.monthlyPenalty.toFixed(2)}</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Economia em Perdas</p>
              <p className="text-xl font-bold text-green-600">R$ {results.estimatedLossSavings.toFixed(2)}/mês</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Economia Mensal Total</p>
              <p className="text-xl font-bold text-green-700">R$ {results.monthlySavings.toFixed(2)}</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Economia Anual</p>
              <p className="text-xl font-bold text-green-700">R$ {results.annualSavings.toFixed(2)}</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Investimento Estimado</p>
              <p className="text-xl font-bold text-gray-700">R$ {results.totalCapacitorCost.toFixed(2)}</p>
              <p className="text-xs text-gray-400">Capacitor + Instalação</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Redução de Perdas</p>
              <p className="text-xl font-bold text-gray-700">{results.lossReduction.toFixed(1)}%</p>
            </div>
            <div className="bg-green-100 rounded-lg p-3 border border-green-200">
              <p className="text-xs text-green-600">Payback</p>
              <p className="text-xl font-bold text-green-700">{results.paybackMonths} meses</p>
              <p className="text-xs text-green-600">{(results.paybackMonths / 12).toFixed(1)} anos</p>
            </div>
          </div>
        </div>

        {/* Tipo de Compensação */}
        <div className="bg-white rounded-lg p-4 border space-y-3">
          <h3 className="flex items-center gap-2 text-gray-700 font-medium">
            <Zap className="w-4 h-4" />
            Tipo de Compensação Selecionado
          </h3>
          {(() => {
            const comp = compensationTypes.find(t => t.value === compensationType);
            return (
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium text-gray-700">{comp?.label}</p>
                  <p className="text-gray-600">{comp?.description}</p>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-green-600 font-medium">✓ Vantagens:</p>
                    <p className="text-xs text-gray-600">{comp?.advantages}</p>
                  </div>
                  <div>
                    <p className="text-orange-600 font-medium">⚠ Considerações:</p>
                    <p className="text-xs text-gray-600">{comp?.disadvantages}</p>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Triângulo de Potência */}
        <div className="bg-gray-50 rounded-lg p-4 border space-y-3">
          <p className="font-medium text-gray-700">Triângulo de Potência</p>
          <div className="flex items-center justify-center">
            <div className="relative w-64 h-48">
              {/* Base - P */}
              <div className="absolute bottom-4 left-8 right-8 h-0.5 bg-blue-500"></div>
              {/* Altura - Q */}
              <div className="absolute bottom-4 right-8 w-0.5 bg-red-500" style={{ height: '120px' }}></div>
              {/* Hipotenusa - S */}
              <div 
                className="absolute bottom-4 right-8 w-0.5 bg-purple-500 origin-bottom"
                style={{ 
                  height: `${Math.sqrt(Math.pow(200, 2) + Math.pow(120, 2))}px`,
                  transform: `rotate(-${Math.atan2(120, 200) * (180 / Math.PI)}deg)`
                }}
              ></div>
              {/* Labels */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 text-blue-600 font-medium text-sm">
                P = {activePower} kW
              </div>
              <div className="absolute top-1/2 right-0 text-red-600 font-medium text-sm">
                Q = {reactivePower} kVAr
              </div>
              <div className="absolute top-8 left-8 text-purple-600 font-medium text-sm">
                S = {results.apparentPower.toFixed(1)} kVA
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-center">
            Ângulo φ = {results.currentPFAngle.toFixed(1)}° | cos φ = {results.currentPF.toFixed(3)}
          </p>
        </div>

        {/* Informações Técnicas */}
        <div className="bg-blue-50 rounded-lg p-4 space-y-3 border border-blue-200">
          <h3 className="flex items-center gap-2 text-blue-800 font-semibold">
            <BookOpen className="w-4 h-4" />
            Referências Normativas
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-blue-700">
            <div>
              <p className="font-medium mb-1">ANEEL PRODIST Módulo 8:</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>FP mínimo: 0,92 (capacitivo ou indutivo)</li>
                <li>Faturamento de reativo excedente</li>
                <li>Tarifa de ultrapassagem aplicada</li>
              </ul>
            </div>
            <div>
              <p className="font-medium mb-1">NBR 5410 - Recomendações:</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>FP de referência: 0,95</li>
                <li>Dimensionamento de capacitores</li>
                <li>Proteção contra harmônicas</li>
              </ul>
            </div>
          </div>
        </div>

        <Button onClick={handlePrint} className="w-full bg-purple-600 hover:bg-purple-700">
          <Printer className="w-4 h-4 mr-2" /> Imprimir Resultado
        </Button>
      </CardContent>
    </Card>
  );
}
