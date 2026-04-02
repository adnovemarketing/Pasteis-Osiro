import { MessageCircle, Globe } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#131313] w-full border-t border-[#353534]/30">
      <div className="flex flex-col md:flex-row justify-between items-center px-12 py-16 gap-8 max-w-7xl mx-auto">
        <div className="flex flex-col items-center md:items-start gap-4">
          <img src="https://i.postimg.cc/k4c9GpRG/Logo-para-site.png" alt="AdNove Logo" className="h-8 w-auto opacity-90" referrerPolicy="no-referrer" />
          <p className="font-body text-xs text-[#E5E2E1]/50 text-center md:text-left">
            © 2026 AdNove Marketing.<br/>Todos os direitos reservados.
          </p>
        </div>
        <div className="flex gap-8">
          <a className="text-[#E5E2E1]/50 hover:text-[#FFB3B1] font-body text-xs transition-colors hover:underline decoration-[#FFB3B1]" href="#">Privacidade</a>
          <a className="text-[#E5E2E1]/50 hover:text-[#FFB3B1] font-body text-xs transition-colors hover:underline decoration-[#FFB3B1]" href="#">Termos de Uso</a>
          <a className="text-[#E5E2E1]/50 hover:text-[#FFB3B1] font-body text-xs transition-colors hover:underline decoration-[#FFB3B1]" href="#">Suporte</a>
        </div>
        <div className="flex gap-4">
          <a href="https://www.adnove.com.br/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container hover:bg-primary/20 transition-all text-on-surface">
            <Globe size={18} />
          </a>
          <a href="http://wa.me/551931405902?text=Ol%C3%A1%21%20Quero%20vender%20mais%21" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container hover:bg-primary/20 transition-all text-on-surface">
            <MessageCircle size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
