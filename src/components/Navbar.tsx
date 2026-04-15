import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Gamepad2, Globe, Menu } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'uz' ? 'ru' : 'uz');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2">
            <Gamepad2 className="w-8 h-8 text-neon-blue" />
            <span className="text-2xl font-bold tracking-wider text-white text-shadow-neon-blue">
              FULL FIVE
            </span>
          </Link>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link to="/" className="text-light-text hover:text-neon-blue transition-colors px-3 py-2 rounded-md text-sm font-medium">{t('home')}</Link>
              <a href="#consoles" className="text-light-text hover:text-neon-blue transition-colors px-3 py-2 rounded-md text-sm font-medium">{t('consoles')}</a>
              <a href="#games" className="text-light-text hover:text-neon-blue transition-colors px-3 py-2 rounded-md text-sm font-medium">{t('games')}</a>
              <a href="#pricing" className="text-light-text hover:text-neon-blue transition-colors px-3 py-2 rounded-md text-sm font-medium">{t('pricing')}</a>
              <a href="#rooms" className="text-light-text hover:text-neon-blue transition-colors px-3 py-2 rounded-md text-sm font-medium">{t('rooms')}</a>
              <a href="#bar" className="text-light-text hover:text-neon-green transition-colors px-3 py-2 rounded-md text-sm font-medium">Bar</a>
              <a href="#gallery" className="text-light-text hover:text-neon-blue transition-colors px-3 py-2 rounded-md text-sm font-medium">{t('gallery') || "Galereya"}</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/admin" className="hidden md:inline-flex items-center justify-center px-4 py-2 border border-neon-blue/50 text-sm font-bold rounded-md text-neon-blue hover:bg-neon-blue hover:text-dark-bg transition-all shadow-[0_0_10px_rgba(0,243,255,0.2)]">
              Admin
            </Link>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
            >
              <Globe className="w-4 h-4" />
              {i18n.language === 'uz' ? 'RU' : 'UZ'}
            </button>
            <a href="#booking" className="hidden md:inline-flex items-center justify-center px-6 py-2 border border-transparent text-sm font-medium rounded-md text-dark-bg bg-neon-blue hover:bg-white box-shadow-neon-blue transition-all">
              {t('booking')}
            </a>
            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="text-light-text hover:text-neon-blue p-2">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-dark-bg/95 backdrop-blur-3xl shadow-2xl absolute top-20 left-0 w-full min-h-[calc(100vh-5rem)] py-6 px-6 flex flex-col gap-6 z-50 overflow-y-auto">
          <Link to="/" onClick={() => setIsOpen(false)} className="text-xl font-medium text-light-text border-b border-white/5 pb-3">{t('home')}</Link>
          <a href="#consoles" onClick={() => setIsOpen(false)} className="text-xl font-medium text-light-text border-b border-white/5 pb-3">{t('consoles')}</a>
          <a href="#games" onClick={() => setIsOpen(false)} className="text-xl font-medium text-light-text border-b border-white/5 pb-3">{t('games')}</a>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="text-xl font-medium text-light-text border-b border-white/5 pb-3">{t('pricing')}</a>
          <a href="#rooms" onClick={() => setIsOpen(false)} className="text-xl font-medium text-light-text border-b border-white/5 pb-3">{t('rooms')}</a>
          <a href="#bar" onClick={() => setIsOpen(false)} className="text-xl font-medium text-neon-green border-b border-white/5 pb-3">🍹 Bar</a>
          <a href="#gallery" onClick={() => setIsOpen(false)} className="text-xl font-medium text-light-text border-b border-white/5 pb-3">{t('gallery') || "Galereya"}</a>
          <Link to="/admin" onClick={() => setIsOpen(false)} className="text-xl font-bold text-neon-blue border-b border-white/5 pb-3 mt-2">Admin Panel</Link>
          <a href="#booking" onClick={() => setIsOpen(false)} className="mt-4 text-dark-bg bg-neon-blue py-4 px-4 flex items-center justify-center font-bold text-lg rounded-xl shadow-[0_0_15px_rgba(0,243,255,0.5)]">{t('booking')}</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
