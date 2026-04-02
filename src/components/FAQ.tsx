import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export function FAQ() {
  const faqs = [
    {
      question: "É difícil implementar a IA no meu WhatsApp?",
      answer: "De forma alguma. Nossa equipe faz toda a configuração técnica. Você só precisa conectar seu QR Code uma única vez e pronto: a \"Secretária do Pastel\" já começa a atender seus clientes."
    },
    {
      question: "Quanto tempo leva para ver os primeiros resultados?",
      answer: "O impacto visual é imediato. Assim que trocamos as fotos do seu iFood ou Instagram, a taxa de cliques costuma subir em até 40% na primeira semana. O ROI do tráfego pago geralmente se consolida em 30 dias."
    },
    {
      question: "Vocês atendem apenas em Campinas?",
      answer: "Nosso foco principal é Campinas e região devido à logística dos ensaios fotográficos presenciais, que são o coração do nosso trabalho visual. Para outras cidades, trabalhamos com consultoria e gestão de tráfego."
    }
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-headline text-4xl font-bold text-center mb-16"
        >
          Perguntas Frequentes
        </motion.h2>
        
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <motion.details 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-surface-container-low rounded-2xl border border-outline/10 overflow-hidden"
            >
              <summary className="flex justify-between items-center p-6 cursor-pointer list-none hover:bg-surface-container-high transition-colors">
                <span className="font-bold text-lg">{faq.question}</span>
                <ChevronDown className="group-open:rotate-180 transition-transform text-on-surface-variant" />
              </summary>
              <div className="p-6 pt-0 text-on-surface-variant leading-relaxed">
                {faq.answer}
              </div>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  );
}
