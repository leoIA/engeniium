'use client';

import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = "https://wa.me/5571991782319?text=Olá! Vim pelo site e gostaria de solicitar um orçamento para serviços de eletrotécnica.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'fixed bottom-6 right-6 z-50 flex items-center gap-3',
        'transition-all duration-300 transform',
        isVisible 
          ? 'translate-y-0 opacity-100' 
          : 'translate-y-20 opacity-0 pointer-events-none'
      )}
    >
      {/* Tooltip */}
      <div className="hidden sm:flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-lg border border-gray-100 animate-pulse-glow">
        <span className="text-sm font-medium text-gray-700">Fale Conosco</span>
      </div>

      {/* WhatsApp Button */}
      <div 
        className={cn(
          'w-14 h-14 rounded-full flex items-center justify-center',
          'bg-green-500 hover:bg-green-600',
          'shadow-lg hover:shadow-xl',
          'transition-all duration-300',
          'animate-pulse-glow',
          'hover:scale-110'
        )}
        style={{
          boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)'
        }}
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </div>
    </a>
  );
}
