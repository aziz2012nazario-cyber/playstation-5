import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import imagecopy from '../assets/image copy.png';
import room from '../assets/image copy 2.png'
import bar from '../assets/image.png'

const galleryImages = [
  {
    id: 1,
    src: imagecopy,
    alt: 'PS5 FC25 Gameplay',
    title: 'PlayStation 5 & 4K TV',
  },
  {
    id: 2,
    src: room,
    alt: 'VIP Gaming Room',
    title: 'Comfortable Gaming Rooms',
  },
  {
    id: 3,
    src: bar,
    alt: 'Minibar with drinks and snacks',
    title: 'Minibar & Snacks',
  }
];

const Gallery = () => {
  const { t } = useTranslation();

  return (
    <section id="gallery" className="py-20 bg-dark-bg/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-shadow-neon-purple">
            {t('gallery') || "Galereya"}
          </h2>
          <div className="h-1 w-24 bg-neon-purple mx-auto rounded-full box-shadow-neon-purple"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group relative glass-panel rounded-xl overflow-hidden border border-white/10 hover:border-neon-purple/50 transition-all cursor-pointer h-64 md:h-80"
            >
              <div className="absolute inset-0 bg-dark-bg/40 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold text-lg px-4 py-2 bg-neon-purple/80 rounded-lg transform translate-y-4 group-hover:translate-y-0 transition-all text-center">
                  {img.title}
                </span>
              </div>
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
