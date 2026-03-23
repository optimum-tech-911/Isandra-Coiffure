import PageTransition from '../components/PageTransition';
import { useAuth } from '../lib/auth';
import { Calendar, Clock, Scissors, MapPin } from 'lucide-react';
import { Navigate } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();

  if (!user || user.role !== 'client') {
    return <Navigate to="/auth" />;
  }

  const upcomingAppointments = [
    { id: 1, service: 'Brushing signature', date: '24 octobre 2026', time: '14:30', status: 'Confirme' }
  ];

  const pastAppointments = [
    { id: 2, service: 'Coupe femme', date: '12 aout 2026', time: '10:00', status: 'Termine' },
    { id: 3, service: 'Soin profond nutrition', date: '5 juin 2026', time: '16:00', status: 'Termine' }
  ];

  return (
    <PageTransition className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-semibold mb-2">Bienvenue, {user.name}</h1>
        <p className="text-[#1C1C1C]/60">Retrouvez vos rendez-vous et informations utiles du salon.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-6">Prochains rendez-vous</h2>
            {upcomingAppointments.length > 0 ? (
              <div className="space-y-4">
                {upcomingAppointments.map(apt => (
                  <div key={apt.id} className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-black/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#FBFBF9] rounded-full flex items-center justify-center shrink-0 border border-black/5">
                        <Scissors className="text-[#D4A373]" size={20} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{apt.service}</h3>
                        <div className="flex flex-wrap gap-4 mt-2 text-sm text-[#1C1C1C]/60">
                          <span className="flex items-center gap-1"><Calendar size={14} /> {apt.date}</span>
                          <span className="flex items-center gap-1"><Clock size={14} /> {apt.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-3 md:items-end">
                      <span className="px-4 py-1.5 bg-green-100 text-green-800 text-xs font-medium rounded-full w-fit">
                        {apt.status}
                      </span>
                      <button className="text-sm font-medium text-[#1C1C1C]/60 hover:text-red-500 transition-colors">
                        Deplacer / Annuler
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 rounded-[2rem] border border-black/5 text-center">
                <p className="text-[#1C1C1C]/60 mb-4">Vous n avez aucun rendez-vous a venir.</p>
                <a href="/book" className="text-[#D4A373] font-medium hover:underline">Reserver maintenant</a>
              </div>
            )}
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">Rendez-vous passes</h2>
            <div className="space-y-4">
              {pastAppointments.map(apt => (
                <div key={apt.id} className="bg-[#FBFBF9] p-6 rounded-[2rem] border border-black/5 flex flex-col md:flex-row md:items-center justify-between gap-4 opacity-70">
                  <div>
                    <h3 className="font-medium">{apt.service}</h3>
                    <p className="text-sm text-[#1C1C1C]/60 mt-1">{apt.date} a {apt.time}</p>
                  </div>
                  <button className="text-sm font-medium text-[#D4A373] hover:underline text-left md:text-right">
                    Reprendre rendez-vous
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-[#1C1C1C] text-[#FBFBF9] p-8 rounded-[2rem]">
            <h3 className="font-semibold text-xl mb-6">Informations salon</h3>
            <div className="space-y-4 text-sm text-white/70">
              <p className="flex items-start gap-3">
                <MapPin size={18} className="text-[#D4A373] shrink-0" />
                123 Beauty Avenue<br/>75001 Paris, France
              </p>
              <p className="flex items-center gap-3">
                <Clock size={18} className="text-[#D4A373] shrink-0" />
                Lundi au samedi : 9h00 - 20h00
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
