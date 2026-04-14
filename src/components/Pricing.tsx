import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Flame, Clock, Check } from 'lucide-react';

const Pricing = () => {
  const { t } = useTranslation();

  return (
    <section id="pricing" className="py-20 relative bg-dark-bg text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-shadow-neon-blue">
            {t('pricing')}
          </h2>
          <div className="h-1 w-24 bg-neon-blue mx-auto rounded-full box-shadow-neon-blue"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Base Plan */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-neon-blue/50 transition-all flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold">Standard</h3>
              <Clock className="w-6 h-6 text-neon-blue" />
            </div>
            <div className="mb-8">
              <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-white text-shadow-neon-blue">
                35 000
              </span>
              <span className="text-gray-400"> so'm/soat</span>
            </div>
            
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-neon-blue" />
                <span className="text-gray-300">PS5 yoki PS3</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-neon-blue" />
                <span className="text-gray-300">Barcha o'yinlar</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-neon-blue" />
                <span className="text-gray-300">Joystiklar</span>
              </li>
            </ul>
            
            <a href="#booking" className="w-full py-3 rounded-full bg-white/5 border border-neon-blue/30 text-neon-blue hover:bg-neon-blue hover:text-dark-bg hover:box-shadow-neon-blue transition-all font-semibold text-center block">
              {t('book_now')}
            </a>
          </motion.div>

          {/* Action/Promo Plan */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel p-8 rounded-2xl border-2 border-neon-pink shadow-[0_0_30px_rgba(247,37,133,0.3)] hover:shadow-[0_0_50px_rgba(247,37,133,0.5)] transition-all flex flex-col relative transform md:-translate-y-4"
          >
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-neon-pink text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1 uppercase tracking-wider box-shadow-neon-pink">
              <Flame className="w-4 h-4" /> Aksiya
            </div>
            
            <div className="flex items-center justify-between mb-8 mt-2">
              <h3 className="text-2xl font-bold">3 Soatlik paket</h3>
              <Clock className="w-6 h-6 text-neon-pink" />
            </div>
            <div className="mb-8">
              <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-white text-shadow-neon-pink">
                100 000
              </span>
              <span className="text-gray-400"> so'm</span>
            </div>
            
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-neon-pink" />
                <span className="text-gray-300">3 soat uzluksiz o'yin</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-neon-pink" />
                <span className="text-gray-300">Barcha o'yinlar va xonalar</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-neon-pink" />
                <span className="text-gray-300">Tez va ustun bron</span>
              </li>
            </ul>
            
            <a href="#booking" className="w-full py-3 rounded-full bg-neon-pink border border-neon-pink text-white hover:bg-white hover:text-neon-pink transition-all font-semibold text-center block shadow-[0_0_15px_rgba(247,37,133,0.5)]">
              {t('book_now')}
            </a>
          </motion.div>

          {/* Combo Plan */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass-panel p-8 rounded-2xl border border-neon-purple/50 shadow-[0_0_20px_rgba(157,78,221,0.2)] hover:shadow-[0_0_40px_rgba(157,78,221,0.4)] transition-all flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold">Kombo Paket</h3>
              <Flame className="w-6 h-6 text-neon-purple" />
            </div>
            <div className="mb-8">
              <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-white text-shadow-neon-purple">
                100 000
              </span>
              <span className="text-gray-400"> so'm</span>
            </div>
            
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-neon-purple" />
                <span className="text-gray-300">2 soat o'yin</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-neon-purple" />
                <span className="text-gray-300">PS5 yoki PS3</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-neon-purple" />
                <span className="text-gray-300 text-neon-purple font-semibold">+ Lays & Cola</span>
              </li>
            </ul>
            
            <a href="#booking" className="w-full py-3 rounded-full bg-white/5 border border-neon-purple text-neon-purple hover:bg-neon-purple hover:text-white hover:box-shadow-neon-purple transition-all font-semibold text-center block">
              {t('book_now')}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
