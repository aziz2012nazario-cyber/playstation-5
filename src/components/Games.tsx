import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Search, X, Play } from 'lucide-react';
import fc26 from "../assets/image copy 5.png"
import fc25 from '../assets/image copy 6.png'
import fc24 from '../assets/image copy 7.png'
import pes26 from '../assets/image copy 8.png'
import pess25 from '../assets/image copy 9.png'
import pes21 from '../assets/image copy 10.png'
import pes19 from '../assets/image copy 11.png'
import pes12 from '../assets/image copy 12.png'
import gta5 from '../assets/image copy 13.png'
import minecraft from '../assets/image copy 14.png'
import mortal11 from '../assets/image copy 15.png'
import mortal1 from '../assets/image copy 16.png'
import ittakes2 from '../assets/image copy 17.png'
import crash from '../assets/image copy 18.png'
import resident from '../assets/image copy 19.png'

const gamesData = [
  { id: 1, title: 'FC 26', genre: 'Football', image: fc26, videoUrl: 'https://www.youtube.com/embed/ylYqc496X0Y?autoplay=1&mute=1', description: "Yangi davr, yangi imkoniyatlar! FC 26 bilan haqiqiy futbol olamida o'zingizni sinab ko'ring. Realistik grafika va ajoyib o'yin ritmi." },
  { id: 2, title: 'FC 25', genre: 'Football', image: fc25, videoUrl: 'https://www.youtube.com/embed/9YK0lyBI5JU?autoplay=1&mute=1', description: "Do'stlar bilan kechki qizg'in bahslar uchun eng zo'r tanlov. Goallar va hayajonli lahzalarga tayyor bo'ling!" },
  { id: 3, title: 'FC 24', genre: 'Football', image: fc24, videoUrl: 'https://www.youtube.com/embed/brHDXJlbBbE?autoplay=1&mute=1', description: "Klassikaviy jamoalar va sevimli yulduzlar. Eng yuqori darajadagi futbol simulyatori." },
  { id: 4, title: 'eFootball 2026', genre: 'Football', image: pes26, videoUrl: 'https://www.youtube.com/embed/lXUCtIGnC3I?autoplay=1&mute=1', description: "Taktika va mahorat uchrashadigan joy. eFootball sizga maydonda to'liq erkinlik beradi." },
  { id: 5, title: 'eFootball 2025', genre: 'Football', image: pess25, videoUrl: 'https://www.youtube.com/embed/kGzJCAX4JCo?autoplay=1&mute=1', description: "Haqiqiy raqobat ruhi. Jamoani tuzing va chempionlik sariga olg'a boring!" },
  { id: 6, title: 'PES 2021', genre: 'Football', image: pes21, videoUrl: 'https://www.youtube.com/embed/lopHj2YF9bM?autoplay=1&mute=1', description: "Ko'pchilik sog'ingan klassika. Ajoyib fizika dvijogi bilan do'stlarni yengishning ayni vaqti." },
  { id: 7, title: 'PES 2019', genre: 'Football', image: pes19, videoUrl: 'https://www.youtube.com/embed/oXbCN8AlkT8?autoplay=1&mute=1', description: "Eng qiziqarli lahzalar, unutilmas derbilar bu o'yinda o'z aksini topgan." },
  { id: 8, title: 'PES 2012', genre: 'Football', image: pes12, videoUrl: 'https://www.youtube.com/embed/h4dbSAQssJQ?autoplay=1&mute=1', description: "Retro uslubni xush ko'ruvchilar uchun sevimli PES 2012 tajribasi yana siz bilan." },
  { id: 9, title: 'GTA 5', genre: 'Action', image: gta5, videoUrl: 'https://www.youtube.com/embed/sB0O8-_JFMA?autoplay=1&mute=1', description: "Los-Santos ko'chalarida limitsiz erkinlik. Do'stlar bilan onlayn rejimda yoki yakka o'zi eng katta sarguzashtlarga qo'shiling!" },
  { id: 10, title: 'Minecraft', genre: 'Adventure', image: minecraft, videoUrl: 'https://www.youtube.com/embed/VqigRnlIzFM?autoplay=1&mute=1', description: "O'z olamingizni o'zingiz yarating. Cheksizlik qadar imkoniyat, qurilish, kashfiyot va do'stlar qatori qiziqarli sarguzashtlar." },
  { id: 11, title: 'Mortal Kombat 11', genre: 'Fighting', image: mortal11, videoUrl: 'https://www.youtube.com/embed/86D2q2Uvg9M?autoplay=1&mute=1', description: "Hayajonga boy epik janglar va aqlbovar qilmas Fatality-lar! Raqibni taslim qilish san'ati." },
  { id: 12, title: 'Mortal Kombat 1', genre: 'Fighting', image: mortal1, videoUrl: 'https://www.youtube.com/embed/TqNOTLfYkmk?autoplay=1&mute=1', description: "Koinotning yangi davri boshlanmoqda. Mukammal grafikada eng qizg'in duel va yakkama-yakka musobaqalar." },
  { id: 13, title: 'It Takes Two', genre: 'Multiplayer', image: ittakes2, videoUrl: 'https://www.youtube.com/embed/yWkXaZE81eM?start=4&autoplay=1&mute=1', description: "Ikkilikda o'ynash uchun yaratilgan eng mukammal co-op o'yin. Sevishganlar yoki eng yaqin do'stlar bilan o'ynash uchun ideal tanlov!" },
  { id: 14, title: 'Crash Bandicoot', genre: 'Action', image: crash, videoUrl: 'https://www.youtube.com/embed/uwX-A1nz4F4?autoplay=1&mute=1', description: "Barchamizning sevimli qahramonimizning yangi qiziqarli to'siqlar olami. Tezlik, chidamlilik va kulgi uyg'unligi." },
  { id: 15, title: 'Resident Evil Village', genre: 'Horror', image: resident, videoUrl: 'https://www.youtube.com/embed/cGTsZBZ4o8g?autoplay=1&mute=1', description: "Haqiqiy qo'rquvni his qilishga tayyormisiz? Qorong'u qishloqning barcha sirlarini oching va mudhish bo'lajak xavflardan omon qoling." },
];

const categories = ['All', 'Football', 'Action', 'Fighting', 'Horror', 'Adventure', 'Multiplayer'];

const Games = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGame, setSelectedGame] = useState<typeof gamesData[0] | null>(null);

  const filteredGames = gamesData.filter(game => {
    const matchesCategory = filter === 'All' || game.genre === filter;
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="games" className="py-20 relative overflow-hidden bg-dark-bg">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,243,255,0.05)_0%,transparent_60%)] z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-shadow-neon-purple">
            {t('games')}
          </h2>
          <div className="h-1 w-24 bg-neon-purple mx-auto rounded-full box-shadow-neon-purple"></div>
        </motion.div>

        <div className="mb-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Qidirish / Поиск..."
              className="block w-full pl-10 pr-3 py-3 border border-white/10 rounded-full leading-5 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-neon-purple focus:border-neon-purple sm:text-sm transition-all focus:box-shadow-neon-purple"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex bg-white/5 p-1 rounded-full border border-white/10 overflow-x-auto w-full md:w-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${filter === cat
                  ? 'bg-neon-purple text-dark-bg font-bold box-shadow-neon-purple'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          <AnimatePresence>
            {filteredGames.map((game) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                key={game.id}
                onClick={() => setSelectedGame(game)}
                className="glass-panel rounded-xl overflow-hidden group hover:border-neon-purple/50 transition-colors cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <div className="absolute inset-0 bg-dark-bg/20 z-10 group-hover:bg-transparent transition-colors duration-300"></div>
                  <img src={game.image} alt={game.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-dark-bg to-transparent z-20">
                    <h3 className="text-white font-bold text-sm md:text-base line-clamp-1">{game.title}</h3>
                    <span className="text-xs text-neon-blue font-medium">{game.genre}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredGames.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-500">
              Hech narsa topilmadi / Ничего не найдено
            </div>
          )}
        </motion.div>

        {/* Modal / Popup for Game Details */}
        <AnimatePresence>
          {selectedGame && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedGame(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.9, y: 30, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 30, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto glass-panel border border-neon-purple/50 rounded-2xl shadow-[0_0_50px_rgba(157,78,221,0.3)] bg-dark-bg/95 flex flex-col md:flex-row scrollbar-hide"
              >
                <button
                  onClick={() => setSelectedGame(null)}
                  className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-neon-purple text-white rounded-full transition-colors backdrop-blur-md"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Media Section */}
                <div className="w-full md:w-3/5 bg-black rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none overflow-hidden relative">
                  <div className="aspect-video md:h-full relative w-full">
                    {selectedGame.videoUrl ? (
                      <iframe
                        src={selectedGame.videoUrl}
                        title={selectedGame.title}
                        className="w-full h-full object-cover"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    ) : (
                      <img
                        src={selectedGame.image}
                        alt={selectedGame.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                </div>

                {/* Content Section */}
                <div className="w-full md:w-2/5 p-6 md:p-8 flex flex-col justify-center relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/10 blur-[50px] rounded-full z-0 pointer-events-none"></div>

                  <div className="relative z-10">
                    <span className="inline-block px-3 py-1 bg-neon-purple/20 text-neon-purple border border-neon-purple/50 rounded-full text-xs font-bold uppercase tracking-wider mb-4 w-max">
                      {selectedGame.genre}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 text-shadow-neon-purple">
                      {selectedGame.title}
                    </h2>

                    <div className="prose prose-invert max-w-none mb-8">
                      <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                        {selectedGame.description || "Ushbu o'yin orqali siz unutilmas sarguzashtlar olamiga sho'ng'iysiz. Haqiqiy do'stlar safida eng zo'r o'yin tajribasini his etish uchun bizga tashrif buyuring!"}
                      </p>
                    </div>

                    <div className="mt-auto">
                      <a
                        href="#rooms"
                        onClick={() => setSelectedGame(null)}
                        className="flex items-center justify-center gap-2 w-full py-4 bg-neon-purple text-white font-bold rounded-xl hover:bg-neon-purple/80 hover:box-shadow-neon-purple transition-all uppercase tracking-widest"
                      >
                        <Play className="w-5 h-5 fill-current" />
                        Xonani band qilish
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Games;
