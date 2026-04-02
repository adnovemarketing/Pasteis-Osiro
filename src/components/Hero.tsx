import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function Hero() {
  return (
    <header className="relative pt-32 pb-24 md:pt-48 md:pb-40 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-transparent z-10"></div>
        <img 
          className="w-full h-full object-cover opacity-40" 
          alt="close-up of a perfectly fried golden Brazilian pastel with steam rising, dark moody background with warm amber spotlights" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHRKzkCa0HYBN99FyCFJueL-5B440IDZ3ATEqKb1V3YyrAaZZaEzT9Je7LNAXDBgY4WkrmMNSUe8o1YZyQOfZUAvLXlcL3L6oY4xZTDqpjEqjuwcSkH1zmB558VVBl0rCTIHm3dvhiTA8Iq4EgbgQ-uLF-jCJQTtrhynVIrezttPP3JuzTSvM6EJ2bFmkJwxhl9CHPGWlYA-eN-SgnbeFrS17esbstaHxmQEBjPOvzG1eAEqXllgC3xZsln76yrMUrV5F0xasZ76c"
        />
      </div>
      <div className="container mx-auto px-6 relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-4xl"
        >
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter leading-tight mb-6">
            Pare de vender apenas pastéis e comece a <span className="text-primary italic">vender desejo.</span>
          </h1>
          <p className="text-xl md:text-2xl text-on-surface-variant max-w-2xl mb-10 leading-relaxed">
            Transformamos sua tradição de feira em um objeto de desejo gourmet com o <span className="text-tertiary font-bold">Efeito Big Mac</span> e IA no WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="http://wa.me/551931405902?text=Ol%C3%A1%21%20Quero%20vender%20mais%21" target="_blank" rel="noopener noreferrer" className="inline-block text-center bg-gradient-to-br from-primary to-primary-container text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-[0_0_40px_-10px_rgba(255,83,91,0.5)] cursor-pointer">
              Quero Profissionalizar
            </a>
            <div className="flex items-center gap-3 px-4">
              <Star className="text-tertiary fill-tertiary" size={24} />
              <span className="text-sm font-medium">Estratégia Exclusiva para Campinas</span>
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
