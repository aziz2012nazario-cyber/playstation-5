import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Gamepad2, Disc, Cloud } from 'lucide-react';
import ps5 from '../assets/image copy 3.png';
import ps3 from '../assets/image copy 4.png';


const Consoles = () => {
  const { t } = useTranslation();

  const consolesData = [
    {
      id: 1,
      name: 'PlayStation 5',
      count: 5,
      image: ps5,
      features: ['Disk (CD)', 'Slim', 'Digital'],
      color: 'neon-blue'
    },
    {
      id: 2,
      name: 'PlayStation 3',
      count: 1,
      image: ps3,
      features: ['Disk (CD)'],
      color: 'neon-purple'
    }
  ];

  return (
    <section id="consoles" className="py-20 bg-dark-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-shadow-neon-blue">
            {t('consoles')}
          </h2>
          <div className="h-1 w-24 bg-neon-blue mx-auto rounded-full box-shadow-neon-blue"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {consolesData.map((console, index) => (
            <motion.div
              key={console.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`glass-panel rounded-3xl overflow-hidden hover:border-${console.color}/50 transition-all duration-300 group`}
            >
              <div className="relative h-64 overflow-hidden">
                <div className={`absolute inset-0 bg-${console.color}/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500`}></div>
                <img
                  src={console.image}
                  alt={console.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute top-4 right-4 z-20 bg-dark-bg/80 backdrop-blur-sm px-4 py-2 rounded-full border border-${console.color}/30 text-${console.color} font-bold`}>
                  {console.count} x
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Gamepad2 className={`w-8 h-8 text-${console.color}`} />
                  <h3 className="text-3xl font-bold text-white">{console.name}</h3>
                </div>

                <div className="space-y-4">
                  <h4 className="text-gray-400 text-sm uppercase tracking-wider font-semibold">Turlari / Типы</h4>
                  <div className="flex flex-wrap gap-3">
                    {console.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10 hover:border-white/30 transition-colors">
                        {feature.includes('Disk') ? <Disc className="w-4 h-4 text-gray-300" /> : <Cloud className="w-4 h-4 text-gray-300" />}
                        <span className="text-gray-200 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <a href="#booking" className={`w-full block text-center py-3 rounded-full bg-${console.color}/10 border border-${console.color}/50 text-${console.color} hover:bg-${console.color} hover:text-dark-bg hover:box-shadow-${console.color} transition-all font-semibold uppercase tracking-wider`}>
                    {t('book_now')}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Consoles;
