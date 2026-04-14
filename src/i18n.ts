import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  uz: {
    translation: {
      "home": "Asosiy",
      "consoles": "Konsollar",
      "games": "O'yinlar",
      "pricing": "Narxlar",
      "rooms": "Xonalar",
      "booking": "Sotib olish",
      "contact": "Aloqa",
      "hero_slogan": "Narxi bizda arzon va sifatlidir",
      "book_now": "Hozir band qilish",
      "location": "Manzil",
      "phone": "Telefon raqam",
      "hours": "Ish vaqti",
      "24_7": "24/7 (Dam olish kunlarisiz)",
    }
  },
  ru: {
    translation: {
      "home": "Главная",
      "consoles": "Консоли",
      "games": "Игры",
      "pricing": "Цены",
      "rooms": "Комнаты",
      "booking": "Бронирование",
      "contact": "Контакты",
      "hero_slogan": "Цены у нас доступные, а качество высокое",
      "book_now": "Забронировать сейчас",
      "location": "Локация",
      "phone": "Телефон",
      "hours": "Время работы",
      "24_7": "24/7 (Без выходных)",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'uz',
    fallbackLng: 'ru',
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
