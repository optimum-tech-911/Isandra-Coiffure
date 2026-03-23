import PageTransition from '../components/PageTransition';
import { Link } from 'react-router-dom';
import { ArrowRight, Scissors, Wind, Sparkles, Droplet, Sun, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { serviceVisuals } from '../data/salonVisuals';

const services = [
  {
    category: "Coupe et coiffage",
    items: [
      { name: "Coupe femme", price: "a partir de 65 EUR", desc: "Diagnostic, shampoing, coupe et brushing signature inclus.", icon: Scissors },
      { name: "Coupe homme", price: "a partir de 45 EUR", desc: "Coupe de precision, shampoing et coiffage naturel.", icon: Scissors },
      { name: "Brushing signature", price: "a partir de 40 EUR", desc: "Mise en forme professionnelle pour un fini souple et brillant.", icon: Wind },
      { name: "Coiffure evenement", price: "a partir de 85 EUR", desc: "Attaches, ondulations ou coiffages sophistiques pour vos occasions.", icon: Sparkles }
    ]
  },
  {
    category: "Coloration",
    items: [
      { name: "Coloration racines ou globale", price: "a partir de 90 EUR", desc: "Application uniforme pour une couleur profonde et elegante.", icon: Droplet },
      { name: "Meches partielles", price: "a partir de 120 EUR", desc: "Eclaircissements cibles pour apporter relief et lumiere.", icon: Sun },
      { name: "Balayage complet", price: "a partir de 180 EUR", desc: "Effet fondu lumineux realise a la main pour un rendu naturel.", icon: Sun },
      { name: "Correction de couleur", price: "Sur diagnostic", desc: "Accompagnement expert pour rattrapage, harmonisation ou transformation.", icon: ShieldCheck }
    ]
  },
  {
    category: "Soins",
    items: [
      { name: "Soin profond nutrition", price: "35 EUR", desc: "Traitement intense pour cheveux secs, sensibilises ou ternes.", icon: Droplet },
      { name: "Lissage a la keratine", price: "a partir de 250 EUR", desc: "Discipline la fibre et reduit les frisottis pour un toucher soyeux.", icon: Wind },
      { name: "Detox cuir chevelu", price: "45 EUR", desc: "Soin purifiant et equilibrant pour retrouver confort et legerete.", icon: Sparkles }
    ]
  }
];

export default function Services() {
  return (
    <PageTransition className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight mb-6">
          Nos <span className="text-[#D4A373] italic font-light">prestations</span>
        </h1>
        <p className="text-lg text-[#1C1C1C]/60 font-light">
          Des services sur mesure pour reveler votre style, avec un diagnostic precis au debut de chaque rendez-vous.
        </p>
      </div>

      <div className="space-y-32">
        {services.map((section, idx) => (
          <div key={idx} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="text-3xl font-semibold sticky top-32">{section.category}</h2>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              {section.items.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="bg-white rounded-[2rem] shadow-sm border border-black/5 hover:shadow-md transition-all hover:-translate-y-1 group flex flex-col h-full overflow-hidden"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={serviceVisuals[item.name as keyof typeof serviceVisuals].src}
                        alt={serviceVisuals[item.name as keyof typeof serviceVisuals].alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-8 flex flex-col h-full">
                      <div className="w-12 h-12 bg-[#FBFBF9] rounded-full flex items-center justify-center mb-6 border border-black/5 group-hover:bg-[#1C1C1C] group-hover:text-[#D4A373] transition-colors">
                        <Icon size={20} />
                      </div>
                      <div className="flex justify-between items-start mb-3 gap-4">
                        <h3 className="text-xl font-medium">{item.name}</h3>
                        <span className="text-[#D4A373] font-medium whitespace-nowrap">{item.price}</span>
                      </div>
                      <p className="text-[#1C1C1C]/60 text-sm flex-grow">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-32 bg-[#1C1C1C] text-[#FBFBF9] rounded-[3rem] p-12 md:p-20 text-center"
      >
        <h2 className="text-3xl md:text-5xl font-semibold mb-6">Envie d un nouveau souffle ?</h2>
        <p className="text-white/60 mb-10 max-w-xl mx-auto">Reserve votre rendez-vous et laissez notre equipe vous guider vers la coupe ou la couleur ideale.</p>
        <Link to="/book" className="inline-flex items-center gap-2 bg-[#D4A373] text-[#1C1C1C] px-8 py-4 rounded-full text-lg font-medium hover:scale-105 transition-transform">
          Prendre rendez-vous <ArrowRight size={20} />
        </Link>
      </motion.div>
    </PageTransition>
  );
}
