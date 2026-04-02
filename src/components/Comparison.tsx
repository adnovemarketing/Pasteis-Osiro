import { motion } from 'motion/react';

export function Comparison() {
  return (
    <section id="poder-visual" className="py-24 bg-surface-container-low">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-headline text-4xl font-bold mb-4">O Efeito Big Mac</h2>
          <p className="text-on-surface-variant max-w-xl mx-auto">
            Por que o cliente paga R$ 40 em um sanduíche de fast food mas chora R$ 10 no seu pastel? A resposta está na <span className="text-primary font-bold italic">Percepção de Valor</span>.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Card 1: Antes */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl overflow-hidden group"
          >
            <div className="relative h-96">
              <img 
                className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 transition-all duration-700" 
                alt="poorly lit amateur photo of a fried pastel" 
                src="https://i.postimg.cc/cLNDk45P/01-Antes.jpg"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 bg-surface-dim/90 px-4 py-2 rounded-lg font-bold border border-outline/20 text-sm">
                FOTO AMADORA
              </div>
            </div>
            <div className="p-8">
              <h3 className="font-headline text-xl font-bold mb-2">O "Só um Pastel"</h3>
              <p className="text-on-surface-variant text-sm">
                Iluminação precária, prato de plástico, ângulo que não valoriza o recheio. O cliente vê apenas uma fritura comum.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Depois */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden group border-2 border-primary/30 shadow-[0_0_60px_-15px_rgba(255,179,177,0.2)]"
          >
            <div className="relative h-[28rem]">
              <img 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s]" 
                alt="professional food photography of a crispy golden pastel" 
                src="https://i.postimg.cc/QC1Qccs9/01-Depois.png"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 bg-primary text-on-primary px-4 py-2 rounded-lg font-bold text-sm">
                EFEITO ADNOVE
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="font-headline text-3xl font-black text-white mb-2">O Objeto de Desejo</h3>
                <p className="text-white/90">
                  Textura crocante visível, recheio premium em destaque, iluminação dramática. Isso é o que gera fome e lucro.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
