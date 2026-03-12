'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Box, Printer, Calculator, Info, BookOpen, Zap, TrendingUp, Gauge, RotateCcw } from 'lucide-react';
import { printCalculation } from './print-utils';

// Potências padrão de transformadores (kVA)
const standardPowers = [
  15, 25, 30, 45, 75, 112.5, 150, 225, 300, 500, 750, 1000, 1500, 2000, 2500, 3000, 5000, 7500, 10000
];

// Tensões primárias disponíveis (V)
const primaryVoltages = [
  { value: '220', label: '220 V', level: 'baixa' },
  { value: '380', label: '380 V', level: 'baixa' },
  { value: '440', label: '440 V', level: 'baixa' },
  { value: '480', label: '480 V', level: 'baixa' },
  { value: '690', label: '690 V', level: 'baixa' },
  { value: '2400', label: '2,4 kV', level: 'media' },
  { value: '4160', label: '4,16 kV', level: 'media' },
  { value: '7200', label: '7,2 kV', level: 'media' },
  { value: '12470', label: '12,47 kV', level: 'media' },
  { value: '13800', label: '13,8 kV', level: 'media' },
  { value: '23000', label: '23 kV', level: 'media' },
  { value: '34500', label: '34,5 kV', level: 'media' },
  { value: '69000', label: '69 kV', level: 'media' },
];

// Tensões secundárias disponíveis (V)
const secondaryVoltages = [
  { value: '127', label: '127/220 V', connection: 'Y' },
  { value: '220', label: '220 V', connection: 'Y/Δ' },
  { value: '380', label: '220/380 V', connection: 'Y' },
  { value: '440', label: '440 V', connection: 'Y/Δ' },
  { value: '480', label: '480 V', connection: 'Y/Δ' },
  { value: '690', label: '400/690 V', connection: 'Y' },
];

// Tipos de transformador
const transformerTypes = [
  { 
    value: 'seco', 
    label: 'Transformador a Seco', 
    efficiency: 0.98, 
    noLoadLoss: 0.005, 
    loadLoss: 0.012,
    maxTemp: 155,
    description: 'Isolamento em resina epóxi, instalação interna',
    applications: 'Prédios, hospitais, shopping centers'
  },
  { 
    value: 'oleo', 
    label: 'Transformador a Óleo', 
    efficiency: 0.985, 
    noLoadLoss: 0.004, 
    loadLoss: 0.010,
    maxTemp: 105,
    description: 'Isolamento líquido, instalação externa ou abrigada',
    applications: 'Indústrias, subestações ao tempo'
  },
  { 
    value: 'seco_cast', 
    label: 'Transformador Seco (Cast Resin)', 
    efficiency: 0.982, 
    noLoadLoss: 0.006, 
    loadLoss: 0.011,
    maxTemp: 180,
    description: 'Bobinas encapsuladas em resina, alta segurança',
    applications: 'Locais com requisitos de segurança elevados'
  },
];

// Impedância típica por potência (%)
const impedanceByPower: Record<number, number> = {
  15: 3.5, 25: 3.5, 30: 3.5, 45: 4.0, 75: 4.0,
  112.5: 4.5, 150: 4.5, 225: 5.0, 300: 5.0, 500: 5.5,
  750: 5.5, 1000: 6.0, 1500: 6.0, 2000: 6.5, 2500: 6.5,
  3000: 7.0, 5000: 7.5, 7500: 8.0, 10000: 8.5
};

// Perdas em vazio típicas (W) - NBR 5356
const noLoadLossByPower: Record<number, number> = {
  15: 120, 25: 150, 30: 180, 45: 220, 75: 300,
  112.5: 380, 150: 450, 225: 550, 300: 650, 500: 900,
  750: 1200, 1000: 1500, 1500: 2000, 2000: 2500, 2500: 3000,
  3000: 3500, 5000: 5500, 7500: 7500, 10000: 9500
};

// Perdas em carga típicas (W) - NBR 5356
const loadLossByPower: Record<number, number> = {
  15: 400, 25: 600, 30: 750, 45: 1000, 75: 1500,
  112.5: 1900, 150: 2300, 225: 3100, 300: 3800, 500: 5800,
  750: 7800, 1000: 9500, 1500: 13000, 2000: 16000, 2500: 19000,
  3000: 22000, 5000: 32000, 7500: 42000, 10000: 52000
};

// Fatores de potência para cálculo
const powerFactorOptions = [
  { value: '0.85', label: '0,85 - Típico industrial' },
  { value: '0.92', label: '0,92 - Comercial' },
  { value: '0.95', label: '0,95 - Corrigido' },
  { value: '1.00', label: '1,00 - Unitário' },
];

export default function TransformerCalculator() {
  const [power, setPower] = useState('75');
  const [primaryVoltage, setPrimaryVoltage] = useState('13800');
  const [secondaryVoltage, setSecondaryVoltage] = useState('380');
  const [transformerType, setTransformerType] = useState('seco');
  const [loadFactor, setLoadFactor] = useState('0.75');
  const [powerFactor, setPowerFactor] = useState('0.92');

  const clearAll = () => {
    setPower('75');
    setPrimaryVoltage('13800');
    setSecondaryVoltage('380');
    setTransformerType('seco');
    setLoadFactor('0.75');
    setPowerFactor('0.92');
  };

  const results = useMemo(() => {
    const S = parseFloat(power) || 75;
    const V1 = parseFloat(primaryVoltage) || 13800;
    const V2 = parseFloat(secondaryVoltage) || 380;
    const LF = parseFloat(loadFactor) || 0.75;
    const PF = parseFloat(powerFactor) || 0.92;
    const typeInfo = transformerTypes.find(t => t.value === transformerType) || transformerTypes[0];

    // Correntes nominais
    const I1 = (S * 1000) / (Math.sqrt(3) * V1);
    const I2 = (S * 1000) / (Math.sqrt(3) * V2);

    // Relação de transformação
    const ratio = V1 / V2;

    // Impedância
    const Z = impedanceByPower[S] || 5.5;

    // Corrente de curto-circuito secundária (kA)
    const Icc2 = (I2 * 100) / Z / 1000;

    // Perdas
    const P0 = noLoadLossByPower[S] || 500;
    const Pk = loadLossByPower[S] || 1500;
    
    // Perdas totais para o fator de carga
    const totalLosses = P0 + (Pk * LF * LF);
    
    // Rendimento
    const output = S * LF * PF;
    const efficiency = (output * 1000) / (output * 1000 + totalLosses) * 100;

    // Regulação de tensão (aproximada)
    const regulation = (Pk * LF * LF) / (S * 1000) * 100;

    // Energia perdida anual (kWh)
    const annualLosses = (P0 * 8760 + Pk * LF * LF * 8760) / 1000;

    // Custo das perdas (R$ 0,65/kWh)
    const energyCost = 0.65;
    const annualLossCost = annualLosses * energyCost;

    // Vida útil estimada
    const lifespan = transformerType === 'oleo' ? 30 : 25;

    // Dimensões aproximadas (m)
    const dimensions = {
      length: 0.8 + (S / 500),
      width: 0.6 + (S / 700),
      height: 0.9 + (S / 400)
    };

    // Peso aproximado (kg)
    const weight = transformerType === 'oleo' ? S * 12 : S * 8;

    // Nível de ruído típico (dB)
    const noiseLevel = 50 + Math.log10(S / 100) * 10;

    // Verificações
    const primaryVoltageInfo = primaryVoltages.find(v => v.value === primaryVoltage);
    const secondaryVoltageInfo = secondaryVoltages.find(v => v.value === secondaryVoltage);
    
    // Tensão de isolamento primário
    const primaryInsulation = primaryVoltageInfo?.level === 'media' ? 
      Math.ceil(parseFloat(primaryVoltage) / 1000) + 15 : // kV + margem
      1.2; // kV para baixa tensão

    return { 
      primaryCurrent: I1, 
      secondaryCurrent: I2, 
      turnRatio: ratio,
      impedance: Z,
      shortCircuitCurrent: Icc2,
      noLoadLoss: P0,
      loadLoss: Pk,
      totalLosses,
      efficiency,
      regulation,
      annualLosses,
      annualLossCost,
      typeInfo,
      lifespan,
      dimensions,
      weight,
      noiseLevel,
      primaryInsulation,
      primaryVoltageInfo,
      secondaryVoltageInfo
    };
  }, [power, primaryVoltage, secondaryVoltage, transformerType, loadFactor, powerFactor]);

  const handlePrint = () => {
    printCalculation('Calculadora de Transformadores - NBR 5356:2007',
      [
        { label: 'Potência', value: `${power} kVA` },
        { label: 'Tensão Primária', value: `${primaryVoltage} V` },
        { label: 'Tensão Secundária', value: `${secondaryVoltage} V` },
        { label: 'Tipo', value: results.typeInfo.label },
        { label: 'Fator de Carga', value: loadFactor },
        { label: 'Fator de Potência', value: powerFactor },
      ],
      [
        { label: 'Corrente Primária', value: `${results.primaryCurrent.toFixed(2)} A` },
        { label: 'Corrente Secundária', value: `${results.secondaryCurrent.toFixed(2)} A`, highlight: true },
        { label: 'Relação de Transformação', value: `${results.turnRatio.toFixed(2)}:1` },
        { label: 'Impedância', value: `${results.impedance}%` },
        { label: 'Corrente de Curto-Circuito', value: `${results.shortCircuitCurrent.toFixed(2)} kA` },
        { label: 'Perdas em Vazio', value: `${results.noLoadLoss} W` },
        { label: 'Perdas em Carga', value: `${results.loadLoss} W` },
        { label: 'Perdas Totais', value: `${results.totalLosses.toFixed(0)} W` },
        { label: 'Rendimento', value: `${results.efficiency.toFixed(2)}%`, highlight: true },
        { label: 'Regulação de Tensão', value: `${results.regulation.toFixed(2)}%` },
        { label: 'Perdas Anuais', value: `${results.annualLosses.toFixed(0)} kWh` },
        { label: 'Custo Anual das Perdas', value: `R$ ${results.annualLossCost.toFixed(2)}` },
      ]
    );
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Box className="w-5 h-5" />
            Calculadora de Transformadores
          </CardTitle>
          <div className="flex gap-2">
            <span className="bg-white/20 px-2 py-1 rounded text-xs font-medium">NBR 5356:2007</span>
            <span className="bg-white/20 px-2 py-1 rounded text-xs font-medium">NBR 5440</span>
          </div>
        </div>
        <p className="text-indigo-100 text-sm">Dimensionamento e análise de transformadores de distribuição</p>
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
              <Label>Potência (kVA)</Label>
              <Select value={power} onValueChange={setPower}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent className="max-h-60">
                  {standardPowers.map((p) => (
                    <SelectItem key={p} value={p.toString()}>{p} kVA</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Tensão Primária</Label>
              <Select value={primaryVoltage} onValueChange={setPrimaryVoltage}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent className="max-h-60">
                  <div className="px-2 py-1.5 text-xs font-semibold text-gray-500">BAIXA TENSÃO</div>
                  {primaryVoltages.filter(v => v.level === 'baixa').map((v) => (
                    <SelectItem key={v.value} value={v.value}>{v.label}</SelectItem>
                  ))}
                  <div className="px-2 py-1.5 text-xs font-semibold text-gray-500">MÉDIA TENSÃO</div>
                  {primaryVoltages.filter(v => v.level === 'media').map((v) => (
                    <SelectItem key={v.value} value={v.value}>{v.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Tensão Secundária</Label>
              <Select value={secondaryVoltage} onValueChange={setSecondaryVoltage}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {secondaryVoltages.map((v) => (
                    <SelectItem key={v.value} value={v.value}>{v.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Tipo de Transformador</Label>
              <Select value={transformerType} onValueChange={setTransformerType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {transformerTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500">{results.typeInfo.description}</p>
            </div>
            <div className="space-y-2">
              <Label>Fator de Carga</Label>
              <Select value={loadFactor} onValueChange={setLoadFactor}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="0.25">25% - Carga leve</SelectItem>
                  <SelectItem value="0.50">50% - Carga moderada</SelectItem>
                  <SelectItem value="0.75">75% - Carga típica</SelectItem>
                  <SelectItem value="0.90">90% - Carga elevada</SelectItem>
                  <SelectItem value="1.00">100% - Carga plena</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Fator de Potência</Label>
              <Select value={powerFactor} onValueChange={setPowerFactor}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {powerFactorOptions.map((pf) => (
                    <SelectItem key={pf.value} value={pf.value}>{pf.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Resultados */}
        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
          <h3 className="flex items-center gap-2 text-gray-700 font-semibold">
            <Calculator className="w-4 h-4" /> Resultados do Cálculo
          </h3>

          {/* Correntes e Relação */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Corrente Primária</p>
              <p className="text-xl font-bold">{results.primaryCurrent.toFixed(2)} A</p>
              <p className="text-xs text-gray-400">{primaryVoltage} V</p>
            </div>
            <div className="bg-indigo-100 rounded-lg p-3 border-2 border-indigo-300">
              <p className="text-xs text-indigo-600">Corrente Secundária</p>
              <p className="text-xl font-bold text-indigo-700">{results.secondaryCurrent.toFixed(2)} A</p>
              <p className="text-xs text-indigo-600">{secondaryVoltage} V</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Relação de Transformação</p>
              <p className="text-xl font-bold">{results.turnRatio.toFixed(2)}:1</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Impedância</p>
              <p className="text-xl font-bold">{results.impedance}%</p>
            </div>
          </div>

          {/* Perdas e Rendimento */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Perdas em Vazio (P₀)</p>
              <p className="text-xl font-bold">{results.noLoadLoss} W</p>
              <p className="text-xs text-gray-400">Perdas no núcleo</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Perdas em Carga (Pk)</p>
              <p className="text-xl font-bold">{results.loadLoss} W</p>
              <p className="text-xs text-gray-400">Perdas no cobre</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Perdas Totais</p>
              <p className="text-xl font-bold">{results.totalLosses.toFixed(0)} W</p>
              <p className="text-xs text-gray-400">No fator de carga</p>
            </div>
            <div className="bg-green-100 rounded-lg p-3 border-2 border-green-300">
              <p className="text-xs text-green-600">Rendimento</p>
              <p className="text-xl font-bold text-green-700">{results.efficiency.toFixed(2)}%</p>
            </div>
          </div>

          {/* Curto-Circuito e Regulação */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-4 border">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-orange-500" />
                <p className="font-medium text-gray-700">Corrente de Curto-Circuito</p>
              </div>
              <p className="text-3xl font-bold text-gray-800">{results.shortCircuitCurrent.toFixed(2)} kA</p>
              <p className="text-xs text-gray-500 mt-1">Icc = In × 100 / Z%</p>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <div className="flex items-center gap-2 mb-2">
                <Gauge className="w-4 h-4 text-blue-500" />
                <p className="font-medium text-gray-700">Regulação de Tensão</p>
              </div>
              <p className="text-3xl font-bold text-gray-800">{results.regulation.toFixed(2)}%</p>
              <p className="text-xs text-gray-500 mt-1">Variação da tensão secundária com a carga</p>
            </div>
          </div>

          {/* Custos */}
          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-red-600" />
              <p className="font-medium text-red-800">Análise Econômica das Perdas</p>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600">Perdas Anuais</p>
                <p className="text-xl font-bold text-gray-800">{results.annualLosses.toFixed(0)} kWh</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Custo Anual das Perdas</p>
                <p className="text-xl font-bold text-red-600">R$ {results.annualLossCost.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Custo em 20 anos</p>
                <p className="text-xl font-bold text-red-700">R$ {(results.annualLossCost * 20).toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Características Físicas */}
        <div className="bg-white rounded-lg p-4 border space-y-3">
          <p className="font-medium text-gray-700">Características Físicas Estimadas</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Comprimento</p>
              <p className="font-semibold">{results.dimensions.length.toFixed(2)} m</p>
            </div>
            <div>
              <p className="text-gray-500">Largura</p>
              <p className="font-semibold">{results.dimensions.width.toFixed(2)} m</p>
            </div>
            <div>
              <p className="text-gray-500">Altura</p>
              <p className="font-semibold">{results.dimensions.height.toFixed(2)} m</p>
            </div>
            <div>
              <p className="text-gray-500">Peso Estimado</p>
              <p className="font-semibold">{results.weight.toFixed(0)} kg</p>
            </div>
            <div>
              <p className="text-gray-500">Nível de Ruído</p>
              <p className="font-semibold">{results.noiseLevel.toFixed(0)} dB</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 text-sm pt-2 border-t">
            <div>
              <p className="text-gray-500">Tensão de Isolamento Primário</p>
              <p className="font-semibold">{results.primaryInsulation} kV</p>
            </div>
            <div>
              <p className="text-gray-500">Temperatura Máxima</p>
              <p className="font-semibold">{results.typeInfo.maxTemp}°C</p>
            </div>
            <div>
              <p className="text-gray-500">Vida Útil Estimada</p>
              <p className="font-semibold">{results.lifespan} anos</p>
            </div>
          </div>
        </div>

        {/* Tipo de Transformador */}
        <div className="bg-white rounded-lg p-4 border space-y-3">
          <p className="font-medium text-gray-700">Tipo de Transformador Selecionado</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="font-semibold text-indigo-600">{results.typeInfo.label}</p>
              <p className="text-sm text-gray-600">{results.typeInfo.description}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">Aplicações Típicas:</p>
              <p className="text-sm text-gray-600">{results.typeInfo.applications}</p>
            </div>
          </div>
        </div>

        {/* Informações Técnicas NBR */}
        <div className="bg-blue-50 rounded-lg p-4 space-y-3 border border-blue-200">
          <h3 className="flex items-center gap-2 text-blue-800 font-semibold">
            <BookOpen className="w-4 h-4" />
            Referências Normativas - NBR 5356:2007
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-blue-700">
            <div>
              <p className="font-medium mb-1">Perdas Máximas Permitidas:</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>Potências até 100 kVA: P₀ + Pk ≤ 2,5% Sn</li>
                <li>101 a 630 kVA: P₀ + Pk ≤ 2,2% Sn</li>
                <li>631 a 2500 kVA: P₀ + Pk ≤ 2,0% Sn</li>
              </ul>
            </div>
            <div>
              <p className="font-medium mb-1">Impedância Típica:</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>Até 630 kVA: 4,0 a 6,0%</li>
                <li>631 a 2500 kVA: 5,5 a 7,0%</li>
                <li>Acima de 2500 kVA: 7,0 a 10,0%</li>
              </ul>
            </div>
          </div>
        </div>

        <Button onClick={handlePrint} className="w-full bg-indigo-600 hover:bg-indigo-700">
          <Printer className="w-4 h-4 mr-2" /> Imprimir Resultado
        </Button>
      </CardContent>
    </Card>
  );
}
