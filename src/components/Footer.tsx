import React from 'react';
import { useTranslation } from 'react-i18next';
import { Gamepad2, MapPin, Phone } from 'lucide-react';

const Instagram = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-dark-surface border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-8 h-8 text-neon-blue" />
              <span className="text-2xl font-bold tracking-wider text-white text-shadow-neon-blue">
                FULL FIVE
              </span>
            </div>
            <p className="text-gray-400">
              {t('hero_slogan')}
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Menu</h3>
            <ul className="space-y-2">
              <li><a href="#consoles" className="text-gray-400 hover:text-neon-blue transition-colors">{t('consoles')}</a></li>
              <li><a href="#games" className="text-gray-400 hover:text-neon-blue transition-colors">{t('games')}</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-neon-blue transition-colors">{t('pricing')}</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">{t('contact')}</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-neon-blue flex-shrink-0" />
                <a href="https://maps.app.goo.gl/KTELoKKQQLJMo1EA6" target="_blank" rel="noopener noreferrer" className="hover:text-neon-blue transition-colors">
                  {t('location')}
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-neon-blue flex-shrink-0" />
                <a href="tel:+998770733555" className="hover:text-neon-blue transition-colors">+998-77-073-35-55</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Instagram className="w-5 h-5 text-neon-purple flex-shrink-0" />
                <a href="https://www.instagram.com/full_five_games/?hl=en" target="_blank" rel="noopener noreferrer" className="hover:text-neon-purple transition-colors">
                  @full_five_games
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} FULL FIVE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
