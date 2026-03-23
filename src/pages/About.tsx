import PageTransition from '../components/PageTransition';
import { aboutDetailVisual, aboutGallery, aboutVisual } from '../data/salonVisuals';

export default function About() {
  return (
    <PageTransition className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight mb-8">
            Notre <span className="text-[#D4A373] italic font-light">histoire</span>
          </h1>
          <div className="space-y-6 text-lg text-[#1C1C1C]/70 font-light leading-relaxed">
            <p>
              Isandra Coiffure est nee d une envie simple: proposer un salon ou l expertise technique rencontre une vraie attention portee a chaque cliente.
            </p>
            <p>
              Ici, un rendez-vous coiffure ne se limite pas a une coupe. C est un moment pour souffler, se sentir ecoutee et repartir avec une coiffure qui met votre visage et votre personnalite en valeur.
            </p>
            <p>
              Notre equipe maitrise les coupes de precision, les balayages lumineux, les soins profonds et les coiffages de finition. Chaque prestation est pensee selon vos envies, votre routine et la nature de vos cheveux.
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-2 gap-8">
            <div>
              <p className="text-4xl font-semibold text-[#1C1C1C]">10+</p>
              <p className="text-sm text-[#1C1C1C]/60 mt-2 uppercase tracking-wider">Annees d experience</p>
            </div>
            <div>
              <p className="text-4xl font-semibold text-[#1C1C1C]">5k+</p>
              <p className="text-sm text-[#1C1C1C]/60 mt-2 uppercase tracking-wider">Clientes satisfaites</p>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="aspect-[4/5] rounded-[3rem] overflow-hidden">
            <img 
              src={aboutVisual.src}
              alt={aboutVisual.alt}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-[#FBFBF9] p-6 rounded-[2rem] shadow-xl max-w-xs hidden md:block">
            <p className="text-xl font-medium italic text-[#1C1C1C]">"Une belle coiffure, c est celle qui vous ressemble et vous met tout de suite en confiance."</p>
          </div>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
        <div className="bg-[#1C1C1C] text-[#FBFBF9] rounded-[3rem] p-8 md:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-[#D4A373] mb-4">Presentation</p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-5">Un salon pense pour la coiffure femme</h2>
          <p className="text-white/70 leading-relaxed">
            Notre univers est centre sur la coupe, la couleur, le balayage, le brushing et les soins capillaires. Chaque image, chaque prestation et chaque conseil reflètent cette specialite pour proposer une experience claire et haut de gamme.
          </p>
        </div>

        <div className="aspect-[4/4.6] rounded-[3rem] overflow-hidden shadow-xl shadow-black/10">
          <img
            src={aboutDetailVisual.src}
            alt={aboutDetailVisual.alt}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      <div className="mt-20">
        <div className="flex items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#D4A373] mb-3">L univers du salon</p>
            <h2 className="text-3xl md:text-4xl font-semibold">Des images qui racontent notre savoir-faire</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {aboutGallery.map((image) => (
            <div key={image.src} className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-xl shadow-black/10">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/80 via-transparent to-transparent" />
              <p className="absolute left-6 bottom-6 text-[#FBFBF9] font-medium text-lg">{image.label}</p>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
