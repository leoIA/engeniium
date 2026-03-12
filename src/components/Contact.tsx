'use client';

import { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send,
  MessageCircle,
  Clock,
  CheckCircle,
  Loader2,
  Zap,
  Shield,
  Building2,
  Award
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const services = [
  'Instalações Elétricas',
  'Painéis Elétricos',
  'Sistema SPDA',
  'CFTV',
  'Controle de Acesso',
  'Sistema de Incêndio',
  'Fibra Óptica',
  'Infraestrutura',
  'Manutenção Preventiva',
  'Consultoria Técnica',
  'Outro',
];

const contactInfo = [
  {
    icon: Phone,
    title: 'WhatsApp',
    value: '(71) 99178-2319',
    href: 'https://wa.me/5571991782319',
    color: 'text-green-500',
    bgColor: 'bg-green-50',
    description: 'Resposta rápida'
  },
  {
    icon: Mail,
    title: 'E-mail',
    value: 'leog3@live.com',
    href: 'mailto:leog3@live.com',
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
    description: 'Para propostas detalhadas'
  },
  {
    icon: MapPin,
    title: 'Localização',
    value: 'Salvador - BA',
    href: null,
    color: 'text-red-500',
    bgColor: 'bg-red-50',
    description: 'Atendimento regional'
  },
  {
    icon: Clock,
    title: 'Horário',
    value: 'Seg - Sex: 8h às 18h',
    href: null,
    color: 'text-orange-500',
    bgColor: 'bg-orange-50',
    description: 'Horário comercial'
  },
];

const stats = [
  { value: '15+', label: 'Anos de Experiência', icon: Award },
  { value: '200+', label: 'Projetos Realizados', icon: Zap },
  { value: '80+', label: 'Clientes Atendidos', icon: Building2 },
  { value: '100%', label: 'Conformidade', icon: Shield },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const { toast } = useToast();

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simular envio
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast({
      title: "Mensagem enviada com sucesso!",
      description: "Entraremos em contato em breve. Obrigado pelo interesse!",
    });

    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
    setIsSubmitting(false);
  };

  return (
    <section 
      ref={sectionRef}
      id="contato" 
      className="py-20 lg:py-32 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="animate-on-scroll opacity-0 mb-4 bg-primary/10 text-primary">
            Contato
          </Badge>
          <h2 className="animate-on-scroll opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Fale Conosco
          </h2>
          <p className="animate-on-scroll opacity-0 text-lg text-gray-600 max-w-2xl mx-auto">
            Entre em contato para solicitar um orçamento ou tirar suas dúvidas. 
            Respondemos em até 24 horas úteis.
          </p>
        </div>

        {/* Stats */}
        <div className="animate-on-scroll opacity-0 grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, index) => (
            <Card 
              key={index}
              className="text-center p-4 border-0 shadow-lg hover:shadow-xl transition-shadow bg-white"
            >
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="animate-on-scroll opacity-0 shadow-2xl border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-blue-600 p-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Send className="w-5 h-5" />
                Envie sua Mensagem
              </h3>
              <p className="text-white/80 text-sm mt-1">
                Preencha o formulário abaixo
              </p>
            </div>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome completo *</Label>
                    <Input
                      id="name"
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                      className="border-gray-200 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone *</Label>
                    <Input
                      id="phone"
                      placeholder="(71) 99999-9999"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      required
                      className="border-gray-200 focus:border-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">E-mail *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="border-gray-200 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service">Tipo de Serviço</Label>
                  <Select 
                    value={formData.service} 
                    onValueChange={(value) => setFormData({...formData, service: value})}
                  >
                    <SelectTrigger className="border-gray-200 focus:border-primary">
                      <SelectValue placeholder="Selecione um serviço" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service, index) => (
                        <SelectItem key={index} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Mensagem *</Label>
                  <Textarea
                    id="message"
                    placeholder="Descreva seu projeto ou necessidade..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    className="border-gray-200 focus:border-primary resize-none"
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Enviar Mensagem
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Contact Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <Card 
                  key={index}
                  className={cn(
                    'animate-on-scroll opacity-0 hover:shadow-lg transition-all duration-300',
                    info.href && 'cursor-pointer hover:-translate-y-1'
                  )}
                  style={{ animationDelay: `${0.1 * index}s` }}
                >
                  <CardContent className="p-5">
                    {info.href ? (
                      <a 
                        href={info.href}
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="block"
                      >
                        <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mb-3', info.bgColor)}>
                          <info.icon className={cn('w-6 h-6', info.color)} />
                        </div>
                        <p className="text-xs text-gray-500 mb-1">{info.title}</p>
                        <p className="font-semibold text-gray-900 hover:text-primary transition-colors">
                          {info.value}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">{info.description}</p>
                      </a>
                    ) : (
                      <div>
                        <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mb-3', info.bgColor)}>
                          <info.icon className={cn('w-6 h-6', info.color)} />
                        </div>
                        <p className="text-xs text-gray-500 mb-1">{info.title}</p>
                        <p className="font-semibold text-gray-900">{info.value}</p>
                        <p className="text-xs text-gray-400 mt-1">{info.description}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <Card 
              className="animate-on-scroll opacity-0 bg-gradient-to-r from-green-500 to-green-600 border-0 overflow-hidden shadow-xl"
              style={{ animationDelay: '0.4s' }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-white">
                    <h3 className="text-xl font-bold mb-2">
                      Atendimento via WhatsApp
                    </h3>
                    <p className="text-white/80 mb-4">
                      Prefere um atendimento mais rápido? Clique no botão abaixo 
                      para iniciar uma conversa diretamente no WhatsApp.
                    </p>
                    <a 
                      href="https://wa.me/5571991782319?text=Olá! Vim pelo site e gostaria de solicitar um orçamento."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="bg-white text-green-600 hover:bg-white/90">
                        <MessageCircle className="w-5 h-5 mr-2" />
                        Iniciar Conversa
                      </Button>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Location Card */}
            <Card 
              className="animate-on-scroll opacity-0 overflow-hidden shadow-xl"
              style={{ animationDelay: '0.5s' }}
            >
              <CardContent className="p-0">
                <div className="h-64 bg-gradient-to-br from-blue-500 to-blue-700 relative flex items-center justify-center">
                  <div className="text-center text-white">
                    <MapPin className="w-12 h-12 mx-auto mb-4" />
                    <h4 className="text-xl font-bold mb-2">Salvador - BA</h4>
                    <p className="text-white/80 text-sm mb-4">Atendimento em toda região metropolitana</p>
                    <a 
                      href="https://www.google.com/maps/place/Salvador,+BA" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                        Ver no Mapa
                      </Button>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
