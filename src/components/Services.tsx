'use client';

import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Zap, 
  LayoutDashboard, 
  Shield, 
  Video, 
  Flame, 
  Network,
  Fingerprint,
  ArrowRight,
  CheckCircle,
  Cpu,
  Wifi,
  Lock
} from 'lucide-react';
import Image from 'next/image';

const services = [
  {
    icon: Zap,
    title: 'Instalações Elétricas',
    description: 'Instalações completas residenciais, comerciais e industriais conforme NBR 5410. Projeto executivo, execução e manutenção preventiva e corretiva.',
    features: ['Projetos elétricos', 'Instalações prediais', 'Manutenção preventiva', 'Reformas e ampliações'],
    color: 'bg-blue-500',
    lightColor: 'bg-blue-50',
    textColor: 'text-blue-600',
    image: '/services/instalacoes-eletricas.png'
  },
  {
    icon: LayoutDashboard,
    title: 'Painéis Elétricos',
    description: 'Montagem e manutenção de quadros de distribuição, painéis de comando e centros de medição. Diagramas unifilares e multifilares.',
    features: ['Quadros de distribuição', 'Painéis de comando', 'Centros de medição', 'Automação'],
    color: 'bg-emerald-500',
    lightColor: 'bg-emerald-50',
    textColor: 'text-emerald-600',
    image: '/services/paineis-eletricos.png'
  },
  {
    icon: Shield,
    title: 'Sistema SPDA',
    description: 'Sistemas de proteção contra descargas atmosféricas conforme NBR 5419. Projeto, instalação e medição de resistência de aterramento.',
    features: ['Projetos SPDA', 'Instalação de captores', 'Aterramento', 'Laudos técnicos'],
    color: 'bg-purple-500',
    lightColor: 'bg-purple-50',
    textColor: 'text-purple-600',
    image: '/services/spda.png'
  },
  {
    icon: Video,
    title: 'CFTV',
    description: 'Sistemas de câmeras de segurança para monitoramento 24h. Instalação, configuração e manutenção de sistemas de vigilância.',
    features: ['Câmeras IP', 'DVR/NVR', 'Monitoramento remoto', 'Cabeamento estruturado'],
    color: 'bg-orange-500',
    lightColor: 'bg-orange-50',
    textColor: 'text-orange-600',
    image: '/services/cftv.png'
  },
  {
    icon: Flame,
    title: 'Sistema de Incêndio',
    description: 'Sistemas de combate a incêndio, bombas de incêndio, hidrantes e sprinklers. Projeto e instalação conforme normas ABNT.',
    features: ['Bombas de incêndio', 'Hidrantes', 'Sprinklers', 'Alarmes de incêndio'],
    color: 'bg-red-500',
    lightColor: 'bg-red-50',
    textColor: 'text-red-600',
    image: '/services/incendio.png'
  },
  {
    icon: Network,
    title: 'Infraestrutura',
    description: 'Rede estruturada, infraestrutura elétrica para TI, data centers e salas de servidores. Cabeamento e organização.',
    features: ['Cabeamento estruturado', 'Data centers', 'Infraestrutura TI', 'Organização de racks'],
    color: 'bg-cyan-500',
    lightColor: 'bg-cyan-50',
    textColor: 'text-cyan-600',
    image: '/services/infraestrutura.png'
  },
  {
    icon: Fingerprint,
    title: 'Controle de Acesso',
    description: 'Sistemas modernos de controle de acesso com reconhecimento facial, biometria digital, TAG/RFID e senha. Segurança inteligente.',
    features: ['Reconhecimento Facial', 'Biometria Digital', 'TAG/RFID', 'Senha e Cartão'],
    color: 'bg-indigo-500',
    lightColor: 'bg-indigo-50',
    textColor: 'text-indigo-600',
    image: '/services/controle-acesso.png'
  },
  {
    icon: Wifi,
    title: 'Fibra Óptica',
    description: 'Instalação e manutenção de redes de fibra óptica para internet de alta velocidade. Fusão, testes e certificação.',
    features: ['FTTH/FTTB', 'Fusão de fibras', 'Testes OTDR', 'Certificação'],
    color: 'bg-teal-500',
    lightColor: 'bg-teal-50',
    textColor: 'text-teal-600',
    image: '/services/fibra-optica.png'
  }
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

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

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="servicos" 
      className="py-20 lg:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="animate-on-scroll opacity-0 mb-4 bg-orange-100 text-orange-600">
            Serviços
          </Badge>
          <h2 className="animate-on-scroll opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Soluções em Eletrotécnica
          </h2>
          <p className="animate-on-scroll opacity-0 text-lg text-gray-600 max-w-2xl mx-auto">
            Oferecemos uma gama completa de serviços de eletrotécnica com qualidade, 
            segurança e conformidade com todas as normas técnicas vigentes.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="animate-on-scroll opacity-0 group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500"
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              <div className="flex flex-col md:flex-row">
                {/* Image */}
                <div className="relative w-full md:w-2/5 h-48 md:h-auto overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${service.color}/60 mix-blend-multiply`} />
                  <div className={`absolute top-4 left-4 w-12 h-12 rounded-xl ${service.color} flex items-center justify-center shadow-lg`}>
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                {/* Content */}
                <CardContent className="flex-1 p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  
                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {service.features.map((feature, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* CTA */}
                  <Button 
                    variant="ghost" 
                    className={`w-full justify-between ${service.textColor} hover:${service.textColor} hover:${service.lightColor}`}
                    onClick={() => scrollToSection('#contato')}
                  >
                    Solicitar Orçamento
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="animate-on-scroll opacity-0 mt-16 text-center">
          <div className="bg-gradient-to-r from-primary to-blue-600 rounded-2xl p-8 lg:p-12 text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                Precisa de um projeto personalizado?
              </h3>
              <p className="text-white/80 mb-6 max-w-2xl mx-auto">
                Entre em contato para discutir suas necessidades. Oferecemos soluções 
                personalizadas para cada tipo de projeto elétrico, incluindo automação 
                residencial, controle de acesso e infraestrutura de rede.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  onClick={() => scrollToSection('#contato')}
                  className="bg-white text-primary hover:bg-white/90"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Fale Conosco
                </Button>
                <a 
                  href="https://wa.me/5571991782319?text=Olá! Vim pelo site e gostaria de solicitar um orçamento."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button 
                    size="lg"
                    variant="outline"
                    className="bg-transparent border-white text-white hover:bg-white/10"
                  >
                    <Lock className="w-5 h-5 mr-2" />
                    WhatsApp Direto
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
