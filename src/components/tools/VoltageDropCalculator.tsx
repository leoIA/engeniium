'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TrendingDown, Printer, Calculator, AlertCircle, CheckCircle, Info, BookOpen, AlertTriangle, RotateCcw } from 'lucide-react';
import { printCalculation } from './print-utils';

// Resistência dos condutores de cobre a 70°C (Ω/km) - NBR 5410 Tabela 36
const conductorResistances: Record<number, number> = {
  1.5: 12.1, 2.5: 7.41, 4: 4.61, 6: 3.08, 10: 1.83, 16: 1.15,
  25: 0.727, 35: 0.524, 50: 0.387, 70: 0.268, 95: 0.193,
  120: 0.153, 150: 0.124, 185: 0.0991, 240: 0.0754, 300: 0.0601,
};

// Reatância indutiva típica (Ω/km) para cabos em eletrodutos
const conductorReactances: Record<number, number> = {
  1.5: 0.115, 2.5: 0.110, 4: 0.105, 6: 0.100, 10: 0.095, 16: 0.090,
  25: 0.085, 35: 0.080, 50: 0.080, 70: 0.078, 95: 0.076,
  120: 0.075, 150: 0.074, 185: 0.073, 240: 0.072, 300: 0.071,
};

// Tipos de instalação
const installationTypes = [
  { value: 'eletroduto', label: 'Eletroduto', reactanceFactor: 1.0, description: 'Cabos em eletrodutos de PVC ou metálico' },
  { value: 'bandeja', label: 'Bandeja/Leito', reactanceFactor: 1.15, description: 'Cabos em bandejas ou leitos' },
  { value: 'subterraneo', label: 'Subterrâneo', reactanceFactor: 0.90, description: 'Cabos diretamente enterrados' },
  { value: 'aereo', label: 'Aéreo', reactanceFactor: 1.30, description: 'Cabos em linhas aéreas' },
];

// Tipos de condutor
const conductorTypes = [
  { value: 'cobre', label: 'Cobre', factor: 1.0 },
  { value: 'aluminio', label: 'Alumínio', factor: 1.6 },
];

// Limites de queda de tensão conforme NBR 5410
const voltageDropLimits = {
  lighting: { limit: 4, label: 'Iluminação', description: 'Circuitos de iluminação' },
  power: { limit: 4, label: 'Força', description: 'Circuitos de força' },
  combined: { limit: 7, label: 'Instalação Completa', description: 'Do ponto de entrega até a carga' },
};

export default function VoltageDropCalculator() {
  const [power, setPower] = useState('5000');
  const [voltage, setVoltage] = useState('220');
  const [length, setLength] = useState('50');
  const [section, setSection] = useState('6');
  const [systemType, setSystemType] = useState('trifasico');
  const [powerFactor, setPowerFactor] = useState('0.92');
  const [installationType, setInstallationType] = useState('eletroduto');
  const [conductorType, setConductorType] = useState('cobre');
  const [circuitType, setCircuitType] = useState('power');

  const clearAll = () => {
    setPower('5000');
    setVoltage('220');
    setLength('50');
    setSection('6');
    setSystemType('trifasico');
    setPowerFactor('0.92');
    setInstallationType('eletroduto');
    setConductorType('cobre');
    setCircuitType('power');
  };

  const results = useMemo(() => {
    const P = parseFloat(power) || 0;
    const V = parseFloat(voltage) || 220;
    const L = parseFloat(length) || 0;
    const S = parseFloat(section) || 6;
    const fp = parseFloat(powerFactor) || 0.92;
    const conductorInfo = conductorTypes.find(c => c.value === conductorType) || { factor: 1.0 };
    const installInfo = installationTypes.find(i => i.value === installationType) || { reactanceFactor: 1.0 };

    // Resistência e reatância do condutor
    let R = (conductorResistances[S] || 3.08) * conductorInfo.factor;
    let X = (conductorReactances[S] || 0.1) * installInfo.reactanceFactor;

    // Cálculo da corrente
    let I = systemType === 'trifasico' 
      ? P / (Math.sqrt(3) * V * fp) 
      : P / (V * fp);

    // Seno do ângulo do fator de potência
    const senPhi = Math.sqrt(1 - fp * fp);

    // Queda de tensão usando método vetorial (mais preciso)
    // ΔV = √3 × L × I × (R×cosφ + X×senφ) para trifásico
    let deltaV: number;
    if (systemType === 'trifasico') {
      deltaV = (Math.sqrt(3) * L * I * (R * fp + X * senPhi)) / 1000;
    } else {
      deltaV = (2 * L * I * (R * fp + X * senPhi)) / 1000;
    }

    // Queda de tensão em percentual
    const deltaVPercent = (deltaV / V) * 100;

    // Tensão final
    const finalVoltage = V - deltaV;

    // Verificar conformidade
    const limitInfo = voltageDropLimits[circuitType as keyof typeof voltageDropLimits];
    const isCompliant = deltaVPercent <= limitInfo.limit;

    // Calcular seção recomendada se não conforme
    let recommendedSection = S;
    if (!isCompliant) {
      const sections = Object.keys(conductorResistances).map(Number).sort((a, b) => a - b);
      for (const s of sections) {
        const newR = (conductorResistances[s] || 3.08) * conductorInfo.factor;
        const newX = (conductorReactances[s] || 0.1) * installInfo.reactanceFactor;
        let newDeltaV: number;
        if (systemType === 'trifasico') {
          newDeltaV = (Math.sqrt(3) * L * I * (newR * fp + newX * senPhi)) / 1000;
        } else {
          newDeltaV = (2 * L * I * (newR * fp + newX * senPhi)) / 1000;
        }
        if ((newDeltaV / V) * 100 <= limitInfo.limit) {
          recommendedSection = s;
          break;
        }
      }
    }

    // Potência perdida na linha
    const powerLoss = 3 * I * I * R * (L / 1000) * (systemType === 'trifasico' ? 1 : 0.5);

    // Rendimento da linha
    const efficiency = ((P - powerLoss) / P) * 100;

    return { 
      current: I, 
      resistance: R, 
      reactance: X,
      voltageDrop: deltaV, 
      voltageDropPercent: deltaVPercent, 
      finalVoltage, 
      isCompliant,
      limit: limitInfo.limit,
      recommendedSection,
      powerLoss,
      efficiency,
      conductorInfo,
      installInfo
    };
  }, [power, voltage, length, section, systemType, powerFactor, installationType, conductorType, circuitType]);

  const handlePrint = () => {
    printCalculation('Calculadora de Queda de Tensão - NBR 5410:2004',
      [
        { label: 'Potência', value: `${power} W` },
        { label: 'Tensão Nominal', value: `${voltage} V` },
        { label: 'Comprimento', value: `${length} m` },
        { label: 'Seção do Condutor', value: `${section} mm²` },
        { label: 'Sistema', value: systemType === 'trifasico' ? 'Trifásico' : 'Monofásico' },
        { label: 'Fator de Potência', value: powerFactor },
        { label: 'Tipo de Instalação', value: installationTypes.find(i => i.value === installationType)?.label || '' },
        { label: 'Material do Condutor', value: conductorTypes.find(c => c.value === conductorType)?.label || '' },
      ],
      [
        { label: 'Corrente de Carga', value: `${results.current.toFixed(2)} A` },
        { label: 'Resistência do Condutor', value: `${results.resistance.toFixed(4)} Ω/km` },
        { label: 'Reatância do Condutor', value: `${results.reactance.toFixed(4)} Ω/km` },
        { label: 'Queda de Tensão (V)', value: `${results.voltageDrop.toFixed(2)} V` },
        { label: 'Queda de Tensão (%)', value: `${results.voltageDropPercent.toFixed(2)} %`, highlight: true },
        { label: 'Tensão Final', value: `${results.finalVoltage.toFixed(2)} V` },
        { label: 'Perda de Potência', value: `${results.powerLoss.toFixed(2)} W` },
        { label: 'Rendimento', value: `${results.efficiency.toFixed(2)} %` },
        { label: 'Conformidade NBR 5410', value: results.isCompliant ? 'CONFORME' : 'NÃO CONFORME' },
        !results.isCompliant ? { label: 'Seção Recomendada', value: `${results.recommendedSection} mm²` } : { label: '', value: '' },
      ]
    );
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <TrendingDown className="w-5 h-5" />
            Calculadora de Queda de Tensão
          </CardTitle>
          <span className="bg-white/20 px-2 py-1 rounded text-xs font-medium">NBR 5410:2004</span>
        </div>
        <p className="text-orange-100 text-sm">Verificação e dimensionamento de condutores</p>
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
              <Label>Potência (W)</Label>
              <Input type="number" value={power} onChange={(e) => setPower(e.target.value)} placeholder="Ex: 5000" />
            </div>
            <div className="space-y-2">
              <Label>Tensão (V)</Label>
              <Select value={voltage} onValueChange={setVoltage}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="127">127 V</SelectItem>
                  <SelectItem value="220">220 V</SelectItem>
                  <SelectItem value="380">380 V</SelectItem>
                  <SelectItem value="440">440 V</SelectItem>
                  <SelectItem value="480">480 V</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Comprimento (m)</Label>
              <Input type="number" value={length} onChange={(e) => setLength(e.target.value)} placeholder="Ex: 50" />
              <p className="text-xs text-gray-500">Distância total do circuito</p>
            </div>
            <div className="space-y-2">
              <Label>Seção do Condutor (mm²)</Label>
              <Select value={section} onValueChange={setSection}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.keys(conductorResistances).map((s) => (
                    <SelectItem key={s} value={s}>{s} mm²</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Sistema Elétrico</Label>
              <Select value={systemType} onValueChange={setSystemType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="monofasico">Monofásico (2 condutores)</SelectItem>
                  <SelectItem value="trifasico">Trifásico (3/4 condutores)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Fator de Potência</Label>
              <Input type="number" step="0.01" min="0" max="1" value={powerFactor} onChange={(e) => setPowerFactor(e.target.value)} />
              <p className="text-xs text-gray-500">cos φ da carga</p>
            </div>
            <div className="space-y-2">
              <Label>Tipo de Instalação</Label>
              <Select value={installationType} onValueChange={setInstallationType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {installationTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500">{results.installInfo?.description}</p>
            </div>
            <div className="space-y-2">
              <Label>Material do Condutor</Label>
              <Select value={conductorType} onValueChange={setConductorType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {conductorTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Tipo de Circuito</Label>
              <Select value={circuitType} onValueChange={setCircuitType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="lighting">Iluminação (limite 4%)</SelectItem>
                  <SelectItem value="power">Força (limite 4%)</SelectItem>
                  <SelectItem value="combined">Instalação completa (limite 7%)</SelectItem>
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

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Corrente de Carga</p>
              <p className="text-xl font-bold">{results.current.toFixed(2)} A</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Resistência</p>
              <p className="text-xl font-bold">{results.resistance.toFixed(4)} Ω/km</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Reatância</p>
              <p className="text-xl font-bold">{results.reactance.toFixed(4)} Ω/km</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Tensão Final</p>
              <p className="text-xl font-bold">{results.finalVoltage.toFixed(2)} V</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className={`rounded-lg p-4 border-2 ${results.isCompliant ? 'bg-orange-100 border-orange-300' : 'bg-red-100 border-red-300'}`}>
              <p className={`text-sm font-medium ${results.isCompliant ? 'text-orange-600' : 'text-red-600'}`}>Queda de Tensão</p>
              <p className={`text-3xl font-bold ${results.isCompliant ? 'text-orange-700' : 'text-red-700'}`}>
                {results.voltageDropPercent.toFixed(2)}%
              </p>
              <p className="text-xs mt-1">{results.voltageDrop.toFixed(2)} V | Limite: {results.limit}%</p>
            </div>
            <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
              <p className="text-sm font-medium text-gray-600">Perdas na Linha</p>
              <p className="text-3xl font-bold text-gray-700">{results.powerLoss.toFixed(1)} W</p>
              <p className="text-xs mt-1">Rendimento: {results.efficiency.toFixed(2)}%</p>
            </div>
          </div>

          {/* Indicador de Conformidade */}
          <div className={`flex items-center gap-3 p-4 rounded-lg ${results.isCompliant ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
            {results.isCompliant ? (
              <>
                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Conforme NBR 5410:2004</p>
                  <p className="text-sm">Queda de tensão dentro do limite de {results.limit}% estabelecido pela norma.</p>
                </div>
              </>
            ) : (
              <>
                <AlertCircle className="w-6 h-6 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Não Conforme - Ação Necessária</p>
                  <p className="text-sm">Aumentar seção para {results.recommendedSection} mm² ou reduzir comprimento do circuito.</p>
                </div>
              </>
            )}
          </div>

          {/* Recomendação se não conforme */}
          {!results.isCompliant && (
            <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
              <div className="flex items-center gap-2 text-yellow-800 font-medium mb-2">
                <AlertTriangle className="w-5 h-5" />
                Recomendação de Correção
              </div>
              <p className="text-sm text-yellow-700">
                Para atender ao limite de {results.limit}% da NBR 5410, recomenda-se utilizar condutor de 
                <strong className="text-yellow-900"> {results.recommendedSection} mm²</strong> no lugar do 
                condutor de {section} mm² atualmente especificado.
              </p>
            </div>
          )}
        </div>

        {/* Fórmula Utilizada */}
        <div className="bg-white rounded-lg p-4 border space-y-3">
          <p className="font-medium text-gray-700">Fórmula Utilizada (Método Vetorial)</p>
          <div className="bg-gray-50 p-3 rounded font-mono text-sm">
            <p className="text-gray-700">
              <strong>Trifásico:</strong> ΔV = √3 × L × I × (R×cosφ + X×senφ) / 1000
            </p>
            <p className="text-gray-700 mt-1">
              <strong>Monofásico:</strong> ΔV = 2 × L × I × (R×cosφ + X×senφ) / 1000
            </p>
          </div>
          <p className="text-xs text-gray-500">
            Onde: L = comprimento (m), I = corrente (A), R = resistência (Ω/km), X = reatância (Ω/km)
          </p>
        </div>

        {/* Informações Técnicas NBR */}
        <div className="bg-blue-50 rounded-lg p-4 space-y-3 border border-blue-200">
          <h3 className="flex items-center gap-2 text-blue-800 font-semibold">
            <BookOpen className="w-4 h-4" />
            Limites de Queda de Tensão - NBR 5410:2004
          </h3>
          <div className="grid sm:grid-cols-3 gap-4 text-sm">
            <div className="bg-white rounded p-3">
              <p className="font-medium text-blue-700">Iluminação</p>
              <p className="text-2xl font-bold text-blue-800">4%</p>
              <p className="text-xs text-gray-600">Circuitos terminais de iluminação</p>
            </div>
            <div className="bg-white rounded p-3">
              <p className="font-medium text-blue-700">Força</p>
              <p className="text-2xl font-bold text-blue-800">4%</p>
              <p className="text-xs text-gray-600">Circuitos terminais de força</p>
            </div>
            <div className="bg-white rounded p-3">
              <p className="font-medium text-blue-700">Instalação Completa</p>
              <p className="text-2xl font-bold text-blue-800">7%</p>
              <p className="text-xs text-gray-600">Do ponto de entrega até a carga</p>
            </div>
          </div>
          <p className="text-xs text-blue-600">
            Nota: Os valores de resistência consideram temperatura de trabalho de 70°C para isolamento PVC/70.
          </p>
        </div>

        <Button onClick={handlePrint} className="w-full bg-orange-600 hover:bg-orange-700">
          <Printer className="w-4 h-4 mr-2" /> Imprimir Resultado
        </Button>
      </CardContent>
    </Card>
  );
}
