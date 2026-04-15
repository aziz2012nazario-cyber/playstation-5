import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, X } from 'lucide-react';
import barDrinksImg from '../assets/bar_drinks.png';
import barSnacksImg from '../assets/bar_snacks.png';

interface BarItem {
  id: string;
  name: string;
  volume?: string;
  price: number;
  category: 'drink-05' | 'drink-1' | 'drink-15' | 'drink-glass' | 'snack' | 'energy';
  image: string;
}

const barItems: BarItem[] = [
  // 0.5L ichimliklar
  { id: 'd1', name: 'Fusetea Ananas', volume: '0.5L', price: 8000, category: 'drink-05', image: barDrinksImg },
  { id: 'd2', name: 'Fusetea Mango', volume: '0.5L', price: 8000, category: 'drink-05', image: barDrinksImg },
  { id: 'd3', name: 'Fusetea Moychechak', volume: '0.5L', price: 8000, category: 'drink-05', image: barDrinksImg },
  { id: 'd4', name: 'Lipton Limon', volume: '0.5L', price: 8000, category: 'drink-05', image: barDrinksImg },
  { id: 'd5', name: 'Lipton Malina', volume: '0.5L', price: 8000, category: 'drink-05', image: barDrinksImg },
  { id: 'd6', name: 'Cappy Pulpy', volume: '0.5L', price: 10000, category: 'drink-05', image: barDrinksImg },
  // 0.5L energetiklar
  { id: 'e1', name: 'Flash', volume: '0.5L', price: 15000, category: 'energy', image: barDrinksImg },
  { id: 'e2', name: 'Gorilla', volume: '0.5L', price: 15000, category: 'energy', image: barDrinksImg },
  { id: 'e3', name: '18+', volume: '0.5L', price: 15000, category: 'energy', image: barDrinksImg },
  { id: 'e4', name: 'Moxito', volume: '0.5L', price: 15000, category: 'energy', image: barDrinksImg },
  { id: 'e5', name: 'Adrenalin', volume: '0.5L', price: 15000, category: 'energy', image: barDrinksImg },
  // 1L ichimliklar
  { id: 'l1', name: 'Fusetea Ananas', volume: '1L', price: 15000, category: 'drink-1', image: barDrinksImg },
  { id: 'l2', name: 'Fusetea Mango', volume: '1L', price: 15000, category: 'drink-1', image: barDrinksImg },
  { id: 'l3', name: 'Fusetea Moychechak', volume: '1L', price: 15000, category: 'drink-1', image: barDrinksImg },
  { id: 'l4', name: 'Lipton Limon', volume: '1L', price: 15000, category: 'drink-1', image: barDrinksImg },
  { id: 'l5', name: 'Lipton Malina', volume: '1L', price: 15000, category: 'drink-1', image: barDrinksImg },
  { id: 'l6', name: 'Garden', volume: '1L', price: 15000, category: 'drink-1', image: barDrinksImg },
  { id: 'l7', name: 'Sprite', volume: '1L', price: 15000, category: 'drink-1', image: barDrinksImg },
  { id: 'l8', name: 'Cappy Pulpy', volume: '1L', price: 18000, category: 'drink-1', image: barDrinksImg },
  // 1.5L ichimliklar
  { id: 'b1', name: 'Fanta', volume: '1.5L', price: 18000, category: 'drink-15', image: barDrinksImg },
  { id: 'b2', name: 'Coca-Cola', volume: '1.5L', price: 18000, category: 'drink-15', image: barDrinksImg },
  { id: 'b3', name: 'Fanta Dyushes', volume: '1.5L', price: 18000, category: 'drink-15', image: barDrinksImg },
  // Shishali (o'rtacha)
  { id: 'g1', name: 'Coca-Cola (shisha)', volume: 'O\'rtacha', price: 5000, category: 'drink-glass', image: barDrinksImg },
  { id: 'g2', name: 'Fanta (shisha)', volume: 'O\'rtacha', price: 5000, category: 'drink-glass', image: barDrinksImg },
  // Gazaklar
  { id: 's1', name: 'Leys (o\'rtacha)', price: 25000, category: 'snack', image: barSnacksImg },
  { id: 's2', name: 'Leys (katta)', price: 35000, category: 'snack', image: barSnacksImg },
  { id: 's3', name: 'Qurt', price: 15000, category: 'snack', image: barSnacksImg },
  { id: 's4', name: 'Semichka', price: 25000, category: 'snack', image: barSnacksImg },
  { id: 's5', name: 'Grenkilar', price: 10000, category: 'snack', image: barSnacksImg },
];

type TabKey = 'all' | 'drink-05' | 'drink-1' | 'drink-15' | 'drink-glass' | 'energy' | 'snack';

const tabs: { key: TabKey; label: string }[] = [
  { key: 'all', label: 'Hammasi' },
  { key: 'drink-05', label: '0.5L' },
  { key: 'drink-1', label: '1L' },
  { key: 'drink-15', label: '1.5L' },
  { key: 'drink-glass', label: 'Shishali' },
  { key: 'energy', label: 'Energetik' },
  { key: 'snack', label: 'Gazaklar' },
];

const Bar = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('all');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [showOrder, setShowOrder] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);

  const filteredItems = activeTab === 'all' ? barItems : barItems.filter(i => i.category === activeTab);

  const addToCart = (id: string) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[id] > 1) {
        newCart[id] -= 1;
      } else {
        delete newCart[id];
      }
      return newCart;
    });
  };

  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [id, qty]) => {
      const item = barItems.find(i => i.id === id);
      return total + (item ? item.price * qty : 0);
    }, 0);
  };

  const getCartCount = () => {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  };

  const submitOrder = () => {
    if (!customerName.trim()) return;

    const orderItems = Object.entries(cart).map(([id, qty]) => {
      const item = barItems.find(i => i.id === id)!;
      return { name: item.name, volume: item.volume, qty, price: item.price, total: item.price * qty };
    });

    const order = {
      customerName,
      customerPhone,
      items: orderItems,
      totalPrice: getCartTotal(),
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().slice(0, 5),
    };

    const existingOrders = JSON.parse(localStorage.getItem('full_five_bar_orders') || '[]');
    localStorage.setItem('full_five_bar_orders', JSON.stringify([...existingOrders, order]));

    setOrderSuccess(true);
    setCart({});
    setCustomerName('');
    setCustomerPhone('');
    setTimeout(() => {
      setOrderSuccess(false);
      setShowOrder(false);
    }, 3000);
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('uz-UZ') + " so'm";
  };

  return (
    <section id="bar" className="py-20 relative bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-shadow-neon-green">
            🍹 Bar
          </h2>
          <div className="h-1 w-24 bg-neon-green mx-auto rounded-full box-shadow-neon-green mb-4"></div>
          <p className="text-light-text max-w-xl mx-auto">Ichimliklar va gazaklar — o'yin davomida mazali dam oling!</p>
        </motion.div>

        {/* Tab filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                activeTab === tab.key
                  ? 'bg-neon-green text-dark-bg border-neon-green box-shadow-neon-green'
                  : 'bg-white/5 text-light-text border-white/10 hover:border-white/30'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Floating cart button */}
        {getCartCount() > 0 && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={() => setShowOrder(true)}
            className="fixed bottom-6 right-6 z-40 bg-neon-green text-dark-bg px-5 py-3 rounded-full font-bold shadow-[0_0_25px_rgba(57,255,20,0.5)] flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <ShoppingCart className="w-5 h-5" />
            {getCartCount()} ta — {formatPrice(getCartTotal())}
          </motion.button>
        )}

        {/* Items grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredItems.map((item, index) => {
            const inCart = cart[item.id] || 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className={`glass-panel rounded-xl overflow-hidden border transition-all ${
                  inCart > 0 ? 'border-neon-green/50 shadow-[0_0_15px_rgba(57,255,20,0.2)]' : 'border-white/10 hover:border-white/30'
                }`}
              >
                <div className="relative h-28 sm:h-32 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-80" />
                  {item.volume && (
                    <span className="absolute top-2 right-2 bg-dark-bg/80 text-neon-blue text-xs font-bold px-2 py-0.5 rounded-full border border-neon-blue/30">
                      {item.volume}
                    </span>
                  )}
                  {inCart > 0 && (
                    <span className="absolute top-2 left-2 bg-neon-green text-dark-bg text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full">
                      {inCart}
                    </span>
                  )}
                </div>
                <div className="p-3">
                  <h4 className="text-white font-semibold text-sm mb-1 truncate">{item.name}</h4>
                  <p className="text-neon-green font-bold text-sm mb-3">{formatPrice(item.price)}</p>

                  {inCart > 0 ? (
                    <div className="flex gap-1">
                      <button
                        onClick={() => addToCart(item.id)}
                        className="flex-1 py-1.5 bg-neon-green/20 text-neon-green border border-neon-green/50 rounded-md text-xs font-bold hover:bg-neon-green hover:text-dark-bg transition-all"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="flex-1 py-1.5 bg-red-500/20 text-red-400 border border-red-500/50 rounded-md text-xs font-bold hover:bg-red-500 hover:text-white transition-all"
                      >
                        Bekor
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(item.id)}
                      className="w-full py-1.5 bg-white/10 text-white border border-white/20 rounded-md text-xs font-semibold hover:bg-neon-green hover:text-dark-bg hover:border-neon-green transition-all"
                    >
                      Sotib olish
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Order Modal */}
        {showOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel rounded-2xl border border-white/10 max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              <button onClick={() => setShowOrder(false)} className="absolute top-4 right-4 text-light-text hover:text-white">
                <X className="w-6 h-6" />
              </button>

              <h3 className="text-2xl font-bold text-white mb-6 text-center">🛒 Buyurtma</h3>

              {orderSuccess ? (
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-neon-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShoppingCart className="w-8 h-8 text-neon-green" />
                  </div>
                  <p className="text-neon-green text-xl font-bold">Buyurtma qabul qilindi!</p>
                </motion.div>
              ) : (
                <>
                  <div className="space-y-3 mb-6">
                    {Object.entries(cart).map(([id, qty]) => {
                      const item = barItems.find(i => i.id === id)!;
                      return (
                        <div key={id} className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                          <div>
                            <p className="text-white font-medium text-sm">{item.name} {item.volume && `(${item.volume})`}</p>
                            <p className="text-light-text text-xs">{qty} x {formatPrice(item.price)}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-neon-green font-bold text-sm">{formatPrice(item.price * qty)}</span>
                            <button onClick={() => removeFromCart(id)} className="text-red-400 hover:text-red-500">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t border-white/10 pt-4 mb-6">
                    <div className="flex justify-between text-lg font-bold">
                      <span className="text-white">Jami:</span>
                      <span className="text-neon-green">{formatPrice(getCartTotal())}</span>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <input
                      type="text"
                      value={customerName}
                      onChange={e => setCustomerName(e.target.value)}
                      placeholder="Ismingiz..."
                      className="w-full bg-dark-bg/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-all"
                    />
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={e => setCustomerPhone(e.target.value)}
                      placeholder="Telefon raqam..."
                      className="w-full bg-dark-bg/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-all"
                    />
                  </div>

                  <button
                    onClick={submitOrder}
                    disabled={!customerName.trim() || getCartCount() === 0}
                    className="w-full py-3 bg-neon-green text-dark-bg font-bold rounded-xl hover:bg-white transition-all uppercase tracking-widest text-sm box-shadow-neon-green disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Buyurtma berish
                  </button>
                </>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Bar;
