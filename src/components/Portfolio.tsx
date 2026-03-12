'use client';

import { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import Image from 'next/image';
import { 
  Zap, 
  Shield, 
  Video, 
  LayoutDashboard,
  Flame,
  Network,
  Fingerprint,
  Wifi,
  Eye,
  ArrowRight,
  MapPin,
  Calendar,
  CheckCircle,
  Phone
} from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'todos', label: 'Todos' },
  { id: 'eletrica', label: 'Elétrica' },
  { id: 'seguranca', label: 'Segurança' },
  { id: 'automacao', label: 'Automação' },
];

const projects = [
  {
    id: 1,
    title: 'Instalação Industrial',
    category: 'eletrica',
    icon: Zap,
    color: 'bg-blue-500',
    image: '/portfolio/projeto-industrial.png',
    description: 'Projeto elétrico completo para indústria de médio porte com 5.000m², incluindo subestação, distribuição e iluminação industrial.',
    fullDescription: 'Desenvolvimento e execução de projeto elétrico completo para uma indústria de médio porte na região de Camaçari. O projeto contemplou toda a infraestrutura elétrica desde a subestação até os pontos de consumo, seguindo rigorosamente as normas NBR 5410 e NR10.',
    details: ['Subestação 500kVA', 'Quadros de distribuição', 'Iluminação industrial', 'Aterramento', 'Proteção contra surtos', 'SPDA'],
    year: '2023',
    location: 'Camaçari, BA',
    client: 'Indústria Bahia Ltda',
    duration: '4 meses',
    highlight: true
  },
  {
    id: 2,
    title: 'Sistema SPDA Prédio Comercial',
    category: 'seguranca',
    icon: Shield,
    color: 'bg-purple-500',
    image: '/portfolio/spda-predio.png',
    description: 'Instalação de sistema de proteção contra descargas atmosféricas em edifício comercial de 12 andares.',
    fullDescription: 'Implementação completa de sistema de proteção contra descargas atmosféricas (SPDA) conforme NBR 5419 em edifício comercial de grande porte. O sistema utiliza captores do tipo gaiola Faraday.',
    details: ['Captores tipo gaiola', 'Descargadores', 'Aterramento', 'Laudo técnico', 'Estudo de risco', 'Manutenção preventiva'],
    year: '2023',
    location: 'Salvador, BA',
    client: 'Edifício Comercial Center',
    duration: '2 meses',
    highlight: true
  },
  {
    id: 3,
    title: 'CFTV Condomínio',
    category: 'seguranca',
    icon: Video,
    color: 'bg-orange-500',
    image: '/portfolio/cftv-condominio.png',
    description: 'Sistema completo de monitoramento com 32 câmeras para condomínio residencial de alto padrão.',
    fullDescription: 'Projeto e instalação de sistema de CFTV de alta definição para condomínio residencial de alto padrão. O sistema conta com 32 câmeras IP de alta resolução com visão noturna inteligente.',
    details: ['32 câmeras IP 4MP', 'Gravação 30 dias', 'Acesso remoto mobile', 'Infraestrutura estruturada', 'Visão noturna', 'Backup em nuvem'],
    year: '2024',
    location: 'Salvador, BA',
    client: 'Condomínio Residencial Vista Mar',
    duration: '3 semanas'
  },
  {
    id: 4,
    title: 'Painel Elétrico Industrial',
    category: 'eletrica',
    icon: LayoutDashboard,
    color: 'bg-emerald-500',
    image: '/portfolio/painel-eletrico.png',
    description: 'Montagem de painel de comando para sistema de automação industrial com CLP e inversores.',
    fullDescription: 'Montagem e comissionamento de painel de comando elétrico para sistema de automação industrial. O painel foi projetado para controle de múltiplos motores elétricos através de inversores de frequência.',
    details: ['Painel de comando 2000x800mm', 'CLP Siemens S7-1200', 'Inversores de frequência', 'Diagramas elétricos', 'Certificação NR10', 'Treinamento operacional'],
    year: '2023',
    location: 'Lauro de Freitas, BA',
    client: 'Indústria Alimentícia Nordeste',
    duration: '6 semanas'
  },
  {
    id: 5,
    title: 'Sistema de Incêndio',
    category: 'seguranca',
    icon: Flame,
    color: 'bg-red-500',
    image: '/portfolio/sistema-incendio.png',
    description: 'Projeto e instalação de sistema de combate a incêndio para shopping center.',
    fullDescription: 'Desenvolvimento e instalação de sistema completo de combate a incêndio para shopping center com área de 25.000m². O sistema inclui bombas de incêndio redundantes com acionamento automático.',
    details: ['Bombas de incêndio 50CV', 'Rede de hidrantes', 'Sprinklers automáticos', 'Central de alarme endereçável', 'Detectores de fumaça', 'Treinamento brigada'],
    year: '2022',
    location: 'Salvador, BA',
    client: 'Shopping Center Bahia',
    duration: '5 meses'
  },
  {
    id: 6,
    title: 'Controle de Acesso',
    category: 'automacao',
    icon: Fingerprint,
    color: 'bg-indigo-500',
    image: '/portfolio/controle-acesso.png',
    description: 'Sistema de controle de acesso com reconhecimento facial e biometria para empresa de tecnologia.',
    fullDescription: 'Implementação de sistema de controle de acesso inteligente para empresa de tecnologia com múltiplos pontos de acesso. O sistema integra reconhecimento facial de última geração.',
    details: ['Reconhecimento Facial AI', 'Biometria Digital', 'TAG/RFID', 'Integração CFTV', 'Software de gestão', 'Relatórios de acesso'],
    year: '2024',
    location: 'Salvador, BA',
    client: 'Tech Solutions Bahia',
    duration: '4 semanas'
  },
  {
    id: 7,
    title: 'Fibra Óptica Empresarial',
    category: 'automacao',
    icon: Wifi,
    color: 'bg-cyan-500',
    image: '/portfolio/fibra-optica.png',
    description: 'Infraestrutura de fibra óptica para data center empresarial.',
    fullDescription: 'Projeto e instalação de infraestrutura de fibra óptica para data center empresarial com alta disponibilidade. Foram utilizados cabos de fibra óptica multimodo e monomodo.',
    details: ['FTTH empresarial', 'Fusão de fibras certificada', 'Testes OTDR', 'Certificação ANSI/TIA', 'Rack 42U completo', 'Documentação técnica'],
    year: '2024',
    location: 'Campos - BA',
    client: 'Data Center Solutions',
    duration: '3 semanas'
  },
  {
    id: 8,
    title: 'Rede Estruturada',
    category: 'automacao',
    icon: Network,
    color: 'bg-teal-500',
    image: '/portfolio/rede-estruturada.png',
    description: 'Cabeamento estruturado para edifício comercial com 15 andares.',
    fullDescription: 'Implantação completa de infraestrutura de cabeamento estruturado para edifício comercial de 15 andares. O projeto contempla cabeamento Cat6A para dados e fibra óptica.',
    details: ['Cabeamento Cat6A', 'Fibra óptica backbone', 'Infraestrutura VoIP', 'Sala TI por andar', 'Certificação completa', 'Manutenção preventiva'],
    year: '2023',
    location: 'Salvador, BA',
    client: 'Torre Empresarial Norte',
    duration: '2 meses'
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState('todos');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = activeCategory === 'todos' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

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
  }, [activeCategory]);

  return (
    <>
      <section 
        ref={sectionRef}
        id="portfolio" 
        className="py-20 lg:py-32 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <Badge className="animate-on-scroll opacity-0 mb-4 bg-primary/10 text-primary">
              Portfólio
            </Badge>
            <h2 className="animate-on-scroll opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Projetos Realizados
            </h2>
            <p className="animate-on-scroll opacity-0 text-lg text-gray-600 max-w-2xl mx-auto">
              Conheça alguns dos nossos projetos mais recentes. Cada trabalho é executado 
              com qualidade, segurança e conformidade técnica.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? 'default' : 'outline'}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  'rounded-full transition-all',
                  activeCategory === category.id 
                    ? 'bg-primary text-white' 
                    : 'border-gray-300 hover:border-primary hover:text-primary'
                )}
              >
                {category.label}
              </Button>
            ))}
          </div>

          {/* Projects Grid */}
          <div key={activeCategory} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <Card 
                key={project.id}
                className="group cursor-pointer border-0 shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500"
                onClick={() => setSelectedProject(project)}
              >
                {/* Project Header with Image */}
                <div className="relative overflow-hidden h-48">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-all duration-500 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  
                  {/* Year Badge */}
                  <Badge className="absolute top-4 right-4 bg-white/20 text-white border-white/30">
                    {project.year}
                  </Badge>
                  
                  {/* Icon badge */}
                  <div className={cn(
                    'absolute top-4 left-4 w-10 h-10 rounded-lg flex items-center justify-center',
                    project.color
                  )}>
                    <project.icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Title overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                    <p className="text-white/70 text-sm">{project.location}</p>
                  </div>
                </div>

                <CardContent className="p-6">
                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Details */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.details.slice(0, 3).map((detail, idx) => (
                      <Badge 
                        key={idx}
                        variant="outline"
                        className="text-xs border-gray-200 bg-gray-50"
                      >
                        {detail}
                      </Badge>
                    ))}
                    {project.details.length > 3 && (
                      <Badge variant="outline" className="text-xs border-primary text-primary">
                        +{project.details.length - 3}
                      </Badge>
                    )}
                  </div>

                  {/* View More */}
                  <Button 
                    variant="ghost" 
                    className="w-full justify-between text-primary hover:text-primary hover:bg-primary/5"
                  >
                    Ver Detalhes
                    <Eye className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Card className="inline-block bg-gradient-to-r from-primary to-blue-600 border-0 shadow-xl">
              <CardContent className="p-8">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div className="text-left">
                    <h3 className="text-xl font-bold text-white mb-2">
                      Tem um projeto em mente?
                    </h3>
                    <p className="text-white/80 text-sm">
                      Entre em contato para discutirmos seu projeto
                    </p>
                  </div>
                  <Button 
                    size="lg"
                    onClick={() => {
                      const element = document.querySelector('#contato');
                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-white text-primary hover:bg-white/90 shrink-0"
                  >
                    Solicitar Orçamento
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'w-12 h-12 rounded-xl flex items-center justify-center',
                    selectedProject.color
                  )}>
                    <selectedProject.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <DialogTitle className="text-xl">{selectedProject.title}</DialogTitle>
                    <DialogDescription className="flex items-center gap-4 mt-1">
                      <span className="flex items-center gap-1 text-sm">
                        <MapPin className="w-3.5 h-3.5" />
                        {selectedProject.location}
                      </span>
                      <span className="flex items-center gap-1 text-sm">
                        <Calendar className="w-3.5 h-3.5" />
                        {selectedProject.year}
                      </span>
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Project Image */}
                <div className="relative h-64 rounded-xl overflow-hidden">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Project Info Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <Card className="bg-gray-50 border-0">
                    <CardContent className="p-4 text-center">
                      <p className="text-xs text-gray-500 mb-1">Cliente</p>
                      <p className="font-semibold text-gray-900 text-sm">{selectedProject.client}</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-gray-50 border-0">
                    <CardContent className="p-4 text-center">
                      <p className="text-xs text-gray-500 mb-1">Duração</p>
                      <p className="font-semibold text-gray-900 text-sm">{selectedProject.duration}</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-gray-50 border-0">
                    <CardContent className="p-4 text-center">
                      <p className="text-xs text-gray-500 mb-1">Categoria</p>
                      <p className="font-semibold text-gray-900 text-sm capitalize">{selectedProject.category}</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Full Description */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Descrição do Projeto</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {selectedProject.fullDescription}
                  </p>
                </div>

                {/* Details List */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Itens Executados</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedProject.details.map((detail, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg"
                      >
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                  <Button 
                    className="flex-1 bg-primary hover:bg-primary/90"
                    onClick={() => {
                      setSelectedProject(null);
                      setTimeout(() => {
                        const element = document.querySelector('#contato');
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Solicitar Projeto Similar
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => setSelectedProject(null)}
                  >
                    Fechar
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
