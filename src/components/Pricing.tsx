import { motion } from 'motion/react';
import { CheckCircle2, BadgeCheck } from 'lucide-react';

export function Pricing() {
  return (
    <section id="planos" className="py-24 bg-surface-container-lowest">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-headline text-4xl font-bold text-center mb-16 italic"
        >
          Escolha sua Dose de Sucesso
        </motion.h2>
        
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Plan 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 rounded-[2rem] flex flex-col"
          >
            <h3 className="text-xl font-medium text-on-surface-variant mb-2">Vitrine Visual</h3>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-4xl font-black font-headline text-on-surface">R$ 397</span>
              <span className="text-on-surface-variant text-sm">único</span>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="text-primary shrink-0" size={20} />
                Ensaio Fotográfico (5 Itens)
              </li>
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="text-primary shrink-0" size={20} />
                Edição Gastronômica Profissional
              </li>
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="text-primary shrink-0" size={20} />
                Capa para iFood Otimizada
              </li>
            </ul>
            <a href="http://wa.me/551931405902?text=Ol%C3%A1%21%20Quero%20vender%20mais%21" target="_blank" rel="noopener noreferrer" className="block text-center w-full py-4 border border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-on-primary transition-all cursor-pointer">
              Começar Agora
            </a>
          </motion.div>

          {/* Plan 2 (Featured) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1.05 }}
            viewport={{ once: true }}
            className="relative bg-surface-container-highest p-10 rounded-[2rem] flex flex-col border-2 border-tertiary shadow-[0_0_50px_-10px_rgba(233,195,73,0.3)] z-10"
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-tertiary text-on-tertiary px-6 py-1 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap">
              Mais Recomendado
            </div>
            <h3 className="text-xl font-medium text-tertiary mb-2">Máquina de Vendas</h3>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-5xl font-black font-headline text-white">R$ 1.497</span>
              <span className="text-on-surface-variant text-sm">/mês</span>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="flex items-center gap-3 text-sm">
                <BadgeCheck className="text-tertiary shrink-0" size={20} />
                Gestão de Tráfego (Meta Ads)
              </li>
              <li className="flex items-center gap-3 text-sm">
                <BadgeCheck className="text-tertiary shrink-0" size={20} />
                IA WhatsApp "Secretária" 24h
              </li>
              <li className="flex items-center gap-3 text-sm">
                <BadgeCheck className="text-tertiary shrink-0" size={20} />
                Dashboard de ROI em Tempo Real
              </li>
              <li className="flex items-center gap-3 text-sm">
                <BadgeCheck className="text-tertiary shrink-0" size={20} />
                Ensaio Fotográfico Mensal
              </li>
            </ul>
            <a href="http://wa.me/551931405902?text=Ol%C3%A1%21%20Quero%20vender%20mais%21" target="_blank" rel="noopener noreferrer" className="block text-center w-full py-4 bg-tertiary text-on-tertiary font-bold rounded-xl hover:scale-105 transition-all cursor-pointer">
              Dominar o Mercado
            </a>
          </motion.div>

          {/* Plan 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 rounded-[2rem] flex flex-col"
          >
            <h3 className="text-xl font-medium text-on-surface-variant mb-2">Presença Digital</h3>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-4xl font-black font-headline text-on-surface">R$ 697</span>
              <span className="text-on-surface-variant text-sm">único</span>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="text-primary shrink-0" size={20} />
                Bio Estratégica (Link Tree)
              </li>
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="text-primary shrink-0" size={20} />
                Kit de 12 Artes para Feed
              </li>
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="text-primary shrink-0" size={20} />
                Análise de Perfil de Concorrência
              </li>
            </ul>
            <a href="http://wa.me/551931405902?text=Ol%C3%A1%21%20Quero%20vender%20mais%21" target="_blank" rel="noopener noreferrer" className="block text-center w-full py-4 border border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-on-primary transition-all cursor-pointer">
              Elevar Nível
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
