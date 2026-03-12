'use client';

import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Award, 
  Calendar, 
  MapPin, 
  Briefcase,
  CheckCircle,
  Shield,
  FileText,
  Zap,
  Users,
  Phone,
  Mail,
  Clock,
  Cpu,
  Wifi,
  Flame,
  Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';

const certifications = [
  { 
    name: 'NR10', 
    description: 'Segurança em Instalações Elétricas',
    color: 'bg-green-500',
    icon: Shield,
    bgColor: 'bg-green-50'
  },
  { 
    name: 'NR35', 
    description: 'Trabalho em Altura',
    color: 'bg-orange-500',
    icon: Zap,
    bgColor: 'bg-orange-50'
  },
  { 
    name: 'NBR 5410', 
    description: 'Instalações Elétricas de Baixa Tensão',
    color: 'bg-blue-500',
    icon: FileText,
    bgColor: 'bg-blue-50'
  },
  { 
    name: 'NBR 5419', 
    description: 'Proteção contra Descargas Atmosféricas',
    color: 'bg-purple-500',
    icon: Shield,
    bgColor: 'bg-purple-50'
  },
];

const timeline = [
  { year: '2008', title: 'Início da Carreira', description: 'Primeiros passos na área de eletrotécnica em Salvador', icon: Zap },
  { year: '2012', title: 'Especialização Industrial', description: 'Foco em instalações industriais e painéis elétricos', icon: Briefcase },
  { year: '2016', title: 'Certificação SPDA', description: 'Especialização em sistemas de proteção atmosférica', icon: Shield },
  { year: '2020', title: 'Supervisor de Instalações', description: 'Liderança de equipes e grandes projetos industriais', icon: Users },
  { year: '2024', title: 'Consultoria Técnica', description: 'Assessoria completa em projetos elétricos e automação', icon: Award },
];

const specialties = [
  { name: 'Instalações Elétricas Industriais', icon: Zap },
  { name: 'Sistemas SPDA', icon: Shield },
  { name: 'CFTV e Controle de Acesso', icon: FileText },
  { name: 'Painéis Elétricos', icon: Briefcase },
  { name: 'Sistemas de Incêndio', icon: Zap },
  { name: 'Fibra Óptica', icon: Users },
];

const contactInfo = [
  { icon: Phone, label: 'WhatsApp', value: '(71) 99178-2319', color: 'text-green-500' },
  { icon: Mail, label: 'E-mail', value: 'leog3@live.com', color: 'text-blue-500' },
  { icon: MapPin, label: 'Localização', value: 'Salvador - BA', color: 'text-red-500' },
  { icon: Clock, label: 'Atendimento', value: 'Seg-Sex: 8h às 18h', color: 'text-orange-500' },
];

export default function About() {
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

  return (
    <section 
      ref={sectionRef}
      id="sobre" 
      className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="animate-on-scroll opacity-0 mb-4 bg-primary/10 text-primary">
            Sobre Mim
          </Badge>
          <h2 className="animate-on-scroll opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Conheça o Profissional
          </h2>
          <p className="animate-on-scroll opacity-0 text-lg text-gray-600 max-w-2xl mx-auto">
            Mais de 15 anos de experiência em eletrotécnica, com foco em qualidade, 
            segurança e conformidade com normas técnicas.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Photo and Info */}
          <div className="space-y-8">
            {/* Professional Card */}
            <Card className="animate-on-scroll opacity-0 overflow-hidden shadow-xl">
              <div className="relative">
                {/* Professional background with icons */}
                <div className="relative h-80 bg-gradient-to-br from-primary via-blue-600 to-blue-700 overflow-hidden">
                  {/* Animated background icons */}
                  <div className="absolute inset-0 opacity-10">
                    <Zap className="absolute top-8 left-8 w-16 h-16 text-white" />
                    <Shield className="absolute top-20 right-12 w-12 h-12 text-white" />
                    <Cpu className="absolute bottom-32 left-16 w-14 h-14 text-white" />
                    <Wifi className="absolute top-16 left-1/2 w-10 h-10 text-white" />
                    <Settings className="absolute bottom-24 right-20 w-12 h-12 text-white" />
                    <Flame className="absolute bottom-40 right-8 w-10 h-10 text-white" />
                  </div>
                  
                  {/* Central profile area */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-28 h-28 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white/40 flex items-center justify-center mx-auto mb-4 shadow-2xl">
                        <Zap className="w-14 h-14 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">Leandro Souza</h3>
                      <p className="text-white/80 text-lg">Técnico em Eletrotécnica</p>
                      <div className="mt-3 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5">
                        <Shield className="w-4 h-4 text-orange-300" />
                        <span className="text-white text-sm font-medium">CRT-BA: 03535333512</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                </div>
              </div>
              
              <CardContent className="p-6">
                {/* Professional Summary */}
                <div className="text-center mb-4">
                  <p className="text-gray-600 text-sm">Supervisor de Instalações</p>
                  <p className="text-gray-500 text-xs mt-1">Mais de 15 anos de experiência</p>
                </div>
                
                {/* Contact Info */}
                <div className="grid grid-cols-2 gap-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <info.icon className={cn('w-4 h-4', info.color)} />
                      <div>
                        <p className="text-xs text-gray-500">{info.label}</p>
                        <p className="text-sm font-medium text-gray-900">{info.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Certifications */}
            <div className="animate-on-scroll opacity-0">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                Certificações e Normas
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <Card 
                    key={index}
                    className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          'w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110',
                          cert.color
                        )}>
                          <cert.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{cert.name}</p>
                          <p className="text-xs text-gray-500 mt-1">{cert.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Timeline and Specialties */}
          <div className="space-y-8">
            {/* Description */}
            <Card className="animate-on-scroll opacity-0 shadow-lg border-0">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  Profissional Qualificado
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Sou técnico em eletrotécnica com ampla experiência em projetos elétricos 
                  industriais e comerciais. Atuo na supervisão de instalações, garantindo 
                  que todos os serviços sigam rigorosamente as normas técnicas vigentes, 
                  especialmente a NBR 5410 e NBR 5419.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Minha trajetória inclui a execução de projetos complexos como sistemas 
                  SPDA, instalações de CFTV, painéis elétricos industriais, sistemas de 
                  controle de acesso com biometria, fibra óptica e sistemas de combate a incêndio. 
                  Busco sempre entregar soluções seguras, eficientes e dentro dos prazos estabelecidos.
                </p>
              </CardContent>
            </Card>

            {/* Timeline */}
            <div className="animate-on-scroll opacity-0">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Trajetória Profissional
              </h3>
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-blue-500 to-orange-500" />
                
                {timeline.map((item, index) => (
                  <div 
                    key={index}
                    className="flex gap-6 pb-8 last:pb-0 relative"
                  >
                    {/* Timeline dot */}
                    <div className="relative z-10">
                      <div className={cn(
                        'w-12 h-12 rounded-full flex items-center justify-center',
                        index === timeline.length - 1 ? 'bg-orange-500' : 'bg-primary'
                      )}>
                        <item.icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    
                    {/* Timeline content */}
                    <div className="flex-1 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
                      <Badge 
                        variant="outline" 
                        className={cn(
                          'mb-2',
                          index === timeline.length - 1 
                            ? 'border-orange-500 text-orange-600' 
                            : 'border-primary text-primary'
                        )}
                      >
                        {item.year}
                      </Badge>
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Specialties */}
            <Card className="animate-on-scroll opacity-0 shadow-lg border-0">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Áreas de Especialidade
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {specialties.map((specialty, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-primary/5 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <specialty.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{specialty.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
