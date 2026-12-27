const PRICING_TIERS = {
  "square_round": [
    {
      "label": "1–19 шт",
      "label_en": "1–19 pcs",
      "price": 250,
      "price_usd": 6
    },
    {
      "label": "20–99 шт",
      "label_en": "20–99 pcs",
      "price": 200,
      "price_usd": 5
    },
    {
      "label": "100+ шт",
      "label_en": "100+ pcs",
      "price": 150,
      "price_usd": 3.5
    }
  ],
  "rect_standard": [
    {
      "label": "1–19 шт",
      "label_en": "1–19 pcs",
      "price": 200,
      "price_usd": 4.5
    },
    {
      "label": "20–99 шт",
      "label_en": "20–99 pcs",
      "price": 175,
      "price_usd": 3.5
    },
    {
      "label": "100+ шт",
      "label_en": "100+ pcs",
      "price": 150,
      "price_usd": 2.5
    }
  ],
  "rect_google_special": [
    {
      "label": "1–39 шт",
      "label_en": "1–39 pcs",
      "price": 100,
      "price_usd": 2.5
    },
    {
      "label": "40+ шт",
      "label_en": "40+ pcs",
      "price": 80,
      "price_usd": 2
    }
  ]
};

const PRODUCTS = [
  {
    "id": 1,
    "folder": "card-01",
    "name": "NFC карточка під відгуки Google квадратна (синьо-біла)",
    "pricingType": "square_round",
    "inStock": true,
    "images": [
      "photos/card-01/1.jpg",
      "photos/card-01/2.jpg",
      "photos/card-01/3.jpg",
      "photos/card-01/4.jpg",
      "photos/card-01/5.jpg",
      "photos/card-01/6.jpg",
      "photos/card-01/7.jpg",
      "photos/card-01/8.jpg"
    ],
    "description": "Більшість задоволених клієнтів готові поставити вам 5 зірок, але їм просто ліньки відкривати карти й шукати назву закладу вручну. Ця картка прибирає всі зайві кроки: гість просто торкається її смартфоном на касі чи столику — і на екрані вже відкрите вікно оцінки вашого бізнесу. Впізнавані кольори Google одразу викликають довіру і реально збільшують кількість живих відгуків у кілька разів.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Квадратна, 12 × 12 см із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "Міцний акрил товщиною 3 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "name_en": "Square Google Reviews NFC Card (Blue & White)",
    "description_en": "Most happy customers are willing to leave you a 5-star review, but they rarely bother opening Maps and searching for your business manually. This card removes every extra step: guests simply tap their smartphone at the counter or table, and your review page opens instantly. Recognizable Google colors build trust right away and multiply genuine customer reviews.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Square, 12 × 12 cm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "Durable 3 mm acrylic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ]
  },
  {
    "id": 2,
    "folder": "card-02",
    "name": "NFC карточка під Instagram квадратна",
    "pricingType": "square_round",
    "inStock": true,
    "images": [
      "photos/card-02/1.jpg",
      "photos/card-02/2.jpg",
      "photos/card-02/3.jpg",
      "photos/card-02/4.jpg"
    ],
    "description": "Перетворює звичайних відвідувачів вашого закладу на активних підписників в Instagram без жодних складних пошуків за нікнеймом. Поки гість чекає на каву, замовлення чи розрахунок на рецепції, йому достатньо прикласти телефон — і ваш профіль миттєво відкривається у додатку. Ідеально працює на підписку, відмітки в сторіс та повторні продажі.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Квадратна, 12 × 12 см із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "Міцний акрил товщиною 3 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "name_en": "Square Instagram NFC Card",
    "description_en": "Turns everyday visitors into active Instagram followers without typing usernames or searching. While a guest waits for coffee, an order, or checkout at reception, a single tap opens your Instagram profile right inside the app. Perfect for growing followers, story mentions, and repeat sales.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Square, 12 × 12 cm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "Durable 3 mm acrylic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ]
  },
  {
    "id": 4,
    "folder": "card-04",
    "name": "NFC карточка під Instagram квадратна з QR-кодом",
    "pricingType": "square_round",
    "inStock": false,
    "images": [
      "photos/card-04/1.jpg",
      "photos/card-04/2.jpg",
      "photos/card-04/3.jpg"
    ],
    "description": "Універсальне рішення для закладів, де важливо охопити абсолютно кожного гостя. Хтось любить прикласти телефон у дотик, а комусь звичніше навести камеру з відстані — тут обидва варіанти завжди перед очима. Виглядає стильно й сучасно в салонах краси, шоурумах, кав'ярнях та фотозонах, де клієнти найчастіше дістають смартфон.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Квадратна, 12 × 12 см із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "Міцний акрил товщиною 3 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу + зона під QR-код"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "name_en": "Square Instagram NFC Card with QR Code",
    "description_en": "A versatile solution designed to engage every single guest. Some prefer tapping their phone, while others are used to scanning with their camera — both options are right in front of them. Looks sleek and modern in beauty salons, showrooms, coffee shops, and photo zones where clients frequently have their phones in hand.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Square, 12 × 12 cm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "Durable 3 mm acrylic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker + QR code area"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ]
  },
  {
    "id": 19,
    "folder": "card-19",
    "name": "NFC карточка під Facebook квадратна з QR-кодом",
    "pricingType": "square_round",
    "inStock": true,
    "images": [
      "photos/card-19/1.jpg",
      "photos/card-19/2.jpg",
      "photos/card-19/3.jpg"
    ],
    "description": "Квадратна NFC-картка під Facebook із додатковим QR-кодом. Гість може торкнутися картки смартфоном або відсканувати QR-код камерою — і ваша сторінка у Facebook миттєво відкриється для підписки, лайків та відгуків.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Квадратна, 12 × 12 см із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "Міцний акрил товщиною 3 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "stockText": "Під замовлення",
    "name_en": "Square Facebook NFC Card with QR Code",
    "description_en": "A square Facebook NFC card with an additional QR code. Guests can either tap their smartphone on the card or scan the QR code with their camera — your Facebook page opens instantly for follows, likes, and reviews.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Square, 12 × 12 cm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "Durable 3 mm acrylic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ],
    "stockText_en": "Made to order"
  },
  {
    "id": 5,
    "folder": "card-05",
    "name": "NFC карточка під відгуки Google квадратна (чорно-біла)",
    "pricingType": "square_round",
    "inStock": true,
    "images": [
      "photos/card-05/1.jpg",
      "photos/card-05/2.jpg",
      "photos/card-05/3.jpg",
      "photos/card-05/4.jpg",
      "photos/card-05/5.jpg",
      "photos/card-05/6.jpg",
      "photos/card-05/7.jpg"
    ],
    "description": "Створена для інтер'єрів, де строгий стиль і мінімалізм на першому місці. Контрастне чорно-біле оформлення не вибивається із загального дизайну закладу, але завдяки яскравим золотим зіркам і знаку Google одразу притягує погляд клієнта. Допомагає стабільно піднімати рейтинг компанії на картах і обходити конкурентів у видачі.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Квадратна, 12 × 12 см із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "Міцний акрил товщиною 3 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "name_en": "Square Google Reviews NFC Card (Black & White)",
    "description_en": "Designed for interiors where clean style and minimalism come first. The high-contrast black-and-white finish blends seamlessly into your space, while bright golden stars and the Google icon immediately catch the eye. Helps steadily boost your Maps rating and outrank competitors in local search.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Square, 12 × 12 cm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "Durable 3 mm acrylic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ]
  },
  {
    "id": 6,
    "folder": "card-06",
    "name": "NFC карточка під відгуки Google квадратна (чорна)",
    "pricingType": "square_round",
    "inStock": true,
    "images": [
      "photos/card-06/1.jpg",
      "photos/card-06/2.jpg",
      "photos/card-06/3.jpg",
      "photos/card-06/4.jpg",
      "photos/card-06/5.jpg",
      "photos/card-06/6.jpg",
      "photos/card-06/7.jpg",
      "photos/card-06/8.jpg"
    ],
    "description": "Преміальний темний варіант, який ідеально лягає на дерев'яні, кам'яні чи темні стільниці у барбершопах, ресторанах, лаунж-барах та студіях. Виглядає солідно, не збирає помітних слідів від рук і працює безвідмовно роками без жодних батарейок чи налаштувань — просто приклеїли один раз, і вона щодня працює на вашу репутацію.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Квадратна, 12 × 12 см із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "Міцний акрил товщиною 3 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "name_en": "Square Google Reviews NFC Card (Black)",
    "description_en": "A premium dark edition that looks right at home on wooden, stone, or dark countertops in barbershops, restaurants, lounge bars, and studios. Resists visible smudges and works reliably for years with no batteries or setup — stick it once and let it grow your reputation every day.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Square, 12 × 12 cm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "Durable 3 mm acrylic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ]
  },
  {
    "id": 8,
    "folder": "card-08",
    "name": "NFC карточка під відгуки Google квадратна з QR-кодом",
    "pricingType": "square_round",
    "inStock": true,
    "images": [
      "photos/card-08/1.jpg",
      "photos/card-08/2.jpg",
      "photos/card-08/3.jpg"
    ],
    "description": "Поєднує два найзручніші способи залишити відгук на одній панелі: миттєвий дотик смартфоном або сканування камерою. Завдяки цьому ви не втрачаєте жодного відгуку — навіть якщо клієнт ніколи раніше не користувався безконтактними мітками або тримає телефон у товстому чохлі-гаманці.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Квадратна, 12 × 12 см із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "Міцний акрил товщиною 3 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу + зона під QR-код"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "name_en": "Square Google Reviews NFC Card with QR Code",
    "description_en": "Combines the two easiest ways to leave a review on one sleek panel: an instant smartphone tap or a quick camera scan. You never miss a review — even if a guest has never used contactless tags before or keeps their phone in a thick wallet case.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Square, 12 × 12 cm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "Durable 3 mm acrylic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker + QR code area"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ]
  },
  {
    "id": 17,
    "folder": "card-17",
    "name": "NFC карточка під відгуки Google квадратна з QR-кодом (чорна)",
    "pricingType": "square_round",
    "inStock": true,
    "images": [
      "photos/card-17/1.jpg",
      "photos/card-17/2.jpg",
      "photos/card-17/3.jpg",
      "photos/card-17/4.jpg",
      "photos/card-17/5.jpg",
      "photos/card-17/6.jpg"
    ],
    "description": "Стильна чорна квадратна NFC-картка під відгуки Google з додатковим QR-кодом. Клієнт може або торкнутися картки смартфоном, або навести камеру на QR-код — і на екрані одразу відкриється вікно оцінки вашого закладу на Google Картах.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Квадратна, 12 × 12 см із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "Міцний акрил товщиною 3 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "stockText": "Під замовлення",
    "name_en": "Square Google Reviews NFC Card with QR Code (Black)",
    "description_en": "A stylish black square Google Reviews NFC card with an additional QR code. Customers can either tap the card with their smartphone or point their camera at the QR code to immediately open your Google Maps rating window.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Square, 12 × 12 cm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "Durable 3 mm acrylic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ],
    "stockText_en": "Made to order"
  },
  {
    "id": 9,
    "folder": "card-09",
    "name": "NFC карточка під відгуки Google квадратна (англомовна)",
    "pricingType": "square_round",
    "inStock": true,
    "images": [
      "photos/card-09/1.jpg",
      "photos/card-09/2.jpg",
      "photos/card-09/3.jpg",
      "photos/card-09/4.jpg",
      "photos/card-09/5.jpg",
      "photos/card-09/6.jpg"
    ],
    "description": "Ідеальний вибір для готелів, туристичних локацій, ресторанів у центрі міста та бізнесів, які працюють на міжнародний ринок або часто приймають іноземних гостей. Зрозумілий англомовний заклик одразу підказує відвідувачу, що достатньо одного дотику телефоном, щоб оцінити ваш сервіс.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Квадратна, 12 × 12 см із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "Міцний акрил товщиною 3 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "name_en": "Square Google Reviews NFC Card (English Edition)",
    "description_en": "The ideal choice for hotels, tourist venues, downtown restaurants, and businesses serving international guests. A clear English call-to-action immediately lets visitors know that one simple tap is all it takes to rate your service.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Square, 12 × 12 cm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "Durable 3 mm acrylic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ]
  },
  {
    "id": 15,
    "folder": "card-15",
    "name": "NFC карточка під Instagram квадратна (англійська версія)",
    "pricingType": "square_round",
    "inStock": true,
    "images": [
      "photos/card-15/1.jpg",
      "photos/card-15/2.jpg",
      "photos/card-15/3.jpg",
      "photos/card-15/4.jpg",
      "photos/card-15/5.jpg",
      "photos/card-15/6.jpg"
    ],
    "description": "Англомовна квадратна NFC-картка під Instagram («Tap to follow us on Instagram»). Ідеально підходить для закладів із іноземними гостями, туристів, готелів, кав'ярень та салонів — один дотик смартфоном одразу відкриває ваш профіль у додатку без пошуку за нікнеймом.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Квадратна, 12 × 12 см із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "Міцний акрил товщиною 3 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "stockText": "Під замовлення",
    "name_en": "Square Instagram NFC Card (English Edition)",
    "description_en": "An English-language square Instagram NFC card («Tap to follow us on Instagram»). Ideal for venues with international guests, tourists, hotels, coffee shops, and salons — a single tap opens your profile directly in the app without searching.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Square, 12 × 12 cm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "Durable 3 mm acrylic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ],
    "stockText_en": "Made to order"
  },
  {
    "id": 3,
    "folder": "card-03",
    "name": "NFC карточка під TikTok квадратна",
    "pricingType": "square_round",
    "inStock": true,
    "images": [
      "photos/card-03/1.jpg",
      "photos/card-03/2.jpg",
      "photos/card-03/3.jpg",
      "photos/card-03/4.jpg",
      "photos/card-03/5.jpg",
      "photos/card-03/6.jpg"
    ],
    "description": "Живий трафік для вашого TikTok прямо з офлайн-точки. Коли клієнт бачить стильну картку на стійці чи столі, спрацьовує природна цікавість подивитися ваші ролики — один дотик телефоном одразу відкриває ваш акаунт у додатку. Особливо круто заходить у кав'ярнях, барбершопах, шоурумах, салонах та молодіжних закладах, де гості охоче підписуються і ставлять лайки.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Квадратна, 12 × 12 см із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "Міцний акрил товщиною 3 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "name_en": "Square TikTok NFC Card",
    "description_en": "Real, organic traffic for your TikTok straight from your physical location. When guests spot a stylish card on the counter or table, natural curiosity kicks in — one smartphone tap opens your TikTok account right in the app. Especially effective in coffee shops, barbershops, showrooms, salons, and youth venues.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Square, 12 × 12 cm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "Durable 3 mm acrylic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ]
  },
  {
    "id": 7,
    "folder": "card-07",
    "name": "NFC карточка під відгуки Google квадратна біла",
    "pricingType": "square_round",
    "inStock": true,
    "images": [
      "photos/card-07/1.jpg",
      "photos/card-07/2.jpg",
      "photos/card-07/3.jpg",
      "photos/card-07/4.jpg"
    ],
    "description": "Найбільш лаконічний світлий дизайн без зайвих деталей — тільки впізнаваний символ Google, п'ять зірок і короткий заклик поділитися враженнями. Чудово вписується у світлі інтер'єри клінік, стоматологій, б'юті-студій, готелів та сучасних офісів, де цінують чистоту простору й ненав'язливий сервіс.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Квадратна, 10 × 10 см із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "ПВХ-пластик товщиною 1 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "name_en": "Square White Google Reviews NFC Card",
    "description_en": "Our cleanest light design with zero clutter — just the recognizable Google emblem, five stars, and a concise prompt to share feedback. Fits effortlessly into bright interiors of clinics, dental offices, beauty studios, hotels, and modern offices.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Square, 10 × 10 cm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "1 mm PVC plastic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ]
  },
  {
    "id": 18,
    "folder": "card-18",
    "name": "NFC карточка для меню квадратна (чорна)",
    "pricingType": "square_round",
    "inStock": true,
    "images": [
      "photos/card-18/1.jpg",
      "photos/card-18/2.jpg",
      "photos/card-18/3.jpg",
      "photos/card-18/4.jpg",
      "photos/card-18/5.jpg",
      "photos/card-18/6.jpg"
    ],
    "description": "Елегантна чорна квадратна NFC-картка для швидкого доступу до електронного меню закладу («Tap to view our menu»). Гість просто прикладає телефон на столику чи барній стійці — і ваше меню миттєво відкривається на екрані без скачування додатків.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Квадратна, 12 × 12 см із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "Міцний акрил товщиною 3 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "stockText": "Під замовлення",
    "name_en": "Square Digital Menu NFC Card (Black)",
    "description_en": "An elegant black square NFC card for instant access to your digital menu («Tap to view our menu»). Guests simply tap their phone at the table or bar counter and your menu opens immediately on screen — no apps required.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Square, 12 × 12 cm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "Durable 3 mm acrylic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ],
    "stockText_en": "Made to order"
  },
  {
    "id": 10,
    "folder": "card-10",
    "name": "NFC карточка «Будемо вдячні за відгук у Google» прямокутна",
    "pricingType": "rect_google_special",
    "inStock": true,
    "images": [
      "photos/card-10/1.jpg",
      "photos/card-10/2.jpg",
      "photos/card-10/3.jpg",
      "photos/card-10/4.jpg",
      "photos/card-10/5.jpg",
      "photos/card-10/6.jpg",
      "photos/card-10/7.jpg"
    ],
    "description": "Найпрактичніша позиція для масштабування: коли хочеться поставити мітку для відгуків не тільки на одній касі, а на кожному столику, біля кожного крісла майстра, у кожному номері або видати всій команді офіціантів та кур'єрів. Мінімум витрат — максимум охоплення клієнтів у кожній точці контакту.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Прямокутна, 86 × 54 мм із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "ПВХ-пластик товщиною 1 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "name_en": "Rectangular «We Appreciate Your Google Review» NFC Card",
    "description_en": "The most cost-effective option for scaling across your entire venue: place a review tag not just at one counter, but on every table, next to every stylist's chair, in every room, or hand them out to waiters and couriers. Minimal cost, maximum customer reach at every touchpoint.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Rectangular, 86 × 54 mm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "1 mm PVC plastic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ]
  },
  {
    "id": 11,
    "folder": "card-11",
    "name": "NFC карточка під Instagram прямокутна",
    "pricingType": "rect_standard",
    "inStock": true,
    "images": [
      "photos/card-11/1.jpg",
      "photos/card-11/2.jpg",
      "photos/card-11/3.jpg",
      "photos/card-11/4.jpg",
      "photos/card-11/5.jpg",
      "photos/card-11/6.jpg",
      "photos/card-11/7.jpg"
    ],
    "description": "Яскрава та компактна картка, яку однаково зручно і закріпити на робочому місці чи касі, і тримати під рукою, щоб особисто запропонувати клієнту підписатися на ваш Instagram після вдалої покупки чи процедури. Живий візуал з фірмовими хвилями одразу чіпляє око і викликає бажання прикласти смартфон.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Прямокутна, 86 × 54 мм із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "ПВХ-пластик товщиною 1 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "name_en": "Rectangular Instagram NFC Card",
    "description_en": "A vibrant, compact card that works just as well mounted at the counter as it does in hand — making it easy to personally invite customers to follow your Instagram after a great purchase or service. The eye-catching signature design naturally invites a tap.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Rectangular, 86 × 54 mm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "1 mm PVC plastic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ]
  },
  {
    "id": 16,
    "folder": "card-16",
    "name": "NFC карточка під Instagram прямокутна (англійська версія)",
    "pricingType": "rect_standard",
    "inStock": true,
    "images": [
      "photos/card-16/1.jpg",
      "photos/card-16/2.jpg",
      "photos/card-16/3.jpg",
      "photos/card-16/4.jpg",
      "photos/card-16/5.jpg",
      "photos/card-16/6.jpg"
    ],
    "description": "Компактна прямокутна NFC-картка під Instagram англійською мовою («Tap to follow us on Instagram»). Займає мінімум місця на касі чи столику, виглядає стильно та в один дотик відкриває ваш Instagram-акаунт для нових підписників.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Прямокутна, 86 × 54 мм із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "ПВХ-пластик товщиною 1 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "stockText": "Під замовлення",
    "name_en": "Rectangular Instagram NFC Card (English Edition)",
    "description_en": "A compact rectangular Instagram NFC card in English («Tap to follow us on Instagram»). Takes up minimal space at the register or table, looks sharp, and opens your Instagram account in a single tap to grow new followers.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Rectangular, 86 × 54 mm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "1 mm PVC plastic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ],
    "stockText_en": "Made to order"
  },
  {
    "id": 12,
    "folder": "card-12",
    "name": "NFC карточка під відгуки Google прямокутна («Залиште нам відгук»)",
    "pricingType": "rect_standard",
    "inStock": true,
    "images": [
      "photos/card-12/1.jpg",
      "photos/card-12/2.jpg",
      "photos/card-12/3.jpg",
      "photos/card-12/4.jpg",
      "photos/card-12/5.jpg",
      "photos/card-12/6.jpg",
      "photos/card-12/7.jpg"
    ],
    "description": "Зручний кишеньковий і настільний формат із чітким акцентом на 5 зірок. Її легко подати гостю разом із чеком, вкласти в папку рахунку або закріпити на невеликій поверхні біля терміналу оплати, де у людини вже в руках розблокований смартфон — саме в цей момент клієнти залишають відгуки найохочіше.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Прямокутна, 86 × 54 мм із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "ПВХ-пластик товщиною 1 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "name_en": "Rectangular Google Reviews NFC Card («Leave Us a Review»)",
    "description_en": "A handy pocket and tabletop format with a clear 5-star focus. Easy to present with the check, slip into a bill folder, or mount beside the payment terminal where guests already have their unlocked phone in hand — the exact moment they are most likely to leave a review.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Rectangular, 86 × 54 mm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "1 mm PVC plastic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ]
  },
  {
    "id": 13,
    "folder": "card-13",
    "name": "NFC карточка під відгуки Google прямокутна біла",
    "pricingType": "rect_standard",
    "inStock": true,
    "images": [
      "photos/card-13/1.jpg",
      "photos/card-13/2.jpg",
      "photos/card-13/3.jpg",
      "photos/card-13/4.jpg",
      "photos/card-13/5.jpg"
    ],
    "description": "Чистий мінімалістичний варіант для тих, хто не любить перевантажених макетів. Займає мінімум місця на столі чи стійці адміністратора, виглядає охайно і водночас миттєво виконує свою головну задачу — переводить задоволеного гостя прямо на сторінку відгуків вашої компанії.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Прямокутна, 86 × 54 мм із заокругленими краями"
      },
      {
        "label": "Матеріал основи",
        "value": "ПВХ-пластик товщиною 1 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "name_en": "Rectangular White Google Reviews NFC Card",
    "description_en": "A clean, minimalist option for businesses that prefer uncluttered layouts. Takes up almost no space on a table or reception desk, looks neat, and instantly takes happy guests straight to your Google review page.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Rectangular, 86 × 54 mm with rounded corners"
      },
      {
        "label": "Base material",
        "value": "1 mm PVC plastic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ]
  },
  {
    "id": 14,
    "folder": "card-14",
    "name": "NFC карточка під відгуки Google кругла",
    "pricingType": "square_round",
    "inStock": true,
    "images": [
      "photos/card-14/1.jpg",
      "photos/card-14/2.jpg",
      "photos/card-14/3.jpg",
      "photos/card-14/4.jpg"
    ],
    "description": "Нестандартна кругла форма з яскравим фірмовим кільцем Google одразу виділяється серед звичних прямокутних табличок і візиток. Гостям чисто візуально цікаво прикласти до неї телефон, тому вона чудово працює на барних стійках, кавових острівцях та столиках очікування.",
    "specs": [
      {
        "label": "Форма та розмір",
        "value": "Кругла, діаметр 9 см"
      },
      {
        "label": "Матеріал основи",
        "value": "ПВХ-пластик товщиною 2 мм"
      },
      {
        "label": "Покриття та друк",
        "value": "Наліпка з ламінованого оракалу"
      },
      {
        "label": "Вбудований чип",
        "value": "NFC ISO 14443-4 (1000–8000 байт)"
      },
      {
        "label": "Кріплення ззаду",
        "value": "Двосторонній тонкий скотч 3M 9448A"
      }
    ],
    "name_en": "Round Google Reviews NFC Card",
    "description_en": "A distinctive circular shape with the vibrant signature Google ring that immediately stands out from standard rectangular signs and cards. Guests are visually drawn to tap their phone on it, making it a great fit for bar counters, coffee islands, and waiting tables.",
    "specs_en": [
      {
        "label": "Shape & size",
        "value": "Round, 9 cm diameter"
      },
      {
        "label": "Base material",
        "value": "2 mm PVC plastic"
      },
      {
        "label": "Coating & print",
        "value": "Laminated Oracal vinyl sticker"
      },
      {
        "label": "Built-in chip",
        "value": "NFC ISO 14443-4 (1000–8000 bytes)"
      },
      {
        "label": "Back mounting",
        "value": "3M 9448A thin double-sided tape"
      }
    ]
  }
];
