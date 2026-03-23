import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import PageTransition from '../components/PageTransition';
import { Scissors } from 'lucide-react';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication logic
    const role = email.includes('admin') ? 'admin' : 'client';
    login(role, email);
    navigate(role === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <PageTransition className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-md bg-white p-8 md:p-12 rounded-[3rem] shadow-xl shadow-black/5 border border-black/5">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-[#1C1C1C] rounded-full flex items-center justify-center text-[#FBFBF9]">
            <Scissors size={24} />
          </div>
        </div>
        
        <h1 className="text-3xl font-semibold text-center mb-2">
          {isLogin ? 'Heureuse de vous revoir' : 'Creer un compte'}
        </h1>
        <p className="text-center text-[#1C1C1C]/60 mb-8">
          {isLogin ? 'Connectez-vous pour acceder a votre espace.' : 'Inscrivez-vous pour reserver et gerer vos rendez-vous.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-[#1C1C1C]/60 mb-2">Nom complet</label>
              <input type="text" required className="w-full p-4 rounded-2xl border border-black/10 bg-[#FBFBF9] focus:outline-none focus:border-[#1C1C1C] transition-colors" />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-[#1C1C1C]/60 mb-2">Email</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 rounded-2xl border border-black/10 bg-[#FBFBF9] focus:outline-none focus:border-[#1C1C1C] transition-colors" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1C1C1C]/60 mb-2">Mot de passe</label>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 rounded-2xl border border-black/10 bg-[#FBFBF9] focus:outline-none focus:border-[#1C1C1C] transition-colors" 
            />
          </div>
          
          <button type="submit" className="w-full bg-[#1C1C1C] text-[#FBFBF9] px-8 py-4 rounded-full font-medium hover:bg-[#D4A373] transition-colors">
            {isLogin ? 'Se connecter' : 'S inscrire'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="text-sm font-medium text-[#1C1C1C]/60 hover:text-[#D4A373] transition-colors"
          >
            {isLogin ? "Vous n avez pas encore de compte ? Creez-en un" : "Vous avez deja un compte ? Connectez-vous"}
          </button>
        </div>
        
        <div className="mt-8 p-4 bg-amber-50 rounded-2xl border border-amber-200 text-sm text-amber-800 text-center">
          <p className="font-medium mb-1">Note de demonstration :</p>
          <p>Utilisez n importe quel email pour un acces client. Ajoutez "admin" dans l email pour ouvrir l espace administration.</p>
        </div>
      </div>
    </PageTransition>
  );
}
