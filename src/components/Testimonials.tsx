'use client';

import { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Star, 
  Quote,
  ChevronLeft,
  ChevronRight,
  Building2
} from 'lucide-react';
import { cn } from '@/lib/utils';

const testimonials = [
  {
    name: 'Carlos Eduardo Silva',
    role: 'Gerente de Operações',
    company: 'Indústria Bahia Ltda',
    avatar: 'CS',
    rating: 5,
    text: 'O Leandro executou todo o projeto elétrico da nossa nova unidade industrial. Profissional extremamente competente e atencioso. A instalação ficou impecável e dentro do prazo. Recomendo fortemente seus serviços para quem busca qualidade e conformidade com normas.',
  },
  {
    name: 'Ana Paula Santos',
    role: 'Síndica',
    company: 'Condomínio Ed. Atlântico',
    avatar: 'AS',
    rating: 5,
    text: 'Contratamos o Leandro para instalar o sistema de CFTV e fazer a manutenção elétrica do nosso condomínio. O trabalho foi excepcional, desde o planejamento até a execução final. Preço justo e qualidade impecável. Todos os moradores ficaram satisfeitos.',
  },
  {
    name: 'Roberto Fernandes',
    role: 'Diretor',
    company: 'RF Comércio e Serviços',
    avatar: 'RF',
    rating: 5,
    text: 'Excelente profissional! Fez a instalação do sistema SPDA do nosso prédio comercial seguindo rigorosamente a NBR 5419. Apresentou laudos técnicos completos e garantiu toda a documentação necessária. Muito profissional e ético.',
  },
  {
    name: 'Márcia Oliveira',
    role: 'Proprietária',
    company: 'Clínica Saúde Total',
    avatar: 'MO',
    rating: 5,
    text: 'Precisávamos de uma reforma elétrica completa na nossa clínica e o Leandro fez um trabalho extraordinário. Desde o projeto até a execução, tudo foi feito com muito profissionalismo. A qualidade do serviço superou nossas expectativas.',
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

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

  useEffect(() => {
    if (!isAutoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const goToPrev = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section 
      ref={sectionRef}
      className="py-20 lg:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="animate-on-scroll opacity-0 mb-4 bg-orange-100 text-orange-600">
            Depoimentos
          </Badge>
          <h2 className="animate-on-scroll opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="animate-on-scroll opacity-0 text-lg text-gray-600 max-w-2xl mx-auto">
            A satisfação dos nossos clientes é nossa maior conquista. 
            Veja o que dizem sobre nossos serviços.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="animate-on-scroll opacity-0 relative max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <Card className="bg-gradient-to-br from-primary to-blue-700 border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-8 lg:p-12 relative">
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-16 h-16 text-white/10" />
              
              <div className="relative z-10">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i}
                      className={cn(
                        'w-5 h-5',
                        i < testimonials[currentIndex].rating 
                          ? 'text-yellow-400 fill-yellow-400' 
                          : 'text-gray-300'
                      )}
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-white/90 text-lg lg:text-xl leading-relaxed mb-8">
                  &ldquo;{testimonials[currentIndex].text}&rdquo;
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <Avatar className="w-14 h-14 border-2 border-white/30">
                    <AvatarFallback className="bg-white/20 text-white font-bold text-lg">
                      {testimonials[currentIndex].avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold text-white text-lg">
                      {testimonials[currentIndex].name}
                    </p>
                    <p className="text-white/70 text-sm">
                      {testimonials[currentIndex].role}
                    </p>
                    <p className="text-white/50 text-sm flex items-center gap-1">
                      <Building2 className="w-3 h-3" />
                      {testimonials[currentIndex].company}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrev}
              className="rounded-full"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoPlay(false);
                    setCurrentIndex(index);
                  }}
                  className={cn(
                    'w-2.5 h-2.5 rounded-full transition-all',
                    index === currentIndex 
                      ? 'bg-primary w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  )}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="rounded-full"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="animate-on-scroll opacity-0 grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {[
            { value: '50+', label: 'Clientes Atendidos' },
            { value: '100+', label: 'Projetos Realizados' },
            { value: '5.0', label: 'Avaliação Média' },
            { value: '100%', label: 'Satisfação' },
          ].map((stat, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
              <p className="text-3xl font-bold text-primary mb-2">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
