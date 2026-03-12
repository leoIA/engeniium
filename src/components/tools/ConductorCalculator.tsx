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
import { 
  Zap, 
  Printer, 
  Calculator,
  AlertCircle,
  CheckCircle,
  Info,
  FileText,
  BookOpen,
  RotateCcw
} from 'lucide-react';
import { printCalculation, findConductorSection, installationFactors, conductorTable } from './print-utils';

const installationTypes = [
  { value: 'eletroduto_parede', label: 'Eletroduto Embutido em Parede', factor: 0.87 },
  { value: 'eletroduto_piso', label: 'Eletroduto no Piso', factor: 0.79 },
  { value: 'canaleta', label: 'Canaleta Aberta ou Ventilada', factor: 0.87 },
  { value: 'parede_exterior', label: 'Parede Exterior', factor: 0.87 },
  { value: 'ar_multicondutor', label: 'Ar - Cabo Multicondutor', factor: 0.87 },
  { value: 'ar_unicondutor', label: 'Ar - Cabos Unicondutores', factor: 1.00 },
  { value: 'bandeja', label: 'Bandeja Perfurada', factor: 0.87 },
  { value: 'diretamente_enterrado', label: 'Diretamente Enterrado', factor: 0.87 },
  { value: 'eletroduto_subterraneo', label: 'Eletroduto Subterrâneo', factor: 0.77 },
];

const conductorMaterials = [
  { value: 'cobre', label: 'Cobre', conductivity: 1.0 },
  { value: 'aluminio', label: 'Alumínio', conductivity: 0.61 },
];

const insulationTypes = [
  { value: 'pvc_70', label: 'PVC (70°C)', tempFactor: 1.0 },
  { value: 'epr_90', label: 'EPR/XLPE (90°C)', tempFactor: 1.1 },
];

const voltageDropLimits = [
  { value: 'iluminacao', label: 'Iluminação (4%)', limit: 4 },
  { value: 'forca_motriz', label: 'Força Motriz (5%)', limit: 5 },
  { value: 'dbt', label: 'DBT Instalação (7%)', limit: 7 },
];

export default function ConductorCalculator() {
  const [power, setPower] = useState<string>('5000');
  const [voltage, setVoltage] = useState<string>('220');
  const [powerFactor, setPowerFactor] = useState<string>('0.92');
  const [length, setLength] = useState<string>('30');
  const [installationType, setInstallationType] = useState<string>('eletroduto_parede');
  const [systemType, setSystemType] = useState<string>('trifasico');
  const [conductorMaterial, setConductorMaterial] = useState<string>('cobre');
  const [insulationType, setInsulationType] = useState<string>('pvc_70');
  const [voltageDropType, setVoltageDropType] = useState<string>('iluminacao');
  const [ambientTemp, setAmbientTemp] = useState<string>('30');

  const clearAll = () => {
    setPower('5000');
    setVoltage('220');
    setPowerFactor('0.92');
    setLength('30');
    setInstallationType('eletroduto_parede');
    setSystemType('trifasico');
    setConductorMaterial('cobre');
    setInsulationType('pvc_70');
    setVoltageDropType('iluminacao');
    setAmbientTemp('30');
  };

  const results = useMemo(() => {
    const P = parseFloat(power) || 0;
    const V = parseFloat(voltage) || 220;
    const fp = parseFloat(powerFactor) || 0.92;
    const L = parseFloat(length) || 0;
    const T_amb = parseFloat(ambientTemp) || 30;
    
    // Fatores de correção
    const installationFactor = installationFactors[installationType] || 0.87;
    const materialInfo = conductorMaterials.find(m => m.value === conductorMaterial) || { conductivity: 1.0 };
    const insulationInfo = insulationTypes.find(i => i.value === insulationType) || { tempFactor: 1.0 };
    const voltageDropInfo = voltageDropLimits.find(v => v.value === voltageDropType) || { limit: 4 };
    
    // Fator de temperatura (NBR 5410 Tabela 40)
    let tempFactor = 1.0;
    if (T_amb > 30) {
      if (insulationType === 'pvc_70') {
        tempFactor = Math.max(0.58, 1 - ((T_amb - 30) * 0.014));
      } else {
        tempFactor = Math.max(0.63, 1 - ((T_amb - 30) * 0.012));
      }
    }
    
    // Cálculo da corrente
    let I: number;
    if (systemType === 'trifasico') {
      I = P / (Math.sqrt(3) * V * fp);
    } else if (systemType === 'bifasico') {
      I = P / (2 * V * fp);
    } else {
      I = P / (V * fp);
    }

    // Corrente corrigida
    const totalCorrectionFactor = installationFactor * tempFactor * insulationInfo.tempFactor;
    const correctedI = I / totalCorrectionFactor;
    
    // Seção do condutor
    const { section, capacity, resistance } = findConductorSection(correctedI);

    // Queda de tensão
    let deltaV: number;
    const adjustedResistance = resistance / materialInfo.conductivity;
    
    if (systemType === 'trifasico') {
      deltaV = (Math.sqrt(3) * L * I * adjustedResistance) / 1000;
    } else if (systemType === 'bifasico') {
      deltaV = (2 * L * I * adjustedResistance) / 1000;
    } else {
      deltaV = (2 * L * I * adjustedResistance) / 1000;
    }

    const deltaVPercent = (deltaV / V) * 100;
    
    // Verificar se precisa de seção maior por queda de tensão
    let finalSection = section;
    let finalResistance = adjustedResistance;
    
    if (deltaVPercent > voltageDropInfo.limit) {
      // Recalcular com seção maior
      for (const row of conductorTable) {
        const newDeltaV = systemType === 'trifasico' 
          ? (Math.sqrt(3) * L * I * row.resistance) / 1000 
          : (2 * L * I * row.resistance) / 1000;
        const newDeltaVPercent = (newDeltaV / V) * 100;
        if (newDeltaVPercent <= voltageDropInfo.limit && row.capacity >= correctedI) {
          finalSection = row.section;
          finalResistance = row.resistance;
          break;
        }
      }
    }

    // Verificação da capacidade de condução
    const utilizationFactor = correctedI / capacity;
    const isCompliant = deltaVPercent <= voltageDropInfo.limit && utilizationFactor <= 1;

    return {
      current: I,
      correctedCurrent: correctedI,
      section: finalSection,
      capacity: capacity,
      resistance: finalResistance,
      voltageDrop: deltaV,
      voltageDropPercent: deltaVPercent,
      voltageDropLimit: voltageDropInfo.limit,
      correctionFactor: totalCorrectionFactor,
      tempFactor,
      utilizationFactor,
      isCompliant,
      materialInfo,
      insulationInfo
    };
  }, [power, voltage, powerFactor, length, installationType, systemType, conductorMaterial, insulationType, voltageDropType, ambientTemp]);

  const handlePrint = () => {
    printCalculation(
      'Calculadora de Condutores - NBR 5410',
      [
        { label: 'Potência', value: `${power} W` },
        { label: 'Tensão', value: `${voltage} V` },
        { label: 'Fator de Potência', value: powerFactor },
        { label: 'Comprimento', value: `${length} m` },
        { label: 'Sistema', value: systemType === 'trifasico' ? 'Trifásico' : systemType === 'bifasico' ? 'Bifásico' : 'Monofásico' },
        { label: 'Tipo de Instalação', value: installationTypes.find(t => t.value === installationType)?.label || '' },
        { label: 'Material', value: conductorMaterials.find(m => m.value === conductorMaterial)?.label || '' },
        { label: 'Isolação', value: insulationTypes.find(i => i.value === insulationType)?.label || '' },
        { label: 'Temperatura Ambiente', value: `${ambientTemp} °C` },
      ],
      [
        { label: 'Corrente de Projeto', value: `${results.current.toFixed(2)} A` },
        { label: 'Corrente Corrigida', value: `${results.correctedCurrent.toFixed(2)} A` },
        { label: 'Fator de Correção Total', value: results.correctionFactor.toFixed(3) },
        { label: 'Seção do Condutor', value: `${results.section} mm²`, highlight: true },
        { label: 'Capacidade de Condução', value: `${results.capacity} A` },
        { label: 'Fator de Utilização', value: `${(results.utilizationFactor * 100).toFixed(1)}%` },
        { label: 'Queda de Tensão', value: `${results.voltageDrop.toFixed(2)} V (${results.voltageDropPercent.toFixed(2)}%)` },
        { label: `Limite NBR 5410 (${results.voltageDropLimit}%)`, value: results.voltageDropPercent <= results.voltageDropLimit ? 'CONFORME' : 'NÃO CONFORME' },
        { label: 'Conformidade Geral', value: results.isCompliant ? 'APROVADO' : 'REVISAR' },
      ]
    );
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Calculadora de Condutores
          </CardTitle>
          <div className="flex gap-2">
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              <BookOpen className="w-3 h-3 mr-1" />
              NBR 5410
            </Badge>
          </div>
        </div>
        <p className="text-blue-100 text-sm">Dimensionamento de condutores conforme NBR 5410:2004</p>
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
              <Input type="number" value={power} onChange={(e) => setPower(e.target.value)} placeholder="Ex: 5000" />
              <p className="text-xs text-gray-500">Potência ativa da carga</p>
            </div>
            
            <div className="space-y-2">
              <Label>Tensão (V)</Label>
              <Select value={voltage} onValueChange={setVoltage}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="127">127 V - Monofásico</SelectItem>
                  <SelectItem value="220">220 V - Trifásico/Mono</SelectItem>
                  <SelectItem value="380">380 V - Trifásico</SelectItem>
                  <SelectItem value="440">440 V - Trifásico</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Fator de Potência</Label>
              <Input type="number" step="0.01" min="0.1" max="1" value={powerFactor} onChange={(e) => setPowerFactor(e.target.value)} />
              <p className="text-xs text-gray-500">cos φ típico: 0,85 a 0,95</p>
            </div>
            
            <div className="space-y-2">
              <Label>Comprimento (m)</Label>
              <Input type="number" value={length} onChange={(e) => setLength(e.target.value)} placeholder="Ex: 30" />
              <p className="text-xs text-gray-500">Distância do QD à carga</p>
            </div>
            
            <div className="space-y-2">
              <Label>Sistema</Label>
              <Select value={systemType} onValueChange={setSystemType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="monofasico">Monofásico (2 cond.)</SelectItem>
                  <SelectItem value="bifasico">Bifásico (3 cond.)</SelectItem>
                  <SelectItem value="trifasico">Trifásico (4 cond.)</SelectItem>
                </SelectContent>
              </Select>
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
            </div>
            
            <div className="space-y-2">
              <Label>Material do Condutor</Label>
              <Select value={conductorMaterial} onValueChange={setConductorMaterial}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {conductorMaterials.map((mat) => (
                    <SelectItem key={mat.value} value={mat.value}>{mat.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Tipo de Isolação</Label>
              <Select value={insulationType} onValueChange={setInsulationType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {insulationTypes.map((ins) => (
                    <SelectItem key={ins.value} value={ins.value}>{ins.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Temperatura Ambiente (°C)</Label>
              <Input type="number" value={ambientTemp} onChange={(e) => setAmbientTemp(e.target.value)} />
              <p className="text-xs text-gray-500">Tabela 40 NBR 5410</p>
            </div>
            
            <div className="space-y-2">
              <Label>Limite Queda de Tensão</Label>
              <Select value={voltageDropType} onValueChange={setVoltageDropType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {voltageDropLimits.map((v) => (
                    <SelectItem key={v.value} value={v.value}>{v.label}</SelectItem>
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
              <p className="text-xs text-gray-500">Corrente de Projeto</p>
              <p className="text-lg font-bold text-gray-900">{results.current.toFixed(2)} A</p>
            </div>
            
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Corrente Corrigida</p>
              <p className="text-lg font-bold text-gray-900">{results.correctedCurrent.toFixed(2)} A</p>
            </div>
            
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Fator de Correção</p>
              <p className="text-lg font-bold text-gray-900">{results.correctionFactor.toFixed(3)}</p>
            </div>
            
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Capacidade Condutor</p>
              <p className="text-lg font-bold text-gray-900">{results.capacity} A</p>
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="bg-blue-100 rounded-lg p-4 border-2 border-blue-300">
              <p className="text-xs text-blue-600 font-medium">Seção do Condutor (NBR 5410)</p>
              <p className="text-3xl font-bold text-blue-700">{results.section} mm²</p>
              <p className="text-xs text-blue-500 mt-1">{conductorMaterials.find(m => m.value === conductorMaterial)?.label} - {insulationTypes.find(i => i.value === insulationType)?.label}</p>
            </div>
            
            <div className={`rounded-lg p-4 border-2 ${results.voltageDropPercent <= results.voltageDropLimit ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
              <p className={`text-xs font-medium ${results.voltageDropPercent <= results.voltageDropLimit ? 'text-green-600' : 'text-red-600'}`}>Queda de Tensão</p>
              <p className={`text-3xl font-bold ${results.voltageDropPercent <= results.voltageDropLimit ? 'text-green-700' : 'text-red-700'}`}>{results.voltageDropPercent.toFixed(2)}%</p>
              <p className="text-xs text-gray-500 mt-1">Limite: {results.voltageDropLimit}% | ΔV: {results.voltageDrop.toFixed(2)} V</p>
            </div>
          </div>

          {/* Status de Conformidade */}
          <div className={`flex items-center gap-3 p-4 rounded-lg ${results.isCompliant ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            {results.isCompliant ? (
              <>
                <CheckCircle className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-semibold text-green-800">Dimensionamento Aprovado</p>
                  <p className="text-sm text-green-600">Todos os critérios da NBR 5410 foram atendidos</p>
                </div>
              </>
            ) : (
              <>
                <AlertCircle className="w-6 h-6 text-red-600" />
                <div>
                  <p className="font-semibold text-red-800">Revisar Dimensionamento</p>
                  <p className="text-sm text-red-600">Verificar queda de tensão ou capacidade de condução</p>
                </div>
              </>
            )}
          </div>
          
          {/* Informações Técnicas */}
          <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-blue-500 mt-0.5" />
              <div className="text-xs text-blue-700">
                <p className="font-medium mb-1">Referência NBR 5410:2004</p>
                <p>• Tabela 33: Capacidade de condução de corrente</p>
                <p>• Tabela 40: Fatores de correção de temperatura</p>
                <p>• Tabela 47: Método de instalação</p>
                <p>• Seção 6.2: Queda de tensão máxima permitida</p>
              </div>
            </div>
          </div>
        </div>

        <Button onClick={handlePrint} className="w-full bg-blue-600 hover:bg-blue-700">
          <Printer className="w-4 h-4 mr-2" />
          Imprimir Relatório Técnico
        </Button>
      </CardContent>
    </Card>
  );
}
