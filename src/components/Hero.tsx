'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { 
  Zap, 
  Shield, 
  Building2, 
  Video,
  Award,
  ChevronDown,
  Phone,
  ArrowRight,
  Fingerprint,
  Wifi,
  Flame,
  Play
} from 'lucide-react';
import { cn } from '@/lib/utils';

const stats = [
  { value: '15+', label: 'Anos de Experiência', icon: Award },
  { value: '200+', label: 'Projetos Realizados', icon: Zap },
  { value: '80+', label: 'Clientes Satisfeitos', icon: Shield },
  { value: '100%', label: 'Conformidade NR', icon: Building2 },
];

const features = [
  { 
    icon: Zap, 
    title: 'Instalações Elétricas',
    description: 'Residenciais, comerciais e industriais',
    color: 'bg-blue-500',
    hoverColor: 'group-hover:bg-blue-600'
  },
  { 
    icon: Shield, 
    title: 'Segurança NR10',
    description: 'Normas regulamentadoras',
    color: 'bg-green-500',
    hoverColor: 'group-hover:bg-green-600'
  },
  { 
    icon: Building2, 
    title: 'Trabalho em Altura',
    description: 'NR35 certificada',
    color: 'bg-orange-500',
    hoverColor: 'group-hover:bg-orange-600'
  },
  { 
    icon: Video, 
    title: 'CFTV / Controle de Acesso',
    description: 'Segurança inteligente',
    color: 'bg-purple-500',
    hoverColor: 'group-hover:bg-purple-600'
  },
];

const services = [
  { icon: Fingerprint, label: 'Biometria', color: 'text-indigo-400' },
  { icon: Wifi, label: 'Fibra Óptica', color: 'text-cyan-400' },
  { icon: Flame, label: 'Combate Incêndio', color: 'text-red-400' },
  { icon: Shield, label: 'SPDA', color: 'text-purple-400' },
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [currentStat, setCurrentStat] = useState(0);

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

    const elements = heroRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={heroRef}
      id="inicio" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/hero-banner.png"
          alt="Sistemas de Segurança e Internet"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-slate-900/40" />
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badges */}
            <div className="animate-on-scroll opacity-0 flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Award className="w-4 h-4 text-orange-400" />
                <span className="text-white/90 text-sm font-medium">CRT-BA 03535333512</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-green-500/20 backdrop-blur-sm rounded-full px-4 py-2 border border-green-500/30">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-300 text-sm font-medium">Disponível</span>
              </div>
            </div>

            {/* Main Title */}
            <h1 className="animate-on-scroll opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Leandro Souza
              <span className="block text-2xl sm:text-3xl lg:text-4xl font-normal text-white/80 mt-2">
                Técnico em Eletrotécnica
              </span>
            </h1>

            {/* Location */}
            <p className="animate-on-scroll opacity-0 text-lg sm:text-xl text-white/70 mb-4">
              Supervisor de Instalações |{' '}
              <span className="text-orange-400 font-semibold">Salvador - BA</span>
            </p>

            {/* Description */}
            <p className="animate-on-scroll opacity-0 text-white/60 max-w-xl mx-auto lg:mx-0 mb-6 leading-relaxed">
              Especialista em instalações elétricas industriais e comerciais, sistemas de proteção 
              contra descargas atmosféricas (SPDA), CFTV, controle de acesso, fibra óptica e 
              sistemas de combate a incêndio. Mais de 15 anos de experiência garantindo qualidade e segurança.
            </p>

            {/* Services Tags */}
            <div className="animate-on-scroll opacity-0 flex flex-wrap justify-center lg:justify-start gap-2 mb-8">
              {services.map((service, index) => (
                <span 
                  key={index}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 backdrop-blur rounded-lg border border-white/10"
                >
                  <service.icon className={`w-4 h-4 ${service.color}`} />
                  <span className="text-sm text-white/80">{service.label}</span>
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="animate-on-scroll opacity-0 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Button 
                size="lg"
                onClick={() => scrollToSection('#contato')}
                className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-8 py-6 shadow-lg shadow-orange-500/25"
              >
                <Phone className="w-5 h-5 mr-2" />
                Solicitar Orçamento
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('#servicos')}
                className="bg-white/10 backdrop-blur border-white/30 text-white hover:bg-white/20 text-lg px-8 py-6"
              >
                <Play className="w-5 h-5 mr-2" />
                Ver Serviços
              </Button>
            </div>

            {/* Stats */}
            <div className="animate-on-scroll opacity-0 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className={cn(
                    "relative overflow-hidden rounded-xl p-4 text-center transition-all duration-500",
                    index === currentStat 
                      ? "bg-gradient-to-r from-orange-500/20 to-orange-500/10 border border-orange-500/30" 
                      : "bg-white/10 backdrop-blur-sm border border-white/10"
                  )}
                >
                  <stat.icon className={cn(
                    "w-5 h-5 mx-auto mb-2",
                    index === currentStat ? "text-orange-400" : "text-white/50"
                  )} />
                  <p className={cn(
                    "text-2xl sm:text-3xl font-bold",
                    index === currentStat ? "text-orange-400" : "text-white"
                  )}>
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-white/60 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <Card 
                  key={index}
                  className="animate-on-scroll opacity-0 group bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/10"
                  style={{ animationDelay: `${0.1 * (index + 1)}s` }}
                >
                  <CardContent className="p-6">
                    <div className={cn(
                      'w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300',
                      feature.color,
                      feature.hoverColor
                    )}>
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-white/60">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Floating certification badge */}
            <div className="mt-6 animate-on-scroll opacity-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-md rounded-xl p-4 border border-green-500/30">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-white font-semibold">Certificado Profissional</p>
                  <p className="text-white/60 text-sm">NR10, NR35, NBR 5410, NBR 5419</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <button 
          onClick={() => scrollToSection('#sobre')}
          className="flex flex-col items-center text-white/60 hover:text-white transition-colors"
        >
          <span className="text-sm mb-2">Role para baixo</span>
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}
