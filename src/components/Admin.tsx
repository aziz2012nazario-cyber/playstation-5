import React, { useState, useEffect } from 'react';
import { Lock, User, Clock, Monitor, Timer, Calendar, Phone, CheckCircle, XCircle } from 'lucide-react';

interface Booking {
  firstName: string;
  lastName: string;
  phone: string;
  date: string;
  time: string;
  duration: number;
  roomId: number;
  status?: 'pending' | 'arrived' | 'cancelled';
}

const getRoomName = (id: number) => {
  const rooms: Record<number, string> = {
    1: 'Standart Xona 1',
    2: 'Standart Xona 2',
    3: 'Standart Xona 3',
    4: 'Standart Xona 4',
    5: 'Kichkina Xona',
  };
  return rooms[id] || `Xona ${id}`;
};

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('admin_auth') === 'true';
  });
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([]);

  const loadBookings = () => {
    const saved = localStorage.getItem('full_five_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        setBookings([]);
      }
    } else {
      setBookings([]);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '19871989') {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_auth', 'true');
      setError('');
    } else {
      setError('Notog\'ri parol');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_auth');
    setPassword('');
  };

  const updateBookingStatus = (index: number, newStatus: 'arrived') => {
    const updatedBookings = [...bookings];
    updatedBookings[index].status = newStatus;
    setBookings(updatedBookings);
    localStorage.setItem('full_five_bookings', JSON.stringify(updatedBookings));
  };

  const removeBooking = (index: number) => {
    const updatedBookings = bookings.filter((_, i) => i !== index);
    setBookings(updatedBookings);
    localStorage.setItem('full_five_bookings', JSON.stringify(updatedBookings));
  };

  if (!isAuthenticated) {
    return (
      <div className="py-12 bg-dark-bg flex items-center justify-center px-4 min-h-[70vh]">
        <div className="glass-panel p-8 rounded-2xl max-w-md w-full border border-white/10 shadow-[0_0_30px_rgba(0,243,255,0.15)] relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <div className="relative z-10">
            <div className="w-16 h-16 bg-neon-blue/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_15px_rgba(0,243,255,0.4)]">
              <Lock className="w-8 h-8 text-neon-blue" />
            </div>
            <h2 className="text-2xl font-bold text-center text-white mb-8 tracking-wider">Admin Panel</h2>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-light-text mb-2">Parol</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-dark-bg/50 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
                  placeholder="Parolni kiriting..."
                />
              </div>
              
              {error && <p className="text-red-500 text-sm text-center">{error}</p>}
              
              <button
                type="submit"
                className="w-full bg-neon-blue text-dark-bg font-bold py-3 px-4 rounded-xl hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.6)] focus:outline-none transition-all duration-300 uppercase tracking-widest text-sm box-shadow-neon-blue"
              >
                Kirish
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-dark-bg px-4 sm:px-6 lg:px-8 min-h-[70vh]">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-wider text-shadow-neon-blue mb-2">Boshqaruv Paneli</h1>
            <p className="text-light-text">Mijozlar tomonidan band qilingan joylar ro'yxati</p>
          </div>
          <button 
            onClick={handleLogout}
            className="px-6 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all shadow-[0_0_10px_rgba(239,68,68,0.2)] hover:shadow-[0_0_20px_rgba(239,68,68,0.6)]"
          >
            Chiqish
          </button>
        </div>

        <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="py-4 px-6 text-neon-blue font-semibold tracking-wider text-sm">MIJOZ</th>
                  <th className="py-4 px-6 text-neon-blue font-semibold tracking-wider text-sm">TELEFON</th>
                  <th className="py-4 px-6 text-neon-blue font-semibold tracking-wider text-sm">SANA / VAQT</th>
                  <th className="py-4 px-6 text-neon-blue font-semibold tracking-wider text-sm">XONA</th>
                  <th className="py-4 px-6 text-neon-blue font-semibold tracking-wider text-sm">MUDDAT</th>
                  <th className="py-4 px-6 text-neon-blue font-semibold tracking-wider text-sm">HOLAT / HARAKAT</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking, index) => {
                  const status = booking.status || 'pending';
                  return (
                    <tr 
                      key={index} 
                      className={`border-b border-white/5 transition-colors ${
                        status === 'arrived' ? 'bg-neon-green/10' :
                        index % 2 === 0 ? 'bg-transparent hover:bg-white/5' : 'bg-white/[0.02] hover:bg-white/5'
                      }`}
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border ${
                            status === 'arrived' ? 'bg-neon-green/20 border-neon-green' :
                            'bg-neon-blue/10 border-neon-blue/30'
                          }`}>
                            <User className={`w-5 h-5 ${
                              status === 'arrived' ? 'text-neon-green' :
                              'text-neon-blue'
                            }`} />
                          </div>
                          <div>
                            <p className="font-semibold text-white">{booking.firstName} {booking.lastName}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2 text-light-text">
                          <Phone className="w-4 h-4 text-white/50" />
                          <span>{booking.phone}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex flex-col gap-1 text-light-text text-sm">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-white/50" />
                            <span>{booking.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-white/50" />
                            <span>{booking.time}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <Monitor className="w-4 h-4 text-neon-pink" />
                          <span className="font-medium text-white">{getRoomName(booking.roomId)}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2 text-light-text">
                          <Timer className="w-4 h-4 text-white/50" />
                          <span>{booking.duration} soat</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          {status === 'pending' ? (
                            <button 
                              onClick={() => updateBookingStatus(index, 'arrived')}
                              className="flex items-center gap-1 px-3 py-1.5 bg-neon-green/20 text-neon-green border border-neon-green/50 hover:bg-neon-green hover:text-dark-bg rounded-md transition-all text-sm font-medium whitespace-nowrap"
                            >
                              <CheckCircle className="w-4 h-4" /> Keldi
                            </button>
                          ) : status === 'arrived' ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neon-green/20 text-neon-green text-sm font-medium border border-neon-green/30 whitespace-nowrap">
                              <CheckCircle className="w-4 h-4" /> Kelgan
                            </span>
                          ) : null}

                          <button 
                            onClick={() => removeBooking(index)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-red-500/20 text-red-500 border border-red-500/50 hover:bg-red-500 hover:text-white rounded-md transition-all text-sm font-medium whitespace-nowrap"
                          >
                            <XCircle className="w-4 h-4" /> Bekor qilish
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {bookings.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-light-text">
                      <div className="flex flex-col items-center gap-3">
                        <User className="w-12 h-12 text-white/10" />
                        <p>Hozircha band qilingan joylar yo'q</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
