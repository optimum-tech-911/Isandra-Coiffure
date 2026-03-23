import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { featuredLooks, heroVisual } from '../data/salonVisuals';

export default function Home() {
  return (
    <PageTransition className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden px-6 m-4 md:m-6 rounded-[3rem] bg-[#1C1C1C] perspective-[2000px]">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroVisual.src}
            alt={heroVisual.alt}
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(28,28,28,0.88),rgba(28,28,28,0.35),rgba(28,28,28,0.8))]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-transparent to-transparent" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, rotateX: 15, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative z-10 text-center max-w-4xl mx-auto"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <h1 className="text-5xl md:text-8xl font-semibold tracking-tighter mb-6 text-[#FBFBF9] drop-shadow-2xl">
              Sublimez votre <span className="text-[#D4A373] italic font-light">allure</span>
            </h1>
            <p className="text-lg md:text-xl text-[#FBFBF9]/80 mb-10 max-w-xl mx-auto font-light drop-shadow-md">
              Confiez vos cheveux a Isandra Coiffure pour une mise en beaute elegante, precise et parfaitement adaptee a votre style.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/book" className="w-full sm:w-auto bg-[#D4A373] text-[#1C1C1C] px-8 py-4 rounded-full text-lg font-medium hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-[0_0_40px_rgba(212,163,115,0.3)]">
                Prendre rendez-vous <ArrowRight size={20} />
              </Link>
              <Link to="/services" className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-[#FBFBF9] px-8 py-4 rounded-full text-lg font-medium hover:bg-white/20 transition-colors text-center">
                Decouvrir les prestations
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 3D Swipeable Gallery */}
      <section className="py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-4">
            <div>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">Inspirations du salon</h2>
              <p className="text-[#1C1C1C]/60 max-w-md">Une selection de coiffures, balayages et finitions pensees pour inspirer votre prochaine visite.</p>
            </div>
            <p className="text-[#D4A373] font-medium hidden md:block uppercase tracking-widest text-sm">Faites glisser pour explorer &rarr;</p>
          </div>
          
          <motion.div
            drag="x"
            dragConstraints={{ right: 0, left: -1200 }}
            className="flex gap-6 cursor-grab active:cursor-grabbing pb-12"
          >
            {featuredLooks.map((look) => (
              <motion.div
                key={look.src}
                whileHover={{ scale: 0.97, rotateY: 5, rotateX: 2 }}
                className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[550px] rounded-[2.5rem] overflow-hidden relative shrink-0 shadow-2xl shadow-black/10"
                style={{ perspective: 1000 }}
              >
                <img 
                  src={look.src}
                  alt={look.alt}
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/80 via-transparent to-transparent flex items-end p-8">
                  <div>
                    <p className="text-[#D4A373] text-sm font-medium mb-1">{look.tag}</p>
                    <p className="text-[#FBFBF9] font-medium text-xl">{look.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-24 px-6 bg-[#1C1C1C] text-[#FBFBF9] rounded-[3rem] mx-4 md:mx-6 mb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          <div className="pt-8 md:pt-0 px-6">
            <h3 className="text-2xl font-semibold mb-4">Coiffeuses expertes</h3>
            <p className="text-white/60">Une equipe attentive, formee aux techniques actuelles et au conseil personnalise.</p>
          </div>
          <div className="pt-8 md:pt-0 px-6">
            <h3 className="text-2xl font-semibold mb-4">Produits premium</h3>
            <p className="text-white/60">Des soins professionnels choisis pour preserver la brillance, la douceur et la sante du cheveu.</p>
          </div>
          <div className="pt-8 md:pt-0 px-6">
            <h3 className="text-2xl font-semibold mb-4">Ambiance apaisante</h3>
            <p className="text-white/60">Un lieu raffine et chaleureux pour prendre du temps pour vous, en toute serenite.</p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
