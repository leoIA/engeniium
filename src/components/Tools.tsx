'use client';

import { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calculator, 
  Zap, 
  Shield, 
  TrendingDown,
  Activity,
  Lightbulb,
  Box,
  Cylinder,
  CircleDot,
  CloudLightning,
  Flame,
  Settings,
  ChevronLeft,
  ChevronRight,
  Video
} from 'lucide-react';

// Import calculators
import ConductorCalculator from './tools/ConductorCalculator';
import CircuitBreakerCalculator from './tools/CircuitBreakerCalculator';
import VoltageDropCalculator from './tools/VoltageDropCalculator';
import PowerFactorCalculator from './tools/PowerFactorCalculator';
import LightingCalculator from './tools/LightingCalculator';
import TransformerCalculator from './tools/TransformerCalculator';
import ConduitCalculator from './tools/ConduitCalculator';
import GroundingCalculator from './tools/GroundingCalculator';
import SPDACalculator from './tools/SPDACalculator';
import FirePumpCalculator from './tools/FirePumpCalculator';
import MotorCalculator from './tools/MotorCalculator';
import CFTVCalculator from './tools/CFTVCalculator';

const calculators = [
  { 
    id: 'condutores', 
    label: 'Condutores', 
    icon: Zap, 
    color: 'bg-blue-500',
    description: 'NBR 5410 - Dimensionamento de condutores'
  },
  { 
    id: 'disjuntores', 
    label: 'Disjuntores', 
    icon: Shield, 
    color: 'bg-emerald-500',
    description: 'NBR 5410/IEC 60947-2 - Proteção'
  },
  { 
    id: 'queda-tensao', 
    label: 'Queda de Tensão', 
    icon: TrendingDown, 
    color: 'bg-orange-500',
    description: 'NBR 5410 - Verificação de queda'
  },
  { 
    id: 'fator-potencia', 
    label: 'Fator de Potência', 
    icon: Activity, 
    color: 'bg-purple-500',
    description: 'ANEEL PRODIST - Correção'
  },
  { 
    id: 'iluminacao', 
    label: 'Iluminação', 
    icon: Lightbulb, 
    color: 'bg-yellow-500',
    description: 'NBR 8995/ISO 8995-1'
  },
  { 
    id: 'transformadores', 
    label: 'Transformadores', 
    icon: Box, 
    color: 'bg-indigo-500',
    description: 'NBR 5356 - Parâmetros'
  },
  { 
    id: 'eletrodutos', 
    label: 'Eletrodutos', 
    icon: Cylinder, 
    color: 'bg-cyan-500',
    description: 'NBR 5410/6150 - Dimensionamento'
  },
  { 
    id: 'aterramento', 
    label: 'Aterramento', 
    icon: CircleDot, 
    color: 'bg-green-500',
    description: 'NBR 5410/15749 - Sistema'
  },
  { 
    id: 'spda', 
    label: 'SPDA', 
    icon: CloudLightning, 
    color: 'bg-violet-500',
    description: 'NBR 5419 - Proteção atmosférica'
  },
  { 
    id: 'bomba-incendio', 
    label: 'Bomba Incêndio', 
    icon: Flame, 
    color: 'bg-red-500',
    description: 'NBR 13714 - Combate a incêndio'
  },
  { 
    id: 'motor', 
    label: 'Motor Elétrico', 
    icon: Settings, 
    color: 'bg-slate-600',
    description: 'NBR 5410/7094 - Dimensionamento'
  },
  { 
    id: 'cftv', 
    label: 'CFTV', 
    icon: Video, 
    color: 'bg-teal-500',
    description: 'NBR 15610 - Sistema de monitoramento'
  },
];

export default function Tools() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState('condutores');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollTabs = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="ferramentas" 
      className="py-20 lg:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge className="animate-on-scroll opacity-0 mb-4 bg-primary/10 text-primary">
            Ferramentas
          </Badge>
          <h2 className="animate-on-scroll opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Calculadoras Técnicas
          </h2>
          <p className="animate-on-scroll opacity-0 text-lg text-gray-600 max-w-2xl mx-auto">
            Ferramentas profissionais para dimensionamento e verificação de instalações elétricas.
            Todos os cálculos seguem as normas técnicas brasileiras.
          </p>
        </div>

        {/* Calculator Tabs */}
        <div className="animate-on-scroll opacity-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            {/* Tab Navigation */}
            <div className="relative mb-6">
              <Button
                variant="outline"
                size="icon"
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg lg:hidden"
                onClick={() => scrollTabs('left')}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              
              <div 
                ref={scrollContainerRef}
                className="overflow-x-auto scrollbar-hide px-8 lg:px-0"
              >
                <TabsList className="inline-flex w-max bg-gray-100 p-1 rounded-xl">
                  {calculators.map((calc) => (
                    <TabsTrigger 
                      key={calc.id}
                      value={calc.id}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
                    >
                      <calc.icon className="w-4 h-4" />
                      <span className="hidden sm:inline">{calc.label}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              <Button
                variant="outline"
                size="icon"
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg lg:hidden"
                onClick={() => scrollTabs('right')}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Tab Content */}
            <div className="max-w-4xl mx-auto">
              <TabsContent value="condutores" className="mt-0">
                <ConductorCalculator />
              </TabsContent>
              
              <TabsContent value="disjuntores" className="mt-0">
                <CircuitBreakerCalculator />
              </TabsContent>
              
              <TabsContent value="queda-tensao" className="mt-0">
                <VoltageDropCalculator />
              </TabsContent>
              
              <TabsContent value="fator-potencia" className="mt-0">
                <PowerFactorCalculator />
              </TabsContent>
              
              <TabsContent value="iluminacao" className="mt-0">
                <LightingCalculator />
              </TabsContent>
              
              <TabsContent value="transformadores" className="mt-0">
                <TransformerCalculator />
              </TabsContent>
              
              <TabsContent value="eletrodutos" className="mt-0">
                <ConduitCalculator />
              </TabsContent>
              
              <TabsContent value="aterramento" className="mt-0">
                <GroundingCalculator />
              </TabsContent>
              
              <TabsContent value="spda" className="mt-0">
                <SPDACalculator />
              </TabsContent>
              
              <TabsContent value="bomba-incendio" className="mt-0">
                <FirePumpCalculator />
              </TabsContent>
              
              <TabsContent value="motor" className="mt-0">
                <MotorCalculator />
              </TabsContent>
              
              <TabsContent value="cftv" className="mt-0">
                <CFTVCalculator />
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Info Cards */}
        <div className="animate-on-scroll opacity-0 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {[
            { icon: Calculator, title: '12 Calculadoras', desc: 'Ferramentas completas' },
            { icon: Shield, title: 'NBR 5410', desc: 'Norma de referência' },
            { icon: Activity, title: 'Tempo Real', desc: 'Cálculos instantâneos' },
            { icon: Flame, title: 'Imprimir', desc: 'Relatórios profissionais' },
          ].map((item, index) => (
            <Card key={index} className="text-center p-4 hover:shadow-lg transition-shadow">
              <item.icon className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="font-semibold text-gray-900">{item.title}</p>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
