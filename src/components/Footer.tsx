'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { 
  Zap, 
  Phone, 
  Mail, 
  MapPin, 
  Linkedin, 
  ArrowUp,
  Shield,
  ExternalLink,
  Send,
  Clock,
  Award,
  Fingerprint,
  Wifi
} from 'lucide-react';

const services = [
  'Instalações Elétricas',
  'Painéis Elétricos',
  'Sistema SPDA',
  'CFTV',
  'Controle de Acesso',
  'Sistema de Incêndio',
  'Fibra Óptica',
  'Infraestrutura',
];

const quickLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#ferramentas', label: 'Ferramentas' },
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#contato', label: 'Contato' },
];

const certifications = [
  { name: 'NR10', color: 'bg-green-500' },
  { name: 'NR35', color: 'bg-orange-500' },
  { name: 'NBR 5410', color: 'bg-blue-500' },
  { name: 'NBR 5419', color: 'bg-purple-500' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/30">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-white">Leandro Souza</h3>
                <p className="text-sm text-slate-400">Técnico em Eletrotécnica</p>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Profissional com mais de 15 anos de experiência em instalações elétricas, 
              SPDA, CFTV, controle de acesso e sistemas de incêndio. Atendendo Salvador 
              e região metropolitana com qualidade e segurança.
            </p>

            {/* CRT Badge */}
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 mb-6 border border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Registro Profissional CRT</p>
                  <p className="text-lg font-bold text-white">03535333512</p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap gap-2">
              {certifications.map((cert, index) => (
                <Badge 
                  key={index}
                  className={`${cert.color} text-white border-0 hover:opacity-90 transition-opacity`}
                >
                  {cert.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg text-white mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Links Rápidos
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary group-hover:bg-orange-500 transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg text-white mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Serviços
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection('#servicos')}
                    className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group text-left"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary group-hover:bg-orange-500 transition-colors flex-shrink-0" />
                    <span>{service}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg text-white mb-6 flex items-center gap-2">
              <Phone className="w-5 h-5 text-primary" />
              Contato
            </h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="https://wa.me/5571991782319"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-400 hover:text-green-400 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                    <Phone className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">WhatsApp</p>
                    <p className="font-medium">(71) 99178-2319</p>
                  </div>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:leog3@live.com"
                  className="flex items-center gap-3 text-slate-400 hover:text-blue-400 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <Mail className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">E-mail</p>
                    <p className="font-medium">leog3@live.com</p>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-center gap-3 text-slate-400">
                  <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Localização</p>
                    <p className="font-medium">Salvador - BA</p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-center gap-3 text-slate-400">
                  <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Atendimento</p>
                    <p className="font-medium">Seg-Sex: 8h às 18h</p>
                  </div>
                </div>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-6">
              <p className="text-sm text-slate-400 mb-3">Redes Sociais</p>
              <div className="flex gap-3">
                <a 
                  href="https://linkedin.com/in/leandrosouzag3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="https://wa.me/5571991782319"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-green-600 hover:text-white transition-all"
                >
                  <Phone className="w-5 h-5" />
                </a>
                <a 
                  href="mailto:leog3@live.com"
                  className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-500 hover:text-white transition-all"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-slate-400">
              <p>© {currentYear} Leandro Souza. Todos os direitos reservados.</p>
              <span className="hidden md:inline">•</span>
              <p className="flex items-center gap-1">
                CRT-BA: 03535333512
                <Shield className="w-4 h-4 text-primary ml-1" />
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <a 
                href="https://wa.me/5571991782319"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 text-sm text-green-400 hover:text-green-300 transition-colors"
              >
                <Phone className="w-4 h-4" />
                WhatsApp
              </a>
              <Button 
                variant="outline"
                size="sm"
                onClick={scrollToTop}
                className="border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <ArrowUp className="w-4 h-4 mr-2" />
                Voltar ao topo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
