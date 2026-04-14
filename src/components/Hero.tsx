import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Clock } from 'lucide-react';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden" id="hero">
      {/* Background gradients */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(157,78,221,0.15)_0%,transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4 md:space-y-6"
        >
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink tracking-tighter text-shadow-neon-blue pb-2 md:pb-4 leading-tight">
            FULL FIVE
          </h1>
          <p className="text-lg sm:text-xl md:text-3xl text-gray-300 font-light max-w-3xl mx-auto px-2">
            "{t('hero_slogan')}"
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12"
        >
          <a
            href="#booking"
            className="inline-flex items-center justify-center px-10 py-5 text-xl font-bold rounded-full text-dark-bg bg-neon-blue hover:bg-white box-shadow-neon-blue transition-all duration-300 transform hover:scale-105 uppercase tracking-wide"
          >
            {t('book_now')}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl"
        >
          <div className="glass-panel p-8 rounded-2xl flex flex-col items-center gap-4 hover:border-neon-blue/50 transition-colors">
            <div className="p-4 bg-neon-blue/10 rounded-full">
              <MapPin className="w-8 h-8 text-neon-blue" />
            </div>
            <h3 className="font-semibold text-white text-lg">{t('location')}</h3>
            <a href="https://maps.app.goo.gl/KTELoKKQQLJMo1EA6" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-neon-blue transition-colors text-center">
              tashkent,sergeli-4
            </a>
          </div>

          <div className="glass-panel p-8 rounded-2xl flex flex-col items-center gap-4 hover:border-neon-purple/50 transition-colors">
            <div className="p-4 bg-neon-purple/10 rounded-full">
              <Phone className="w-8 h-8 text-neon-purple" />
            </div>
            <h3 className="font-semibold text-white text-lg">{t('phone')}</h3>
            <a href="tel:+998770733555" className="text-gray-400 hover:text-neon-purple transition-colors text-center">
              +998-77-073-35-55
            </a>
          </div>

          <div className="glass-panel p-8 rounded-2xl flex flex-col items-center gap-4 hover:border-neon-green/50 transition-colors">
            <div className="p-4 bg-neon-green/10 rounded-full">
              <Clock className="w-8 h-8 text-neon-green" />
            </div>
            <h3 className="font-semibold text-white text-lg">{t('hours')}</h3>
            <p className="text-gray-400 text-center">
              {t('24_7')}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
