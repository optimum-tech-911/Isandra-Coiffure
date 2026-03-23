import PageTransition from '../components/PageTransition';
import { useAuth } from '../lib/auth';
import { Navigate } from 'react-router-dom';
import { Users, Calendar as CalendarIcon, MessageSquare, TrendingUp } from 'lucide-react';

export default function Admin() {
  const { user } = useAuth();

  if (!user || user.role !== 'admin') {
    return <Navigate to="/auth" />;
  }

  const stats = [
    { label: 'Rendez-vous total', value: '124', icon: CalendarIcon, trend: '+12%' },
    { label: 'Nouvelles clientes', value: '38', icon: Users, trend: '+5%' },
    { label: 'Messages', value: '12', icon: MessageSquare, trend: '2 non lus' },
    { label: 'Chiffre d affaires (demo)', value: '4 250 EUR', icon: TrendingUp, trend: '+18%' },
  ];

  const recentAppointments = [
    { id: 1, client: 'Jeanne Dupont', service: 'Brushing signature', date: '21 mars 2026', time: '14:30', status: 'Confirme' },
    { id: 2, client: 'Alice Martin', service: 'Balayage complet', date: '21 mars 2026', time: '16:00', status: 'En attente' },
    { id: 3, client: 'Bruno Lambert', service: 'Coupe homme', date: '22 mars 2026', time: '10:00', status: 'Confirme' },
  ];

  return (
    <PageTransition className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-semibold mb-2">Tableau de bord</h1>
        <p className="text-[#1C1C1C]/60">Vue d ensemble des rendez-vous, messages et activite du salon.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-black/5">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-[#FBFBF9] rounded-full flex items-center justify-center border border-black/5">
                <stat.icon className="text-[#D4A373]" size={20} />
              </div>
              <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                {stat.trend}
              </span>
            </div>
            <p className="text-[#1C1C1C]/60 text-sm mb-1">{stat.label}</p>
            <p className="text-3xl font-semibold">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm border border-black/5">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-semibold">Rendez-vous recents</h2>
            <button className="text-sm font-medium text-[#D4A373] hover:underline">Voir tout</button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-sm text-[#1C1C1C]/60 border-b border-black/5">
                  <th className="pb-4 font-medium">Cliente</th>
                  <th className="pb-4 font-medium">Prestation</th>
                  <th className="pb-4 font-medium">Date et heure</th>
                  <th className="pb-4 font-medium">Statut</th>
                  <th className="pb-4 font-medium">Gestion</th>
                </tr>
              </thead>
              <tbody>
                {recentAppointments.map(apt => (
                  <tr key={apt.id} className="border-b border-black/5 last:border-0">
                    <td className="py-4 font-medium">{apt.client}</td>
                    <td className="py-4 text-[#1C1C1C]/70">{apt.service}</td>
                    <td className="py-4 text-[#1C1C1C]/70">{apt.date}, {apt.time}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        apt.status === 'Confirme' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="py-4">
                      <button className="text-sm font-medium hover:text-[#D4A373] transition-colors">Modifier</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-[#1C1C1C] text-[#FBFBF9] p-8 rounded-[2rem]">
          <h2 className="text-xl font-semibold mb-6">Messages recents</h2>
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="border-b border-white/10 pb-6 last:border-0 last:pb-0">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Cliente {i}</span>
                  <span className="text-xs text-white/40">il y a 2 h</span>
                </div>
                <p className="text-sm text-white/60 line-clamp-2">
                  Bonjour, auriez-vous une disponibilite ce week-end pour une correction de couleur ?
                </p>
                <button className="text-[#D4A373] text-sm font-medium mt-3 hover:underline">Repondre</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
