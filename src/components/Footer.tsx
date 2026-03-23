import { Link } from 'react-router-dom';
import logoMark from '../assets/isandra-logo-mark.svg';

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1C] text-[#FBFBF9] py-20 px-6 rounded-t-[3rem] mt-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center gap-3 text-2xl font-semibold tracking-tight mb-6">
            <img src={logoMark} alt="Logo Isandra Coiffure" className="w-11 h-11 rounded-2xl shadow-sm" />
            Isandra Coiffure
          </Link>
          <p className="text-[#FBFBF9]/60 max-w-sm text-sm leading-relaxed">
            Coupes, couleurs et soins haut de gamme dans une atmosphere chaleureuse. Votre style merite une attention experte.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold mb-6 text-lg">Navigation</h4>
          <ul className="space-y-4 text-sm text-[#FBFBF9]/60">
            <li><Link to="/about" className="hover:text-[#D4A373] transition-colors">Le salon</Link></li>
            <li><Link to="/services" className="hover:text-[#D4A373] transition-colors">Prestations</Link></li>
            <li><Link to="/book" className="hover:text-[#D4A373] transition-colors">Prendre rendez-vous</Link></li>
            <li><Link to="/contact" className="hover:text-[#D4A373] transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-6 text-lg">Contact</h4>
          <ul className="space-y-4 text-sm text-[#FBFBF9]/60">
            <li>123 Beauty Avenue, Paris</li>
            <li>+33 1 23 45 67 89</li>
            <li>hello@isandracoiffure.com</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-[#FBFBF9]/40">
        <p>&copy; {new Date().getFullYear()} Isandra Coiffure. Tous droits reserves.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link to="#" className="hover:text-white">Politique de confidentialite</Link>
          <Link to="#" className="hover:text-white">Conditions d utilisation</Link>
        </div>
      </div>
    </footer>
  );
}
