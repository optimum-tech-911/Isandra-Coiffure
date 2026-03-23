import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import logoMark from '../assets/isandra-logo-mark.svg';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const links = [
    { name: 'Accueil', path: '/' },
    { name: 'Le salon', path: '/about' },
    { name: 'Prestations', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-[#FBFBF9]/80 backdrop-blur-xl z-50 border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 text-xl font-semibold tracking-tight">
          <img src={logoMark} alt="Logo Isandra Coiffure" className="w-11 h-11 rounded-2xl shadow-sm" />
          <span className="leading-none">
            Isandra Coiffure
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <Link 
              key={l.name} 
              to={l.path} 
              className={cn(
                "text-sm font-medium transition-colors hover:text-[#D4A373]",
                location.pathname === l.path ? "text-[#D4A373]" : "text-[#1C1C1C]"
              )}
            >
              {l.name}
            </Link>
          ))}
          <Link to="/book" className="bg-[#1C1C1C] text-[#FBFBF9] px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#D4A373] transition-colors">
            Reserver
          </Link>
          {user ? (
            <div className="flex items-center gap-6">
              <Link 
                to={user.role === 'admin' ? '/admin' : '/dashboard'} 
                className="text-sm font-medium hover:text-[#D4A373]"
              >
                {user.role === 'admin' ? 'Administration' : 'Mon espace'}
              </Link>
              <button onClick={logout} className="text-sm font-medium text-red-500/80 hover:text-red-500">
                Deconnexion
              </button>
            </div>
          ) : (
            <Link to="/auth" className="text-sm font-medium hover:text-[#D4A373]">Connexion</Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 -mr-2 text-[#1C1C1C]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-[#FBFBF9] border-b border-black/5"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {links.map(l => (
                <Link 
                  key={l.name} 
                  to={l.path} 
                  className={cn(
                    "text-2xl font-medium tracking-tight",
                    location.pathname === l.path ? "text-[#D4A373]" : "text-[#1C1C1C]"
                  )}
                >
                  {l.name}
                </Link>
              ))}
              <div className="h-px w-full bg-black/5 my-2" />
              {user ? (
                <>
                  <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="text-2xl font-medium tracking-tight">
                    {user.role === 'admin' ? 'Administration' : 'Mon espace'}
                  </Link>
                  <button onClick={logout} className="text-2xl font-medium tracking-tight text-red-500 text-left">
                    Deconnexion
                  </button>
                </>
              ) : (
                <Link to="/auth" className="text-2xl font-medium tracking-tight">Connexion</Link>
              )}
              <Link to="/book" className="bg-[#1C1C1C] text-[#FBFBF9] px-6 py-4 rounded-full text-center font-medium mt-4 text-lg">
                Prendre rendez-vous
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
