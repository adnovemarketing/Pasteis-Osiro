import { motion } from 'motion/react';
import { Camera, MapPin, Bot } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: <Camera className="text-primary" size={32} />,
      bg: "bg-primary-container/20",
      title: "Aprimoramento Visual",
      description: "Não é apenas uma foto. É Food Porn. Criamos um acervo visual que faz o cliente salivar antes mesmo de abrir o aplicativo de delivery."
    },
    {
      icon: <MapPin className="text-tertiary" size={32} />,
      bg: "bg-tertiary-container/20",
      title: "Essência de Campinas",
      description: "Conectamos a tradição dos Pastéis Osiro com a cultura local. Criamos narrativas que transformam sua marca em um patrimônio gastronômico da cidade."
    },
    {
      icon: <Bot className="text-secondary" size={32} />,
      bg: "bg-secondary-container/20",
      title: "Secretária do Pastel",
      description: "Nossa IA no WhatsApp gerencia pedidos nos horários de pico, garantindo que nenhum cliente fique sem resposta enquanto você foca na cozinha."
    }
  ];

  return (
    <section id="ia-aceleradora" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="space-y-6"
            >
              <div className={`w-16 h-16 ${feature.bg} rounded-2xl flex items-center justify-center`}>
                {feature.icon}
              </div>
              <h3 className="font-headline text-2xl font-bold">{feature.title}</h3>
              <p className="text-on-surface-variant leading-relaxed">
                {feature.title === "Aprimoramento Visual" ? (
                  <>Não é apenas uma foto. É <strong className="text-on-surface">Food Porn</strong>. Criamos um acervo visual que faz o cliente salivar antes mesmo de abrir o aplicativo de delivery.</>
                ) : (
                  feature.description
                )}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
