'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Lightbulb, Printer, Calculator, Info, BookOpen, Sun, Home, Building, Factory, Stethoscope, RotateCcw } from 'lucide-react';
import { printCalculation } from './print-utils';

// Tipos de ambiente com iluminância conforme NBR 8995:2013 e NBR ISO 8995-1
const environmentTypes = [
  // Residencial
  { value: 'sala_estar', label: 'Sala de Estar', lux: 150, category: 'residencial', description: 'Ambiente de convivência familiar' },
  { value: 'sala_jantar', label: 'Sala de Jantar', lux: 200, category: 'residencial', description: 'Área de refeições' },
  { value: 'quarto', label: 'Quarto', lux: 150, category: 'residencial', description: 'Dormitórios' },
  { value: 'cozinha', label: 'Cozinha', lux: 300, category: 'residencial', description: 'Área de preparo de alimentos' },
  { value: 'banheiro', label: 'Banheiro', lux: 200, category: 'residencial', description: 'Área de higiene pessoal' },
  { value: 'area_servico', label: 'Área de Serviço', lux: 200, category: 'residencial', description: 'Lavanderia' },
  { value: 'garagem_res', label: 'Garagem Residencial', lux: 100, category: 'residencial', description: 'Estacionamento residencial' },
  { value: 'jardim', label: 'Jardim/Área Externa', lux: 50, category: 'residencial', description: 'Área externa de lazer' },
  
  // Escritório/Comercial
  { value: 'escritorio', label: 'Escritório Geral', lux: 500, category: 'comercial', description: 'Trabalho com computadores' },
  { value: 'escritorio_desenho', label: 'Escritório - Desenho', lux: 750, category: 'comercial', description: 'Trabalho de precisão' },
  { value: 'recepcao', label: 'Recepção', lux: 300, category: 'comercial', description: 'Área de espera e atendimento' },
  { value: 'corredor_com', label: 'Corredor Comercial', lux: 150, category: 'comercial', description: 'Circulação' },
  { value: 'reuniao', label: 'Sala de Reuniões', lux: 500, category: 'comercial', description: 'Salas de conferência' },
  { value: 'loja', label: 'Loja/Comércio', lux: 500, category: 'comercial', description: 'Área de vendas' },
  { value: 'caixa', label: 'Caixa/Atendimento', lux: 500, category: 'comercial', description: 'Área de transações' },
  { value: 'deposito_com', label: 'Depósito Comercial', lux: 150, category: 'comercial', description: 'Armazenamento' },
  
  // Industrial
  { value: 'industria_leve', label: 'Indústria Leve', lux: 300, category: 'industrial', description: 'Montagem simples' },
  { value: 'industria_media', label: 'Indústria Média', lux: 500, category: 'industrial', description: 'Trabalho normal' },
  { value: 'industria_pesada', label: 'Indústria Pesada', lux: 300, category: 'industrial', description: 'Trabalho com maquinário' },
  { value: 'montagem_precisao', label: 'Montagem de Precisão', lux: 1000, category: 'industrial', description: 'Trabalho fino' },
  { value: 'montagem_minuciosa', label: 'Montagem Minuciosa', lux: 1500, category: 'industrial', description: 'Trabalho muito fino' },
  { value: 'inspecao', label: 'Inspeção Visual', lux: 2000, category: 'industrial', description: 'Controle de qualidade' },
  
  // Saúde
  { value: 'enfermaria', label: 'Enfermaria', lux: 200, category: 'saude', description: 'Área de pacientes' },
  { value: 'consultorio', label: 'Consultório', lux: 500, category: 'saude', description: 'Consultas médicas' },
  { value: 'centro_cirurgico', label: 'Centro Cirúrgico', lux: 1000, category: 'saude', description: 'Procedimentos cirúrgicos' },
  { value: 'laboratorio', label: 'Laboratório', lux: 750, category: 'saude', description: 'Análises clínicas' },
  { value: 'farmacia', label: 'Farmácia', lux: 500, category: 'saude', description: 'Dispensação de medicamentos' },
  
  // Educação
  { value: 'sala_aula', label: 'Sala de Aula', lux: 500, category: 'educacao', description: 'Ensino geral' },
  { value: 'sala_leitura', label: 'Sala de Leitura', lux: 500, category: 'educacao', description: 'Biblioteca' },
  { value: 'laboratorio_escola', label: 'Laboratório Escolar', lux: 500, category: 'educacao', description: 'Aulas práticas' },
  { value: 'quadra_esportes', label: 'Quadra de Esportes', lux: 300, category: 'educacao', description: 'Educação física' },
];

// Tipos de lâmpadas
const lampTypes = [
  { value: 'led_tubo', label: 'LED Tubo T8', power: 18, flux: 1800, lifespan: 50000, cri: 80, efficiency: 100 },
  { value: 'led_painel', label: 'LED Painel 60x60', power: 40, flux: 4200, lifespan: 50000, cri: 80, efficiency: 105 },
  { value: 'led_spot', label: 'LED Spot', power: 12, flux: 1100, lifespan: 30000, cri: 85, efficiency: 92 },
  { value: 'led_downlight', label: 'LED Downlight', power: 15, flux: 1400, lifespan: 35000, cri: 85, efficiency: 93 },
  { value: 'led_externo', label: 'LED Externo', power: 50, flux: 5500, lifespan: 50000, cri: 70, efficiency: 110 },
  { value: 'fluorescente_t8', label: 'Fluorescente T8', power: 36, flux: 2800, lifespan: 15000, cri: 75, efficiency: 78 },
  { value: 'fluorescente_t5', label: 'Fluorescente T5', power: 28, flux: 2600, lifespan: 20000, cri: 85, efficiency: 93 },
  { value: 'vapor_sodio', label: 'Vapor de Sódio', power: 150, flux: 15000, lifespan: 24000, cri: 25, efficiency: 100 },
  { value: 'metal_halide', label: 'Metal Halide', power: 250, flux: 20500, lifespan: 15000, cri: 85, efficiency: 82 },
];

// Tipos de luminárias
const luminaireTypes = [
  { value: 'aberta', label: 'Luminária Aberta', utilizationFactor: 0.75, maintenanceFactor: 0.8, description: 'Sem refletor, luminária simples' },
  { value: 'refletor', label: 'Com Refletor', utilizationFactor: 0.85, maintenanceFactor: 0.8, description: 'Refletor branco ou alumínio' },
  { value: 'persiana', label: 'Com Persiana', utilizationFactor: 0.70, maintenanceFactor: 0.75, description: 'Aletas de proteção' },
  { value: 'arrombada', label: 'Arrombada/Embutida', utilizationFactor: 0.65, maintenanceFactor: 0.7, description: 'Instalada no forro' },
  { value: 'estanque', label: 'Estanque IP65', utilizationFactor: 0.75, maintenanceFactor: 0.85, description: 'Proteção contra poeira/água' },
  { value: 'industrial', label: 'Industrial', utilizationFactor: 0.80, maintenanceFactor: 0.7, description: 'Para ambientes industriais' },
];

// Cores das paredes e teto (fator de reflexão)
const reflectionFactors = [
  { value: 'claro', label: 'Claro (Branco/Bege)', wall: 0.5, ceiling: 0.7, floor: 0.2 },
  { value: 'medio', label: 'Médio (Cinza/Pastel)', wall: 0.3, ceiling: 0.5, floor: 0.2 },
  { value: 'escuro', label: 'Escuro (Preto/Azul escuro)', wall: 0.1, ceiling: 0.3, floor: 0.1 },
];

export default function LightingCalculator() {
  const [area, setArea] = useState('50');
  const [length, setLength] = useState('10');
  const [width, setWidth] = useState('5');
  const [height, setHeight] = useState('3');
  const [environment, setEnvironment] = useState('escritorio');
  const [lampType, setLampType] = useState('led_painel');
  const [luminaireType, setLuminaireType] = useState('refletor');
  const [reflection, setReflection] = useState('claro');
  const [customLux, setCustomLux] = useState('');
  const [maintenanceFactor, setMaintenanceFactor] = useState('0.8');

  const clearAll = () => {
    setArea('50');
    setLength('10');
    setWidth('5');
    setHeight('3');
    setEnvironment('escritorio');
    setLampType('led_painel');
    setLuminaireType('refletor');
    setReflection('claro');
    setCustomLux('');
    setMaintenanceFactor('0.8');
  };

  const results = useMemo(() => {
    const A = parseFloat(area) || 0;
    const L = parseFloat(length) || 0;
    const W = parseFloat(width) || 0;
    const H = parseFloat(height) || 3;
    const MF = parseFloat(maintenanceFactor) || 0.8;
    
    const envInfo = environmentTypes.find(e => e.value === environment) || { lux: 500, category: 'comercial' };
    const lampInfo = lampTypes.find(l => l.value === lampType) || { power: 40, flux: 4200, lifespan: 50000, cri: 80, efficiency: 100 };
    const luminaireInfo = luminaireTypes.find(lu => lu.value === luminaireType) || { utilizationFactor: 0.75, maintenanceFactor: 0.8 };
    const reflectionInfo = reflectionFactors.find(r => r.value === reflection) || { wall: 0.5, ceiling: 0.7, floor: 0.2 };

    // Iluminância alvo (customizada ou do ambiente)
    const targetLux = customLux ? parseFloat(customLux) : envInfo.lux;

    // Fator de utilização (simplificado - na prática depende de tabelas específicas)
    const roomIndex = (L * W) / (H * (L + W));
    let UF = luminaireInfo.utilizationFactor;
    
    // Ajuste do fator de utilização baseado no índice do local
    if (roomIndex < 0.75) UF *= 0.7;
    else if (roomIndex < 1.25) UF *= 0.85;
    else if (roomIndex < 2.0) UF *= 0.95;
    else if (roomIndex < 3.0) UF *= 1.0;
    else UF *= 1.0;

    // Fator de manutenção
    const effectiveMF = MF * luminaireInfo.maintenanceFactor;

    // Método dos Lúmens
    // Φ = (E × A) / (UF × MF)
    const totalFlux = (targetLux * A) / (UF * effectiveMF);
    const lampsRequired = Math.ceil(totalFlux / lampInfo.flux);
    const totalPower = lampsRequired * lampInfo.power;
    
    // Potência específica (W/m²)
    const specificPower = totalPower / A;
    
    // Iluminância média atingida
    const achievedLux = (lampsRequired * lampInfo.flux * UF * effectiveMF) / A;

    // Espaçamento entre luminárias
    const rows = Math.ceil(Math.sqrt(lampsRequired * (L / W)));
    const cols = Math.ceil(lampsRequired / rows);
    const spacingLength = L / cols;
    const spacingWidth = W / rows;
    
    // Altura de trabalho padrão (0,75m para mesa)
    const workHeight = 0.75;
    const mountingHeight = H - workHeight;

    // Relação de espaçamento máximo (tipicamente 1,5 × altura de montagem para a maioria das luminárias)
    const maxSpacing = mountingHeight * 1.5;
    const isSpacingOk = Math.max(spacingLength, spacingWidth) <= maxSpacing;

    // Custo energético estimado (R$ 0,65/kWh)
    const energyCost = 0.65;
    const dailyHours = 8;
    const monthlyHours = dailyHours * 22;
    const monthlyConsumption = (totalPower * monthlyHours) / 1000; // kWh
    const monthlyCost = monthlyConsumption * energyCost;

    // Comparação com iluminação tradicional
    const traditionalPower = A * 12; // 12 W/m² para fluorescentes
    const traditionalMonthlyCost = (traditionalPower * monthlyHours / 1000) * energyCost;
    const monthlySavings = traditionalMonthlyCost - monthlyCost;

    return { 
      recommendedLux: targetLux,
      totalFlux,
      lampsRequired,
      totalPower,
      specificPower,
      achievedLux,
      lampInfo,
      luminaireInfo,
      roomIndex,
      utilizationFactor: UF,
      maintenanceFactor: effectiveMF,
      rows,
      cols,
      spacingLength,
      spacingWidth,
      maxSpacing,
      isSpacingOk,
      monthlyConsumption,
      monthlyCost,
      monthlySavings,
      envInfo
    };
  }, [area, length, width, height, environment, lampType, luminaireType, reflection, customLux, maintenanceFactor]);

  const handlePrint = () => {
    printCalculation('Calculadora de Iluminação - NBR 8995:2013',
      [
        { label: 'Área', value: `${area} m²` },
        { label: 'Dimensões', value: `${length} × ${width} × ${height} m` },
        { label: 'Ambiente', value: environmentTypes.find(e => e.value === environment)?.label || '' },
        { label: 'Iluminância Alvo', value: `${results.recommendedLux} lux` },
        { label: 'Tipo de Lâmpada', value: results.lampInfo?.label || '' },
        { label: 'Tipo de Luminária', value: results.luminaireInfo?.label || '' },
      ],
      [
        { label: 'Índice do Local', value: results.roomIndex.toFixed(2) },
        { label: 'Fator de Utilização', value: results.utilizationFactor.toFixed(2) },
        { label: 'Fator de Manutenção', value: results.maintenanceFactor.toFixed(2) },
        { label: 'Fluxo Total Necessário', value: `${results.totalFlux.toFixed(0)} lm` },
        { label: 'Luminárias Necessárias', value: `${results.lampsRequired} un`, highlight: true },
        { label: 'Potência Total', value: `${results.totalPower} W` },
        { label: 'Potência Específica', value: `${results.specificPower.toFixed(2)} W/m²` },
        { label: 'Iluminância Alcançada', value: `${results.achievedLux.toFixed(0)} lux`, highlight: true },
        { label: 'Consumo Mensal', value: `${results.monthlyConsumption.toFixed(1)} kWh` },
        { label: 'Custo Mensal Estimado', value: `R$ ${results.monthlyCost.toFixed(2)}` },
      ]
    );
  };

  // Agrupar ambientes por categoria
  const groupedEnvironments = environmentTypes.reduce((acc, env) => {
    if (!acc[env.category]) acc[env.category] = [];
    acc[env.category].push(env);
    return acc;
  }, {} as Record<string, typeof environmentTypes>);

  const categoryIcons: Record<string, React.ReactNode> = {
    'residencial': <Home className="w-4 h-4" />,
    'comercial': <Building className="w-4 h-4" />,
    'industrial': <Factory className="w-4 h-4" />,
    'saude': <Stethoscope className="w-4 h-4" />,
    'educacao': <BookOpen className="w-4 h-4" />,
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            Calculadora de Iluminação
          </CardTitle>
          <div className="flex gap-2">
            <span className="bg-white/20 px-2 py-1 rounded text-xs font-medium">NBR 8995:2013</span>
            <span className="bg-white/20 px-2 py-1 rounded text-xs font-medium">NBR ISO 8995-1</span>
          </div>
        </div>
        <p className="text-yellow-100 text-sm">Dimensionamento pelo método dos lúmens</p>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Dados de Entrada */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b pb-2">
            <h3 className="font-semibold text-gray-700 flex items-center gap-2">
              <Info className="w-4 h-4" />
              Dados do Ambiente
            </h3>
            <Button onClick={clearAll} size="sm" variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-100">
              <RotateCcw className="w-4 h-4 mr-1" />
              Limpar
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Comprimento (m)</Label>
              <Input type="number" value={length} onChange={(e) => { setLength(e.target.value); setArea((parseFloat(e.target.value) * parseFloat(width) || 0).toString()); }} />
            </div>
            <div className="space-y-2">
              <Label>Largura (m)</Label>
              <Input type="number" value={width} onChange={(e) => { setWidth(e.target.value); setArea((parseFloat(length) * parseFloat(e.target.value) || 0).toString()); }} />
            </div>
            <div className="space-y-2">
              <Label>Área (m²)</Label>
              <Input type="number" value={area} onChange={(e) => setArea(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Altura (m)</Label>
              <Input type="number" step="0.1" value={height} onChange={(e) => setHeight(e.target.value)} />
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Tipo de Ambiente</Label>
              <Select value={environment} onValueChange={setEnvironment}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent className="max-h-60">
                  {Object.entries(groupedEnvironments).map(([category, envs]) => (
                    <div key={category}>
                      <div className="px-2 py-1.5 text-xs font-semibold text-gray-500 uppercase flex items-center gap-1">
                        {categoryIcons[category]}
                        {category}
                      </div>
                      {envs.map((e) => (
                        <SelectItem key={e.value} value={e.value}>{e.label} - {e.lux} lux</SelectItem>
                      ))}
                    </div>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500">{results.envInfo?.description}</p>
            </div>
            <div className="space-y-2">
              <Label>Iluminância Alvo (lux)</Label>
              <Input 
                type="number" 
                value={customLux || results.recommendedLux} 
                onChange={(e) => setCustomLux(e.target.value)} 
                placeholder={`Padrão: ${results.recommendedLux} lux`}
              />
              <p className="text-xs text-gray-500">NBR: {results.recommendedLux} lux</p>
            </div>
            <div className="space-y-2">
              <Label>Tipo de Lâmpada</Label>
              <Select value={lampType} onValueChange={setLampType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {lampTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label} ({type.power}W, {type.flux}lm)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Tipo de Luminária</Label>
              <Select value={luminaireType} onValueChange={setLuminaireType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {luminaireTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500">{results.luminaireInfo?.description}</p>
            </div>
            <div className="space-y-2">
              <Label>Cor do Ambiente</Label>
              <Select value={reflection} onValueChange={setReflection}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {reflectionFactors.map((factor) => (
                    <SelectItem key={factor.value} value={factor.value}>{factor.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Fator de Manutenção</Label>
              <Input type="number" step="0.05" value={maintenanceFactor} onChange={(e) => setMaintenanceFactor(e.target.value)} />
              <p className="text-xs text-gray-500">0,7 a 0,9 conforme ambiente</p>
            </div>
          </div>
        </div>

        {/* Resultados */}
        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
          <h3 className="flex items-center gap-2 text-gray-700 font-semibold">
            <Calculator className="w-4 h-4" /> Resultados - Método dos Lúmens
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Índice do Local (K)</p>
              <p className="text-xl font-bold">{results.roomIndex.toFixed(2)}</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Fator de Utilização</p>
              <p className="text-xl font-bold">{results.utilizationFactor.toFixed(2)}</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Fator de Manutenção</p>
              <p className="text-xl font-bold">{results.maintenanceFactor.toFixed(2)}</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Fluxo Total</p>
              <p className="text-xl font-bold">{results.totalFlux.toFixed(0)} lm</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="bg-yellow-100 rounded-lg p-4 border-2 border-yellow-300">
              <p className="text-sm text-yellow-600 font-medium">Luminárias Necessárias</p>
              <p className="text-4xl font-bold text-yellow-700">{results.lampsRequired}</p>
              <p className="text-xs text-yellow-600 mt-1">{results.rows} × {results.cols} disposição</p>
            </div>
            <div className="bg-yellow-50 rounded-lg p-4 border-2 border-yellow-200">
              <p className="text-sm text-yellow-600 font-medium">Iluminância Alcançada</p>
              <p className="text-4xl font-bold text-yellow-700">{results.achievedLux.toFixed(0)} lux</p>
              <p className="text-xs text-yellow-600 mt-1">Meta: {results.recommendedLux} lux</p>
            </div>
          </div>

          {/* Distribuição */}
          <div className="bg-white rounded-lg p-4 border">
            <p className="font-medium text-gray-700 mb-3">Distribuição das Luminárias</p>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Espaçamento longitudinal</p>
                <p className="font-semibold">{results.spacingLength.toFixed(2)} m</p>
              </div>
              <div>
                <p className="text-gray-500">Espaçamento transversal</p>
                <p className="font-semibold">{results.spacingWidth.toFixed(2)} m</p>
              </div>
              <div>
                <p className="text-gray-500">Espaçamento máximo recomendado</p>
                <p className={`font-semibold ${results.isSpacingOk ? 'text-green-600' : 'text-orange-600'}`}>
                  {results.maxSpacing.toFixed(2)} m
                </p>
              </div>
            </div>
            {!results.isSpacingOk && (
              <p className="text-xs text-orange-600 mt-2">
                ⚠ O espaçamento pode causar irregularidades. Considere ajustar o layout.
              </p>
            )}
          </div>

          {/* Potência e Consumo */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Potência Total</p>
              <p className="text-xl font-bold text-gray-700">{results.totalPower} W</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Potência Específica</p>
              <p className="text-xl font-bold text-gray-700">{results.specificPower.toFixed(2)} W/m²</p>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs text-gray-500">Consumo Mensal (8h/dia)</p>
              <p className="text-xl font-bold text-gray-700">{results.monthlyConsumption.toFixed(1)} kWh</p>
            </div>
            <div className="bg-green-50 rounded-lg p-3 border border-green-200">
              <p className="text-xs text-green-600">Custo Mensal</p>
              <p className="text-xl font-bold text-green-700">R$ {results.monthlyCost.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Informações da Lâmpada */}
        <div className="bg-white rounded-lg p-4 border space-y-3">
          <p className="font-medium text-gray-700 flex items-center gap-2">
            <Sun className="w-4 h-4" />
            Informações da Lâmpada Selecionada
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Tipo</p>
              <p className="font-semibold">{results.lampInfo?.label}</p>
            </div>
            <div>
              <p className="text-gray-500">Potência</p>
              <p className="font-semibold">{results.lampInfo?.power} W</p>
            </div>
            <div>
              <p className="text-gray-500">Fluxo Luminoso</p>
              <p className="font-semibold">{results.lampInfo?.flux} lm</p>
            </div>
            <div>
              <p className="text-gray-500">IRC</p>
              <p className="font-semibold">{results.lampInfo?.cri}</p>
            </div>
            <div>
              <p className="text-gray-500">Eficiência</p>
              <p className="font-semibold">{results.lampInfo?.efficiency} lm/W</p>
            </div>
          </div>
        </div>

        {/* Fórmula */}
        <div className="bg-white rounded-lg p-4 border space-y-3">
          <p className="font-medium text-gray-700">Fórmula - Método dos Lúmens</p>
          <div className="bg-gray-50 p-3 rounded font-mono text-sm">
            <p className="text-gray-700"><strong>Φ = (E × A) / (UF × MF)</strong></p>
            <p className="text-gray-700 mt-1"><strong>N = Φ / Φlâmpada</strong></p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 text-xs text-gray-600">
            <div>
              <p><strong>Φ</strong> = Fluxo luminoso total (lm)</p>
              <p><strong>E</strong> = Iluminância (lux)</p>
            </div>
            <div>
              <p><strong>UF</strong> = Fator de utilização</p>
              <p><strong>MF</strong> = Fator de manutenção</p>
            </div>
          </div>
        </div>

        {/* Informações Técnicas NBR */}
        <div className="bg-blue-50 rounded-lg p-4 space-y-3 border border-blue-200">
          <h3 className="flex items-center gap-2 text-blue-800 font-semibold">
            <BookOpen className="w-4 h-4" />
            Referências NBR 8995:2013 / NBR ISO 8995-1
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-blue-700">
            <div>
              <p className="font-medium mb-1">Critérios de Projeto:</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>Iluminância média mantida</li>
                <li>Uniformidade mínima: 0,6 (Emin/Eméd)</li>
                <li>IRC mínimo conforme aplicação</li>
              </ul>
            </div>
            <div>
              <p className="font-medium mb-1">Potência Específica de Referência:</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>Escritórios: 8-12 W/m² (LED)</li>
                <li>Indústrias: 6-10 W/m² (LED)</li>
                <li>Comércios: 10-15 W/m² (LED)</li>
              </ul>
            </div>
          </div>
        </div>

        <Button onClick={handlePrint} className="w-full bg-yellow-600 hover:bg-yellow-700">
          <Printer className="w-4 h-4 mr-2" /> Imprimir Resultado
        </Button>
      </CardContent>
    </Card>
  );
}
