import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone } from 'lucide-react';

const Instagram = ({ className }: { className?: string }) => (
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
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Contact = () => {
  const { t } = useTranslation();

  return (
    <section id="contact" className="py-20 relative bg-dark-bg border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-shadow-neon-blue">
            {t('contact')}
          </h2>
          <div className="h-1 w-24 bg-neon-blue mx-auto rounded-full box-shadow-neon-blue"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8 justify-center"
          >
            <div className="glass-panel p-8 rounded-2xl flex items-start gap-4 hover:border-neon-blue/50 transition-colors">
              <div className="p-4 bg-neon-blue/10 rounded-full flex-shrink-0">
                <Phone className="w-8 h-8 text-neon-blue" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{t('phone')}</h3>
                <p className="text-gray-400 mb-2">Qo'ng'iroq qiling / Zvonite</p>
                <a href="tel:+998770733555" className="text-2xl font-bold text-neon-blue hover:text-white transition-colors">
                  +998-77-073-35-55
                </a>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-2xl flex items-start gap-4 hover:border-neon-purple/50 transition-colors">
              <div className="p-4 bg-neon-purple/10 rounded-full flex-shrink-0">
                <Instagram className="w-8 h-8 text-neon-purple" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Instagram</h3>
                <p className="text-gray-400 mb-2">Obuna bo'ling / Podpishites</p>
                <a href="https://www.instagram.com/full_five_games/?hl=en" target="_blank" rel="noopener noreferrer" className="text-xl font-bold text-neon-purple hover:text-white transition-colors">
                  @full_five_games
                </a>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-2xl flex items-start gap-4 hover:border-neon-green/50 transition-colors">
              <div className="p-4 bg-neon-green/10 rounded-full flex-shrink-0">
                <MapPin className="w-8 h-8 text-neon-green" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{t('location')}</h3>
                <p className="text-gray-400">
                  O'zbekiston, Toshkent, sergeli-4,olma marketning orqa tomoni
                </p>
              </div>
            </div>
          </motion.div>

          {/* Map Embed */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel p-2 rounded-2xl h-[350px] sm:h-[400px] md:h-[500px] border border-neon-blue/30 box-shadow-neon-blue overflow-hidden relative"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24012.60784127426!2d69.2289536!3d41.20921705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae610047ede453%3A0xfef835b1c79c7b3f!2sFULL%20FIVE%20PS_5!5e0!3m2!1sen!2s!4v1776142345566!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '1rem', filter: 'invert(90%) hue-rotate(180deg) contrast(110%)' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Full Five Location Map"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
