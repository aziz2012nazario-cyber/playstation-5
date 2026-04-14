import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

type Message = {
  id: string;
  text: string;
  isUser: boolean;
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      text: "Salom! FULL FIVE o'yin klubiga xush kelibsiz! Men sizning shaxsiy yordamchingizman. Qanday yordam bera olaman?",
      isUser: false
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const generateResponse = async (userText: string) => {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (apiKey) {
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{
              role: "user",
              parts: [{ text: `You are an AI assistant for a local PlayStation gaming lounge named 'FULL FIVE' in Tashkent. Answer politely, concisely, and helpfully in Uzbek language. If someone asks about games, mention FC 26, PES 2021, Mortal Kombat, GTA 5. If they ask about prices, say Sofas are 40,000 UZS/hour and VIP are 100,000 UZS/hour. The user asks: ${userText}` }]
            }]
          })
        });
        const data = await response.json();
        if (data.candidates && data.candidates.length > 0) {
          return data.candidates[0].content.parts[0].text;
        }
      } catch (error) {
        console.error("Gemini API Error:", error);
      }
    }

    const text = userText.toLowerCase();
    
    if (text.includes("narx") || text.includes("qancha") || text.includes("pul")) {
      return "Soffa xonalarimiz soatiga 40,000 so'mdan boshlanadi, VIP xonalarimiz esa o'rtacha 5-7 kishi sig'imli bo'lib soatiga 100,000 so'mni tashkil etadi.";
    }
    if (text.includes("qayer") || text.includes("manzil") || text.includes("joy")) {
      return "Biz Toshkent shahri Sergeli-4 tumanida, Olma marketning orqa tomonida joylashganmiz.";
    }
    if (text.includes("fc 26") || text.includes("fifa 26")) {
      return "FC 26 — Yangi davr, yangi imkoniyatlar! Haqiqiy futbol olamida o'zingizni sinab ko'ring. Realistik grafika va ajoyib o'yin ritmi.";
    }
    if (text.includes("fc 25") || text.includes("fc 24") || text.includes("fifa")) {
      return "FC 25/24 — Do'stlar bilan kechki qizg'in bahslar uchun eng zo'r tanlov. Klubimizda eng so'nggi yangilanishlar bilan o'ynashingiz mumkin!";
    }
    if (text.includes("gta") || text.includes("gta 5") || text.includes("gta v")) {
      return "GTA 5 — Los-Santos ko'chalarida limitsiz erkinlik. Do'stlar bilan onlayn rejimda yoki yakka o'zi katta sarguzashtlarga qo'shiling!";
    }
    if (text.includes("mortal kombat") || text.includes("mk")) {
      return "Mortal Kombat — Hayajonga boy epik janglar va aqlbovar qilmas Fatality-lar! Mukammal grafikada yakkama-yakka jang qiling.";
    }
    if (text.includes("minecraft")) {
      return "Minecraft — O'z olamingizni o'zingiz yarating. Cheksizlik qadar imkoniyat, qurilish va qiziqarli sarguzashtlar do'stlar qatori!";
    }
    if (text.includes("it takes two") || text.includes("it take") || text.includes("two")) {
      return "It Takes Two — Ikkilikda o'ynash uchun yaratilgan eng mukammal co-op o'yin. Sevishganlar yoki eng yaqin do'stlar uchun ideal tanlov!";
    }
    if (text.includes("pes") || text.includes("efootball")) {
      return "PES va eFootball — Taktika va mahorat uchrashadigan joy. Klasikka bo'lgan PES 2021, 2019 lardan tortib eng yangi eFootball 26 gacha bor!";
    }
    if (text.includes("crash") || text.includes("bandicoot")) {
      return "Crash Bandicoot — Barchamizning sevimli qahramonimiz! Tezlik, chidamlilik va kulgi uyg'unligi barchaga manzur keladi.";
    }
    if (text.includes("resident evil") || text.includes("horror") || text.includes("qorqinch")) {
      return "Resident Evil Village — Haqiqiy qo'rquvni his qilishga tayyormisiz? Qorong'u qishloq sirlarini oching va mudhish xavflardan omon qoling.";
    }
    if (text.includes("o'yin") || text.includes("oyn")) {
      return "Klubimizda har qanday top o'yinlar mavjud! FC 26, PES seriyalari, GTA 5, MK1, It Takes Two va Minecraft ham bor. Saytimizning 'O'yinlar' qismiga ko'z tashlang.";
    }
    if (text.includes("salom") || text.includes("yaxshimisiz") || text.includes("qalaysiz") || text.includes("alo")) {
      return "Salom! Men AI yordamchingizman. Sizga qanday xizmat ko'rsata olaman?";
    }
    if (text.includes("bron") || text.includes("band") || text.includes("xona")) {
      return "Xonalarni band qilish uchun saytimizning 'Xonalar' bo'limiga o'ting va tanlovingizni yozib qoldiring. Biz darhol bog'lanamiz!";
    }

    return "Haqiqiy sun'iy intellekt xizmat ko'rsatishi uchun .env faylida VITE_GEMINI_API_KEY o'rnatilishi zarur! Gacha qadar men oddiy o'rgatilgan mantiq orqaligina narxlar va xonalar haqida qisqacha ma'lumot bera olaman.";
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      isUser: true
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const replyText = await generateResponse(userMessage.text);
    
    setIsTyping(false);
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: replyText,
      isUser: false
    };
    setMessages(prev => [...prev, botMessage]);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full bg-neon-purple text-white shadow-[0_0_20px_rgba(157,78,221,0.5)] z-50 flex items-center justify-center transition-all ${isOpen ? 'opacity-0 pointer-events-none scale-0' : 'opacity-100 scale-100'}`}
      >
        <MessageCircle className="w-8 h-8" />
      </motion.button>

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 w-full max-w-[350px] sm:max-w-[400px] h-[500px] max-h-[80vh] z-50 glass-panel bg-dark-bg/95 border border-neon-purple/50 rounded-2xl flex flex-col overflow-hidden shadow-2xl box-shadow-neon-purple"
          >
            {/* Header */}
            <div className="bg-neon-purple/20 border-b border-neon-purple/30 p-4 flex items-center justify-between backdrop-blur-md relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/20 to-transparent pointer-events-none"></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 rounded-full bg-neon-purple p-2 flex items-center justify-center shadow-lg">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">FULL FIVE AI</h3>
                  <span className="text-xs text-neon-purple font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Online
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors relative z-10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide bg-black/20">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`max-w-[85%] p-3 rounded-2xl ${msg.isUser ? 'bg-neon-purple text-white rounded-br-sm' : 'bg-white/10 text-gray-200 rounded-bl-sm border border-white/5'}`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </motion.div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-[85%] p-4 rounded-2xl bg-white/10 text-gray-200 rounded-bl-sm border border-white/5 flex gap-2 items-center h-10"
                  >
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                  </motion.div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-dark-bg/80 border-t border-white/10">
              <form onSubmit={handleSend} className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Xabar yozing..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 text-white text-sm focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all"
                />
                <button 
                  type="submit"
                  disabled={!input.trim()}
                  className="p-3 bg-neon-purple rounded-full text-white hover:bg-neon-purple/80 hover:shadow-[0_0_15px_rgba(157,78,221,0.5)] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
                >
                  <Send className="w-4 h-4 translate-x-[-1px] translate-y-[1px]" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
