'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Progress } from '@/components/ui/progress';
import { 
  Menu, 
  X, 
  Phone, 
  Zap,
  ChevronDown
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#ferramentas', label: 'Ferramentas' },
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#contato', label: 'Contato' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div 
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Header */}
      <header 
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg' 
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className={cn(
                'w-10 h-10 rounded-lg flex items-center justify-center transition-colors',
                isScrolled ? 'bg-primary text-white' : 'bg-white/10 backdrop-blur text-white'
              )}>
                <Zap className="w-6 h-6" />
              </div>
              <div className="hidden sm:block">
                <p className={cn(
                  'font-bold text-lg leading-tight transition-colors',
                  isScrolled ? 'text-primary' : 'text-white'
                )}>
                  Leandro Souza
                </p>
                <p className={cn(
                  'text-xs transition-colors',
                  isScrolled ? 'text-muted-foreground' : 'text-white/70'
                )}>
                  CRT-BA 03535333512
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={cn(
                    'px-4 py-2 text-sm font-medium rounded-lg transition-colors hover:bg-primary/10',
                    isScrolled ? 'text-foreground hover:text-primary' : 'text-white/90 hover:text-white'
                  )}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a 
                href="https://wa.me/5571991782319" 
                target="_blank" 
                rel="noopener noreferrer"
                className={cn(
                  'flex items-center gap-2 text-sm font-medium transition-colors',
                  isScrolled ? 'text-foreground' : 'text-white'
                )}
              >
                <Phone className="w-4 h-4" />
                (71) 99178-2319
              </a>
              <Button 
                onClick={() => scrollToSection('#contato')}
                className="bg-orange-500 hover:bg-orange-600 text-white"
              >
                Solicitar Orçamento
              </Button>
            </div>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button 
                  variant="ghost" 
                  size="icon"
                  className={cn(
                    'transition-colors',
                    isScrolled ? 'text-foreground' : 'text-white'
                  )}
                >
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[350px]">
                <div className="flex flex-col h-full">
                  {/* Mobile Logo */}
                  <div className="flex items-center gap-3 pb-6 border-b">
                    <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-lg text-primary">Leandro Souza</p>
                      <p className="text-xs text-muted-foreground">CRT-BA 03535333512</p>
                    </div>
                  </div>

                  {/* Mobile Nav Links */}
                  <nav className="flex flex-col gap-2 py-6">
                    {navLinks.map((link) => (
                      <button
                        key={link.href}
                        onClick={() => scrollToSection(link.href)}
                        className="w-full text-left px-4 py-3 text-foreground hover:bg-primary/10 hover:text-primary rounded-lg transition-colors font-medium"
                      >
                        {link.label}
                      </button>
                    ))}
                  </nav>

                  {/* Mobile CTA */}
                  <div className="mt-auto space-y-4 pt-6 border-t">
                    <a 
                      href="https://wa.me/5571991782319" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-3 text-foreground hover:text-primary transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                      <span className="font-medium">(71) 99178-2319</span>
                    </a>
                    <Button 
                      onClick={() => scrollToSection('#contato')}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                    >
                      Solicitar Orçamento
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
