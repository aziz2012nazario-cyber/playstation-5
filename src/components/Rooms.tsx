import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { Users, AlertCircle, CheckCircle2 } from 'lucide-react';
import room from '../assets/image copy 2.png';

type BookingFormData = {
  firstName: string;
  lastName: string;
  phone: string;
  date: string;
  time: string;
  duration: number;
  roomId: number;
};

const roomsData = [
  { id: 1, name: 'Standart Xona 1', capacity: 4, type: 'standard', isBusy: false, image: room },
  { id: 2, name: 'Standart Xona 2', capacity: 4, type: 'standard', isBusy: false, image: room },
  { id: 3, name: 'Standart Xona 3', capacity: 4, type: 'standard', isBusy: false, image: room },
  { id: 4, name: 'Standart Xona 4', capacity: 4, type: 'standard', isBusy: false, image: room },
  { id: 5, name: 'Kichkina Xona', capacity: 2, type: 'small', isBusy: false, image: room },
];

const Rooms = () => {
  const { t } = useTranslation();
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeBookings, setActiveBookings] = useState<any[]>([]);
  const [busyMessage, setBusyMessage] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors }, reset, getValues } = useForm<BookingFormData>();

  const loadBookedRooms = () => {
    const existingBookings = JSON.parse(localStorage.getItem('full_five_bookings') || '[]');
    setActiveBookings(existingBookings);
  };

  useEffect(() => {
    loadBookedRooms();
    const handleStorageChange = () => loadBookedRooms();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const onSubmit = (data: BookingFormData) => {
    console.log("Booking Data: ", data);
    const existingBookings = JSON.parse(localStorage.getItem('full_five_bookings') || '[]');
    localStorage.setItem('full_five_bookings', JSON.stringify([...existingBookings, data]));
    
    // Update local state so it immediately reflects booked
    loadBookedRooms();

    setIsSuccess(true);
    reset();
    setSelectedRoom(null);

    setTimeout(() => {
      setIsSuccess(false);
    }, 5000);
  };

  const handleBookRoom = (roomId: number, isActuallyBusy: boolean, booking?: any) => {
    if (isActuallyBusy) {
      if (booking) {
        setBusyMessage(`Ushbu xona band qilingan. U ${booking.duration} soatdan so'ng bo'shaydi.`);
      } else {
        setBusyMessage(`Kechirasiz, ushbu xona ayni vaqtda band.`);
      }
      setTimeout(() => setBusyMessage(null), 4000);
      return;
    }
    
    setBusyMessage(null);
    setSelectedRoom(roomId);

    const formElement = document.getElementById('booking-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="rooms" className="py-20 relative bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-shadow-neon-pink">
            {t('rooms')}
          </h2>
          <div className="h-1 w-24 bg-neon-pink mx-auto rounded-full box-shadow-neon-pink mb-8"></div>
          
          {busyMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md mx-auto p-4 bg-red-500/10 border border-red-500/50 text-red-400 rounded-lg flex items-center justify-center gap-3 backdrop-blur-md"
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="font-medium">{busyMessage}</p>
            </motion.div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20 max-w-5xl mx-auto">
          {roomsData.map((room, index) => {
            const booking = activeBookings.find(b => Number(b.roomId) === room.id);
            const isActuallyBusy = room.isBusy || !!booking;
            return (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`glass-panel rounded-xl overflow-hidden ${selectedRoom === room.id ? 'border-neon-pink box-shadow-neon-pink' : 'border-white/10 hover:border-white/30'} transition-all`}
            >
              <div className="relative h-48">
                <div className={`absolute inset-0 bg-dark-bg/20 z-10`}></div>
                <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 z-20">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg ${isActuallyBusy ? 'bg-red-500/90 text-white' : 'bg-neon-green/90 text-dark-bg'}`}>
                    {isActuallyBusy ? 'Band (Busy)' : 'Bo\'sh (Free)'}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-white mb-2">{room.name}</h3>
                <div className="flex items-center gap-2 text-gray-400 mb-6">
                  <Users className="w-5 h-5" />
                  <span>{room.capacity} kishilik</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleBookRoom(room.id, isActuallyBusy, booking)}
                  className={`w-full py-2 rounded-lg font-semibold transition-all ${isActuallyBusy
                    ? 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                    : selectedRoom === room.id
                      ? 'bg-neon-pink text-white border border-neon-pink box-shadow-neon-pink'
                      : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                    }`}
                >
                  {isActuallyBusy ? 'Band qilingan' : selectedRoom === room.id ? 'Tanlandi' : 'Tanlash'}
                </button>
              </div>
            </motion.div>
          )})}
        </div>

        <div id="booking" className="scroll-mt-24 pt-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto glass-panel p-5 sm:p-8 md:p-12 rounded-3xl border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/10 blur-[100px] rounded-full z-0 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-pink/10 blur-[100px] rounded-full z-0 pointer-events-none"></div>

            <div className="relative z-10" id="booking-form">
              <h2 className="text-3xl font-bold text-white mb-8 text-center uppercase tracking-widest">{t('booking')}</h2>

              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-8 p-4 bg-neon-green/20 border border-neon-green/50 text-neon-green rounded-lg flex items-center gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
                  <p className="font-medium">Muvaffaqiyatli band qilindi! Tez orada siz bilan bog'lanamiz.</p>
                </motion.div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Ism</label>
                    <input
                      {...register("firstName", { required: true })}
                      className="w-full bg-dark-bg/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all backdrop-blur-md"
                      placeholder="Ali"
                    />
                    {errors.firstName && <span className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Majburiy maydon</span>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Familiya</label>
                    <input
                      {...register("lastName", { required: true })}
                      className="w-full bg-dark-bg/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all backdrop-blur-md"
                      placeholder="Valiyev"
                    />
                    {errors.lastName && <span className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Majburiy maydon</span>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Telefon raqami</label>
                  <input
                    {...register("phone", { required: true, pattern: /^[0-9+() -]+$/ })}
                    className="w-full bg-dark-bg/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all backdrop-blur-md"
                    placeholder="+998 90 123 45 67"
                  />
                  {errors.phone && <span className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> To'g'ri telefon raqam kiriting</span>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Qachon keladi (Sana)</label>
                    <input
                      type="date"
                      {...register("date", { 
                        required: "Sana kiritish majburiy",
                        validate: (value) => {
                          const today = new Date();
                          today.setHours(0, 0, 0, 0);
                          const selected = new Date(value);
                          if (selected < today) return "O'tgan sanani kiritish mumkin emas";
                          return true;
                        }
                      })}
                      className="w-full bg-dark-bg/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all [color-scheme:dark] backdrop-blur-md"
                    />
                    {errors.date && <span className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.date.message}</span>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Qachon keladi (Vaqt)</label>
                    <input
                      type="time"
                      {...register("time", { 
                        required: "Vaqt kiritish majburiy",
                        validate: (value) => {
                          const formDate = getValues('date');
                          if (!formDate) return true;
                          const currentDateTime = new Date();
                          const targetDateTime = new Date(`${formDate}T${value}`);
                          if (targetDateTime < currentDateTime) return "Kiritilgan vaqt o'tib ketgan";
                          return true;
                        }
                      })}
                      className="w-full bg-dark-bg/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all [color-scheme:dark] backdrop-blur-md"
                    />
                    {errors.time && <span className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.time.message}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Necha soat o'tiradi</label>
                    <select
                      {...register("duration", { required: true })}
                      className="w-full bg-dark-bg/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all backdrop-blur-md"
                    >
                      <option value="1">1 soat</option>
                      <option value="2">2 soat</option>
                      <option value="3">3 soat (Aksiya)</option>
                      <option value="4">4 soat</option>
                      <option value="5">5 soat</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Qaysi xona</label>
                    <select
                      {...register("roomId", { required: true })}
                      value={selectedRoom || ""}
                      onChange={(e) => setSelectedRoom(Number(e.target.value))}
                      className="w-full bg-dark-bg/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all backdrop-blur-md"
                    >
                      <option value="" disabled>Xonani tanlang</option>
                      {roomsData.filter(r => !r.isBusy && !activeBookings.some(b => Number(b.roomId) === r.id)).map(room => (
                        <option key={room.id} value={room.id}>{room.name}</option>
                      ))}
                    </select>
                    {errors.roomId && <span className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Xonani tanlang</span>}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 mt-8 bg-neon-blue text-dark-bg font-bold text-lg rounded-xl hover:bg-white transition-all transform hover:scale-[1.02] active:scale-95 box-shadow-neon-blue uppercase tracking-widest border border-transparent hover:border-white"
                >
                  Band qilish
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Rooms;
