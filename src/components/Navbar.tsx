import { motion } from 'motion/react';

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 w-full z-50 bg-[#131313]/80 backdrop-blur-xl shadow-2xl shadow-black/50"
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-4">
        <img src="https://i.postimg.cc/k4c9GpRG/Logo-para-site.png" alt="AdNove Logo" className="h-8 w-auto hover:scale-105 transition-transform duration-300 cursor-pointer" referrerPolicy="no-referrer" />
        <div className="hidden md:flex gap-8 items-center font-headline text-sm tracking-tight">
          <a className="text-[#E5E2E1] opacity-70 hover:opacity-100 transition-opacity duration-300" href="#poder-visual">Poder Visual</a>
          <a className="text-[#E5E2E1] opacity-70 hover:opacity-100 transition-opacity duration-300" href="#ia-aceleradora">IA Aceleradora</a>
          <a className="text-[#E5E2E1] opacity-70 hover:opacity-100 transition-opacity duration-300" href="#planos">Planos</a>
        </div>
        <a href="http://wa.me/551931405902?text=Ol%C3%A1%21%20Quero%20vender%20mais%21" target="_blank" rel="noopener noreferrer" className="inline-block bg-gradient-to-r from-primary to-primary-container text-on-primary-container px-6 py-2.5 rounded-xl font-bold hover:scale-105 transition-transform duration-300 active:scale-95 cursor-pointer">
          Quero Profissionalizar
        </a>
      </div>
      <div className="bg-gradient-to-b from-[#1C1B1B] to-transparent h-px w-full"></div>
    </motion.nav>
  );
}
