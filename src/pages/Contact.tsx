import PageTransition from '../components/PageTransition';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <PageTransition className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight mb-6">
          Restons en <span className="text-[#D4A373] italic font-light">contact</span>
        </h1>
        <p className="text-lg text-[#1C1C1C]/60 font-light">
          Une question avant de reserver ou besoin d un conseil ? Notre salon vous repond avec plaisir.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Form */}
        <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-xl shadow-black/5 border border-black/5">
          <h2 className="text-2xl font-semibold mb-8">Envoyez-nous un message</h2>
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Message envoye !'); }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-[#1C1C1C]/60 mb-2">Prenom</label>
                <input type="text" required className="w-full p-4 rounded-2xl border border-black/10 bg-[#FBFBF9] focus:outline-none focus:border-[#1C1C1C] transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1C1C1C]/60 mb-2">Nom</label>
                <input type="text" required className="w-full p-4 rounded-2xl border border-black/10 bg-[#FBFBF9] focus:outline-none focus:border-[#1C1C1C] transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1C1C1C]/60 mb-2">Email</label>
              <input type="email" required className="w-full p-4 rounded-2xl border border-black/10 bg-[#FBFBF9] focus:outline-none focus:border-[#1C1C1C] transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1C1C1C]/60 mb-2">Sujet</label>
              <input type="text" required className="w-full p-4 rounded-2xl border border-black/10 bg-[#FBFBF9] focus:outline-none focus:border-[#1C1C1C] transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1C1C1C]/60 mb-2">Message</label>
              <textarea required rows={4} className="w-full p-4 rounded-2xl border border-black/10 bg-[#FBFBF9] focus:outline-none focus:border-[#1C1C1C] transition-colors resize-none"></textarea>
            </div>
            <button type="submit" className="w-full bg-[#1C1C1C] text-[#FBFBF9] px-8 py-4 rounded-full font-medium hover:bg-[#D4A373] transition-colors">
              Envoyer le message
            </button>
          </form>
        </div>

        {/* Info & Map */}
        <div className="space-y-12 lg:py-12">
          <div>
            <h3 className="text-2xl font-semibold mb-6">Nous rendre visite</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-black/5">
                  <MapPin className="text-[#D4A373]" />
                </div>
                <div>
                  <p className="font-medium text-lg">Isandra Coiffure</p>
                  <p className="text-[#1C1C1C]/60">123 Beauty Avenue<br/>75001 Paris, France</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-black/5">
                  <Phone className="text-[#D4A373]" />
                </div>
                <div>
                  <p className="font-medium text-lg">Telephone</p>
                  <p className="text-[#1C1C1C]/60">+33 1 23 45 67 89</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-black/5">
                  <Mail className="text-[#D4A373]" />
                </div>
                <div>
                  <p className="font-medium text-lg">Email</p>
                  <p className="text-[#1C1C1C]/60">hello@isandracoiffure.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">Adresse</h3>
            <div className="w-full h-64 bg-[#FBFBF9] rounded-[3rem] border border-black/5 overflow-hidden relative flex items-center justify-center shadow-inner">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#1C1C1C 2px, transparent 2px)', backgroundSize: '24px 24px' }}></div>
              <div className="relative z-10 flex flex-col items-center text-[#1C1C1C]/50 bg-white/80 backdrop-blur-sm px-6 py-4 rounded-2xl border border-black/5">
                <MapPin size={32} className="mb-2 text-[#D4A373]" />
                <span className="font-medium text-sm">Plan interactif a integrer</span>
                <span className="text-xs mt-1">Emplacement pret pour une integration Google Maps</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
