import React, { useState } from 'react';
import PageTransition from '../components/PageTransition';
import { Calendar, Clock, Scissors, User } from 'lucide-react';

export default function Book() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: ''
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
    else {
      // Mock submission
      alert('Demande de rendez-vous envoyee ! (Demonstration)');
      setStep(1);
      setFormData({ service: '', date: '', time: '', name: '', email: '', phone: '' });
    }
  };

  return (
    <PageTransition className="pt-32 pb-24 px-6 max-w-3xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight mb-4">
          Prendre <span className="text-[#D4A373] italic font-light">rendez-vous</span>
        </h1>
        <p className="text-[#1C1C1C]/60">Planifiez votre prochaine visite au salon en quelques etapes.</p>
      </div>

      <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl shadow-black/5 border border-black/5">
        {/* Progress */}
        <div className="flex justify-between mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-black/5 -z-10 -translate-y-1/2" />
          {[1, 2, 3].map((i) => (
            <div 
              key={i} 
              className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-colors ${
                step >= i ? 'bg-[#1C1C1C] text-white' : 'bg-[#FBFBF9] text-[#1C1C1C]/40 border border-black/10'
              }`}
            >
              {i}
            </div>
          ))}
        </div>

        <form onSubmit={handleNext} className="space-y-8">
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <h2 className="text-2xl font-semibold flex items-center gap-2"><Scissors size={24} className="text-[#D4A373]"/> Choisissez une prestation</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Coupe et brushing', 'Coloration et meches', 'Balayage', 'Soin capillaire', 'Coiffure evenement'].map(service => (
                  <label key={service} className={`p-4 rounded-2xl border cursor-pointer transition-all ${formData.service === service ? 'border-[#1C1C1C] bg-black/5' : 'border-black/10 hover:border-black/30'}`}>
                    <input 
                      type="radio" 
                      name="service" 
                      value={service} 
                      className="hidden"
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      required
                    />
                    <span className="font-medium">{service}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <h2 className="text-2xl font-semibold flex items-center gap-2"><Calendar size={24} className="text-[#D4A373]"/> Choisissez la date et l heure</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#1C1C1C]/60 mb-2">Date</label>
                  <input 
                    type="date" 
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full p-4 rounded-2xl border border-black/10 bg-[#FBFBF9] focus:outline-none focus:border-[#1C1C1C] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1C1C1C]/60 mb-2">Heure</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['10:00', '11:30', '13:00', '14:30', '16:00', '17:30'].map(time => (
                      <label key={time} className={`p-3 text-center rounded-xl border cursor-pointer transition-all ${formData.time === time ? 'border-[#1C1C1C] bg-black/5' : 'border-black/10 hover:border-black/30'}`}>
                        <input 
                          type="radio" 
                          name="time" 
                          value={time} 
                          className="hidden"
                          onChange={(e) => setFormData({...formData, time: e.target.value})}
                          required
                        />
                        <span className="font-medium flex items-center justify-center gap-2"><Clock size={16}/> {time}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <h2 className="text-2xl font-semibold flex items-center gap-2"><User size={24} className="text-[#D4A373]"/> Vos coordonnees</h2>
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Nom complet" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full p-4 rounded-2xl border border-black/10 bg-[#FBFBF9] focus:outline-none focus:border-[#1C1C1C] transition-colors"
                />
                <input 
                  type="email" 
                  placeholder="Adresse email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full p-4 rounded-2xl border border-black/10 bg-[#FBFBF9] focus:outline-none focus:border-[#1C1C1C] transition-colors"
                />
                <input 
                  type="tel" 
                  placeholder="Numero de telephone" 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full p-4 rounded-2xl border border-black/10 bg-[#FBFBF9] focus:outline-none focus:border-[#1C1C1C] transition-colors"
                />
              </div>
              
              <div className="bg-[#FBFBF9] p-6 rounded-2xl border border-black/5 mt-6">
                <h3 className="font-semibold mb-2">Recapitulatif</h3>
                <p className="text-sm text-[#1C1C1C]/70">{formData.service} le {formData.date} a {formData.time}</p>
              </div>
            </div>
          )}

          <div className="flex justify-between pt-8 border-t border-black/5">
            {step > 1 ? (
              <button type="button" onClick={() => setStep(step - 1)} className="px-6 py-3 rounded-full font-medium hover:bg-black/5 transition-colors">
                Retour
              </button>
            ) : <div />}
            <button type="submit" className="bg-[#1C1C1C] text-[#FBFBF9] px-8 py-3 rounded-full font-medium hover:bg-[#D4A373] transition-colors">
              {step === 3 ? 'Confirmer la demande' : 'Continuer'}
            </button>
          </div>
        </form>
      </div>
    </PageTransition>
  );
}
