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
import { Cylinder, Printer, Calculator, Info, BookOpen, FileText, CheckCircle, AlertCircle, Plus, Trash2, RotateCcw } from 'lucide-react';
import { printCalculation } from './print-utils';

const conduitTypes = [
  { value: 'pvc_robusto', label: 'PVC Rígido (Corrugado)', factor: 0.53, description: 'Mais comum em instalações prediais' },
  { value: 'pvc_flexivel', label: 'PVC Flexível', factor: 0.40, description: 'Para curvas acentuadas' },
  { value: 'aco', label: 'Aço Galvanizado', factor: 0.40, description: 'Ambientes industriais' },
  { value: 'elettroduto_pvc', label: 'Eletroduto PVC Rígido (ISO)', factor: 0.53, description: 'Diâmetros comerciais ISO' },
];

const conduitDiameters = [
  { size: 16, area: 80, label: '16mm (3/4")' },
  { size: 20, area: 125, label: '20mm (1/2")' },
  { size: 25, area: 200, label: '25mm (3/4")' },
  { size: 32, area: 325, label: '32mm (1")' },
  { size: 40, area: 500, label: '40mm (1.1/4")' },
  { size: 50, area: 785, label: '50mm (1.1/2")' },
  { size: 60, area: 1130, label: '60mm (2")' },
  { size: 75, area: 1767, label: '75mm (2.1/2")' },
  { size: 85, area: 2269, label: '85mm (3")' },
];

const cableTypes = [
  { id: 'pp', name: 'PP (Pirelli)', description: 'Cabo flexível para instalações internas' },
  { id: 'ppc', name: 'PPC', description: 'Cabo flexível com dupla isolação' },
  { id: 'sintenax', name: 'Sintenax', description: 'Cabo unipolar isolado com PVC' },
  { id: 'antiflam', name: 'Antiflam', description: 'Cabo blindado com isolação especial' },
  { id: 'multiplex', name: 'Multiplex', description: 'Cabo multipolar' },
  { id: 'pirelli_flex', name: 'Pirelli Flex', description: 'Cabo extra flexível' },
];

const conductorSections = [
  { section: 1.5, area: 13, maxCurrent: 15.5, label: '1,5 mm²' },
  { section: 2.5, area: 18, maxCurrent: 21, label: '2,5 mm²' },
  { section: 4, area: 24, maxCurrent: 28, label: '4 mm²' },
  { section: 6, area: 32, maxCurrent: 36, label: '6 mm²' },
  { section: 10, area: 48, maxCurrent: 50, label: '10 mm²' },
  { section: 16, area: 68, maxCurrent: 68, label: '16 mm²' },
  { section: 25, area: 95, maxCurrent: 89, label: '25 mm²' },
  { section: 35, area: 120, maxCurrent: 111, label: '35 mm²' },
  { section: 50, area: 155, maxCurrent: 134, label: '50 mm²' },
  { section: 70, area: 210, maxCurrent: 171, label: '70 mm²' },
  { section: 95, area: 280, maxCurrent: 207, label: '95 mm²' },
  { section: 120, area: 345, maxCurrent: 239, label: '120 mm²' },
  { section: 150, area: 410, maxCurrent: 275, label: '150 mm²' },
  { section: 185, area: 490, maxCurrent: 314, label: '185 mm²' },
  { section: 240, area: 615, maxCurrent: 369, label: '240 mm²' },
];

const insulationTypes = [
  { value: 'pvc_70', label: 'PVC 70°C', factor: 1.0 },
  { value: 'pvc_105', label: 'PVC 105°C', factor: 1.1 },
  { value: 'epr', label: 'EPR 90°C', factor: 1.1 },
  { value: 'xlpe', label: 'XLPE 90°C', factor: 1.1 },
];

interface WireItem {
  id: string;
  cableType: string;
  section: number;
  quantity: number;
  color: string;
  description: string;
}

const wireColors = [
  { value: 'azul', label: 'Azul (Neutro)' },
  { value: 'verde', label: 'Verde (Terra)' },
  { value: 'verde_amarelo', label: 'Verde/Amarelo (PE)' },
  { value: 'vermelho', label: 'Vermelho (Fase)' },
  { value: 'preto', label: 'Preto (Fase)' },
  { value: 'branco', label: 'Branco (Fase)' },
  { value: 'marrom', label: 'Marrom (Fase)' },
  { value: 'cinza', label: 'Cinza (Fase)' },
  { value: 'multi', label: 'Multipolar' },
];

export default function ConduitCalculator() {
  const [wires, setWires] = useState<WireItem[]>([
    { id: '1', cableType: 'sintenax', section: 2.5, quantity: 3, color: 'multi', description: 'Circuitos de iluminação' }
  ]);
  const [conduitType, setConduitType] = useState<string>('pvc_robusto');
  const [insulationType, setInsulationType] = useState<string>('pvc_70');

  const addWire = () => {
    const newId = Date.now().toString();
    setWires([...wires, { id: newId, cableType: 'sintenax', section: 2.5, quantity: 1, color: 'vermelho', description: '' }]);
  };

  const removeWire = (id: string) => {
    if (wires.length > 1) {
      setWires(wires.filter(w => w.id !== id));
    }
  };

  const clearAll = () => {
    setWires([{ id: Date.now().toString(), cableType: 'sintenax', section: 2.5, quantity: 1, color: 'vermelho', description: '' }]);
    setConduitType('pvc_robusto');
    setInsulationType('pvc_70');
  };

  const updateWire = (id: string, field: keyof WireItem, value: string | number) => {
    setWires(wires.map(w => 
      w.id === id ? { ...w, [field]: value } : w
    ));
  };

  const results = useMemo(() => {
    const conduitInfo = conduitTypes.find(t => t.value === conduitType) || conduitTypes[0];
    const fillFactor = conduitInfo.factor;
    
    // Calcular área total
    let totalArea = 0;
    const wireDetails: { section: number; quantity: number; cableArea: number; totalArea: number; color: string; cableType: string }[] = [];
    
    wires.forEach(wire => {
      const cableInfo = conductorSections.find(s => s.section === wire.section);
      if (cableInfo) {
        const wireArea = cableInfo.area * wire.quantity;
        totalArea += wireArea;
        
        wireDetails.push({
          section: wire.section,
          quantity: wire.quantity,
          cableArea: cableInfo.area,
          totalArea: wireArea,
          color: wire.color,
          cableType: wire.cableType,
        });
      }
    });

    // Calcular área útil disponível (fator de ocupação)
    const usefulAreaNeeded = totalArea;
    
    // Encontrar eletroduto adequado
    let selectedConduit = conduitDiameters[0];
    let conduitArea = 0;
    let fillPercent = 0;
    
    for (const conduit of conduitDiameters) {
      const availableArea = conduit.area * fillFactor;
      if (availableArea >= usefulAreaNeeded) {
        selectedConduit = conduit;
        conduitArea = availableArea;
        fillPercent = (usefulAreaNeeded / conduit.area) * 100;
        break;
      }
    }
    
    // Se não encontrou nenhum adequado, usar o maior
    if (fillPercent === 0 && totalArea > 0) {
      selectedConduit = conduitDiameters[conduitDiameters.length - 1];
      conduitArea = selectedConduit.area * fillFactor;
      fillPercent = (usefulAreaNeeded / selectedConduit.area) * 100;
    }

    // Verificar conformidade
    const maxFillPercent = fillFactor * 100; // 53% para PVC rígido, 40% para flexível
    const isCompliant = fillPercent <= maxFillPercent;

    // Total de fios
    const totalWires = wires.reduce((sum, w) => sum + w.quantity, 0);

    return {
      totalArea,
      conduitSize: selectedConduit.size,
      conduitLabel: selectedConduit.label,
      conduitArea: selectedConduit.area,
      availableArea: conduitArea,
      fillPercent: fillPercent.toFixed(1),
      maxFillPercent: (fillFactor * 100).toFixed(0),
      isCompliant,
      wireDetails,
      totalWires,
      conduitInfo,
    };
  }, [wires, conduitType, insulationType]);

  const handlePrint = () => {
    const wireList = results.wireDetails.map(w => 
      `${w.quantity}x ${w.section}mm² (${w.color})`
    ).join('; ');

    printCalculation(
      'Calculadora de Eletrodutos - NBR 5410 / NBR 6150',
      [
        { label: 'Lista de Condutores', value: wireList },
        { label: 'Tipo de Eletroduto', value: conduitTypes.find(t => t.value === conduitType)?.label || '' },
        { label: 'Fator de Ocupação', value: `${results.maxFillPercent}%` },
        { label: 'Total de Condutores', value: `${results.totalWires} fios` },
      ],
      [
        { label: 'Área Total dos Condutores', value: `${results.totalArea} mm²` },
        { label: 'Diâmetro do Eletroduto', value: results.conduitLabel, highlight: true },
        { label: 'Área Interna do Eletroduto', value: `${results.conduitArea} mm²` },
        { label: 'Área Útil Disponível', value: `${results.availableArea.toFixed(1)} mm²` },
        { label: 'Taxa de Ocupação', value: `${results.fillPercent}%`, highlight: true },
        { label: `Limite NBR 5410 (${results.maxFillPercent}%)`, value: results.isCompliant ? 'CONFORME' : 'NÃO CONFORME' },
      ]
    );
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Cylinder className="w-5 h-5" />
            Calculadora de Eletrodutos
          </CardTitle>
          <div className="flex gap-2">
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              <BookOpen className="w-3 h-3 mr-1" />
              NBR 5410 / NBR 6150
            </Badge>
          </div>
        </div>
        <p className="text-cyan-100 text-sm">Dimensionamento de eletrodutos conforme taxa de ocupação</p>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Tipo de Eletroduto */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <Cylinder className="w-4 h-4" />
            Tipo de Eletroduto
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Material do Eletroduto</Label>
              <Select value={conduitType} onValueChange={setConduitType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {conduitTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500">{conduitTypes.find(t => t.value === conduitType)?.description}</p>
            </div>
            
            <div className="space-y-2">
              <Label>Tipo de Isolação</Label>
              <Select value={insulationType} onValueChange={setInsulationType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {insulationTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Lista de Fios */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <FileText className="w-4 h-4" />
              Condutores no Eletroduto
            </div>
            <div className="flex gap-2">
              <Button onClick={clearAll} size="sm" variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-100">
                <RotateCcw className="w-4 h-4 mr-1" />
                Limpar
              </Button>
              <Button onClick={addWire} size="sm" className="bg-cyan-600 hover:bg-cyan-700">
                <Plus className="w-4 h-4 mr-1" />
                Adicionar Condutor
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            {wires.map((wire, index) => {
              const sectionInfo = conductorSections.find(s => s.section === wire.section);
              return (
                <div key={wire.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="text-cyan-600 border-cyan-300">
                      Condutor {index + 1}
                    </Badge>
                    {wires.length > 1 && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => removeWire(wire.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  
                  <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs">Tipo de Cabo</Label>
                      <Select value={wire.cableType} onValueChange={(v) => updateWire(wire.id, 'cableType', v)}>
                        <SelectTrigger className="bg-white">
                          <SelectValue placeholder="Selecione..." />
                        </SelectTrigger>
                        <SelectContent>
                          {cableTypes.map((c) => (
                            <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-1">
                      <Label className="text-xs">Seção (mm²)</Label>
                      <Select value={wire.section.toString()} onValueChange={(v) => updateWire(wire.id, 'section', parseFloat(v))}>
                        <SelectTrigger className="bg-white">
                          <SelectValue placeholder="Selecione..." />
                        </SelectTrigger>
                        <SelectContent>
                          {conductorSections.map((s) => (
                            <SelectItem key={s.section} value={s.section.toString()}>{s.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-1">
                      <Label className="text-xs">Quantidade</Label>
                      <Input 
                        type="number" 
                        min="1" 
                        value={wire.quantity} 
                        onChange={(e) => updateWire(wire.id, 'quantity', parseInt(e.target.value) || 1)}
                        className="bg-white"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <Label className="text-xs">Cor/Função</Label>
                      <Select value={wire.color} onValueChange={(v) => updateWire(wire.id, 'color', v)}>
                        <SelectTrigger className="bg-white">
                          <SelectValue placeholder="Selecione..." />
                        </SelectTrigger>
                        <SelectContent>
                          {wireColors.map((c) => (
                            <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Descrição</Label>
                      <Input 
                        type="text" 
                        placeholder="Ex: Circuito 1..."
                        value={wire.description} 
                        onChange={(e) => updateWire(wire.id, 'description', e.target.value)}
                        className="bg-white"
                      />
                    </div>
                  </div>
                  
                  {sectionInfo && (
                    <div className="mt-2 text-xs text-gray-500">
                      Área por cabo: {sectionInfo.area} mm² | Total: {sectionInfo.area * wire.quantity} mm²
                    </div>
                  )}
                </div>
              );
            })}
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
              <p className="text-xs text-gray-500">Total de Fios</p>
              <p className="text-lg font-bold text-gray-900">{results.totalWires}</p>
            </div>
            
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Área Total</p>
              <p className="text-lg font-bold text-gray-900">{results.totalArea} mm²</p>
            </div>
            
            <div className="bg-cyan-100 rounded-lg p-3 border-2 border-cyan-300">
              <p className="text-xs text-cyan-600 font-medium">Eletroduto</p>
              <p className="text-2xl font-bold text-cyan-700">{results.conduitLabel}</p>
              <p className="text-xs text-cyan-500">{results.conduitArea} mm² interno</p>
            </div>
            
            <div className={`rounded-lg p-3 border-2 ${results.isCompliant ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
              <p className={`text-xs font-medium ${results.isCompliant ? 'text-green-600' : 'text-red-600'}`}>Taxa de Ocupação</p>
              <p className={`text-2xl font-bold ${results.isCompliant ? 'text-green-700' : 'text-red-700'}`}>{results.fillPercent}%</p>
              <p className="text-xs text-gray-500">Limite: {results.maxFillPercent}%</p>
            </div>
          </div>

          {/* Detalhamento */}
          <div className="bg-white rounded-lg border p-4">
            <p className="text-sm font-medium text-gray-700 mb-3">Detalhamento dos Condutores</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-2">Seção</th>
                    <th className="text-left py-2 px-2">Tipo</th>
                    <th className="text-center py-2 px-2">Qtd</th>
                    <th className="text-left py-2 px-2">Cor</th>
                    <th className="text-right py-2 px-2">Área Total</th>
                  </tr>
                </thead>
                <tbody>
                  {results.wireDetails.map((wire, idx) => (
                    <tr key={idx} className="border-b">
                      <td className="py-2 px-2">{wire.section} mm²</td>
                      <td className="py-2 px-2">{cableTypes.find(c => c.id === wire.cableType)?.name || '-'}</td>
                      <td className="py-2 px-2 text-center">{wire.quantity}</td>
                      <td className="py-2 px-2">{wireColors.find(c => c.value === wire.color)?.label || wire.color}</td>
                      <td className="py-2 px-2 text-right">{wire.totalArea} mm²</td>
                    </tr>
                  ))}
                  <tr className="font-semibold bg-gray-50">
                    <td className="py-2 px-2" colSpan={4}>Total</td>
                    <td className="py-2 px-2 text-right">{results.totalArea} mm²</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          <div className={`flex items-center gap-3 p-3 rounded-lg ${results.isCompliant ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            {results.isCompliant ? (
              <>
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-semibold text-green-800">Dimensionamento Conforme</p>
                  <p className="text-sm text-green-600">Taxa de ocupação dentro do limite da NBR 5410 ({results.maxFillPercent}%)</p>
                </div>
              </>
            ) : (
              <>
                <AlertCircle className="w-5 h-5 text-red-600" />
                <div>
                  <p className="font-semibold text-red-800">Dimensionamento Não Conforme</p>
                  <p className="text-sm text-red-600">Taxa de ocupação acima do limite. Aumente o diâmetro do eletroduto ou reduza fios.</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Informações Técnicas */}
        <div className="bg-cyan-50 rounded-lg p-3 border border-cyan-200">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-cyan-500 mt-0.5" />
            <div className="text-xs text-cyan-700">
              <p className="font-medium mb-1">Referência NBR 5410:2004 e NBR 6150:</p>
              <p>• Taxa de ocupação máxima: 53% para PVC rígido, 40% para flexível</p>
              <p>• Tabela 43: Seções de condutores e áreas</p>
              <p>• Seção 6.2.10: Dimensionamento de eletrodutos</p>
              <p>• Recomenda-se deixar margem de 20% para futuras ampliações</p>
            </div>
          </div>
        </div>

        <Button onClick={handlePrint} className="w-full bg-cyan-600 hover:bg-cyan-700">
          <Printer className="w-4 h-4 mr-2" />
          Imprimir Relatório Técnico
        </Button>
      </CardContent>
    </Card>
  );
}
