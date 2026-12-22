/* =====================================================================
   НАСТРОЙКИ И ДАННЫЕ САЙТА NEO MOTORS (ДЕМО)

   Каталог машин берётся из Google Таблицы (лист «Машины»). Как подключить:
   1. Собрать таблицу: python3 neomotors-tools/make_table.py → таблица .xlsx
   (у Neo Motors своя таблица: Li Auto, Zeekr, Denza и др. — общие таблицы других салонов не подключать)
   Статусы: «в наличии», «под заказ» (метка «Под заказ»), «бронь», «продано».
   В столбце «двигатель» слова «электро» или «гибрид» дают метку на фото; «электро» (без «гибрид») попадает в фильтр «Только электро».
   2. Google Таблицы → Файл → Импорт → загрузить этот файл.
   3. Файл → Поделиться → Опубликовать в интернете → лист «Машины» → CSV →
      Опубликовать. Скопировать ссылку и вставить ниже в sheets.cars.
   Правка в таблице появляется на сайте примерно через 5 минут.

   Пока ссылки нет (или таблица не открылась) — сайт показывает машины из
   FALLBACK ниже. Это УСЛОВНЫЕ машины и цены для демо.
   ===================================================================== */
window.RA_CONFIG = {
  sheets: {
    cars: ''  // ← сюда ссылку CSV своей таблицы Neo Motors (пока пусто = машины из списка ниже)
  },

  // WhatsApp цифрами, без +. Сейчас стоит номер разработчика — чтобы на показе заявки
  // реально приходили. Для салона заменить на их номер (их WhatsApp из 2ГИС: 77080778870).
  // Пусто = WhatsApp откроется с готовым текстом и спросит, кому отправить.
  whatsapp: '77474842590',

  // Страница «Добавить машину» (add.html) для сотрудников салона: фото с телефона → Google Диск,
  // строка → лист «Машины». Сюда — ссылка …/exec скрипта neomotors-tools/add-car.gs
  // (как подключить — в начале того файла). Пусто = страница в демо-режиме, ничего не сохраняет.
  addUrl: '', // ← сюда ссылку …/exec скрипта своей таблицы (пока пусто = админка в демо-режиме)

  // Телефон салона для кнопки «Позвонить» (из их карточки 2ГИС). Пусто = кнопки нет.
  phone: '+7 708 077 88 70',

  // Кредит в калькуляторе и «≈ … ₸/мес» в карточках.
  // ВНИМАНИЕ: ставка условная, для демо. Настоящую дают банки-партнёры салона.
  credit: { rate: 24, months: [12, 24, 36, 48, 60, 72, 84], defaultMonths: 60, down: 10 },

  // 2ГИС: карточка салона и точка на карте (настоящие, из 2ГИС).
  gis: 'https://2gis.kz/astana/firm/70000001095216319',
  map: { lat: 51.08418, lon: 71.430541 }
};

/* Запасной каталог — копия data/cars.csv. Машины и цены УСЛОВНЫЕ, кроме цен «от» из 2ГИС салона (март 2026): Li L6 20 млн, L7 24 млн, L9 28,5 млн, Denza N9 34 млн, Zeekr 001 18 млн, Lexus RZ 450e 22 млн. */
window.RA_FALLBACK = {
  cars: `
марка,модель,год,пробег_км,цена,кузов,двигатель,коробка,привод,цвет,фото,статус,показывать,старая_цена
Li Auto,L6 Pro,2026,0,20000000,кроссовер,гибрид EREV,редуктор,полный,серый,img/cars/l6-gray.webp img/cars/l6-gray-2.webp,в наличии,да,
Li Auto,L7 Pro,2026,0,24000000,кроссовер,гибрид EREV,редуктор,полный,чёрный,img/cars/l7-black.webp img/cars/l7-black-2.webp,в наличии,да,
Li Auto,L9 Ultra,2026,0,28500000,кроссовер,гибрид EREV,редуктор,полный,серый,img/cars/l9-gray.webp img/cars/l9-gray-2.webp,под заказ,да,
Zeekr,001,2026,0,18000000,хэтчбек,электро,редуктор,полный,серый,img/cars/z001-blue.webp img/cars/z001-blue-2.webp,в наличии,да,
Denza,N9,2026,0,34000000,кроссовер,гибрид PHEV,редуктор,полный,чёрный,img/cars/n9-black.webp img/cars/n9-black-2.webp,под заказ,да,
Lexus,RZ 450e,2025,0,22000000,кроссовер,электро,редуктор,полный,белый,img/cars/rz-white.webp,в наличии,да,
Li Auto,L6 Max,2025,10000,18900000,кроссовер,гибрид EREV,редуктор,полный,белый,img/cars/l6-white.webp,в наличии,да,19900000
Li Auto,Mega,2025,0,33000000,минивэн,электро,редуктор,полный,белый,img/cars/mega-white.webp img/cars/mega-white-2.webp,под заказ,да,
Zeekr,7X,2026,0,17500000,кроссовер,электро,редуктор,полный,серый,img/cars/z7x-gray.webp img/cars/z7x-gray-2.webp,под заказ,да,
Deepal,S07,2026,0,13900000,кроссовер,гибрид EREV,редуктор,задний,голубой,img/cars/s07-mint.webp img/cars/s07-mint-2.webp,в наличии,да,
BYD,Han EV,2025,0,14500000,седан,электро,редуктор,полный,чёрный,img/cars/han-black.webp img/cars/han-black-2.webp,в наличии,да,
Tesla,Model Y,2025,0,21000000,кроссовер,электро,редуктор,полный,серый,img/cars/modely-gray.webp,бронь,да,
Hongqi,E-HS9,2025,0,29900000,кроссовер,электро,редуктор,полный,чёрный,img/cars/ehs9-black.webp,под заказ,да,
Li Auto,L9 Max,2025,0,27500000,кроссовер,гибрид EREV,редуктор,полный,бежевый,img/cars/l9-gold.webp img/cars/l9-gold-2.webp,продано,да,
`
};

/* Фото для примера из Wikimedia Commons (обрезаны, чужие номера размыты). Автора и лицензию надо показывать - они в окне машины.
   Когда салон даст свои снимки, заменить и фото, и строки здесь. Формат - файл: [автор, лицензия, страница фото, текст лицензии] */
window.RA_CREDITS = {
  "l6-gray": ["JustAnotherCarDesigner", "CC0", "https://commons.wikimedia.org/wiki/File:Li_Auto_L6_II_001.jpg", "http://creativecommons.org/publicdomain/zero/1.0/deed.en"],
  "l6-gray-2": ["JustAnotherCarDesigner", "CC0", "https://commons.wikimedia.org/wiki/File:Li_Auto_L6_II_002.jpg", "http://creativecommons.org/publicdomain/zero/1.0/deed.en"],
  "l7-black": ["JustAnotherCarDesigner", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Li_Auto_L7_001.jpg", "https://creativecommons.org/licenses/by-sa/4.0"],
  "l7-black-2": ["JustAnotherCarDesigner", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Li_Auto_L7_002.jpg", "https://creativecommons.org/licenses/by-sa/4.0"],
  "l9-gray": ["JustAnotherCarDesigner", "CC0", "https://commons.wikimedia.org/wiki/File:Li_Auto_L9_II_001.jpg", "http://creativecommons.org/publicdomain/zero/1.0/deed.en"],
  "l9-gray-2": ["JustAnotherCarDesigner", "CC0", "https://commons.wikimedia.org/wiki/File:Li_Auto_L9_II_002.jpg", "http://creativecommons.org/publicdomain/zero/1.0/deed.en"],
  "z001-blue": ["Zotyefan", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Zeekr_001_IMG001.jpg", "https://creativecommons.org/licenses/by-sa/4.0"],
  "z001-blue-2": ["JustAnotherCarDesigner", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Zeekr_001_002.jpg", "https://creativecommons.org/licenses/by-sa/4.0"],
  "n9-black": ["JustAnotherCarDesigner", "CC0", "https://commons.wikimedia.org/wiki/File:Denza_N9_003.jpg", "http://creativecommons.org/publicdomain/zero/1.0/deed.en"],
  "n9-black-2": ["JustAnotherCarDesigner", "CC0", "https://commons.wikimedia.org/wiki/File:Denza_N9_004.jpg", "http://creativecommons.org/publicdomain/zero/1.0/deed.en"],
  "rz-white": ["OWS Photography", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Lexus_RZ450e_(EB10)_Washington_DC_Metro_Area,_USA_(3).jpg", "https://creativecommons.org/licenses/by/4.0"],
  "l6-white": ["JustAnotherCarDesigner", "CC0", "https://commons.wikimedia.org/wiki/File:Li_Auto_L6_II_006.jpg", "http://creativecommons.org/publicdomain/zero/1.0/deed.en"],
  "mega-white": ["Tim Wu", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Li_Auto_MEGA_at_Auto_Guangzhou_2023_20231126-B.jpg", "https://creativecommons.org/licenses/by-sa/4.0"],
  "mega-white-2": ["Tim Wu", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Li_Auto_MEGA_at_Auto_Guangzhou_2023_20231126-C.jpg", "https://creativecommons.org/licenses/by-sa/4.0"],
  "z7x-gray": ["JustAnotherCarDesigner", "CC0", "https://commons.wikimedia.org/wiki/File:Zeekr_7X_008.jpg", "http://creativecommons.org/publicdomain/zero/1.0/deed.en"],
  "z7x-gray-2": ["JustAnotherCarDesigner", "CC0", "https://commons.wikimedia.org/wiki/File:Zeekr_7X_004.jpg", "http://creativecommons.org/publicdomain/zero/1.0/deed.en"],
  "s07-mint": ["Randall Ferry", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Deepal_S7_Sanming_01_2025-01-09.jpg", "https://creativecommons.org/licenses/by-sa/4.0"],
  "s07-mint-2": ["Randall Ferry", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Deepal_S7_Sanming_02_2025-01-09.jpg", "https://creativecommons.org/licenses/by-sa/4.0"],
  "han-black": ["Mariordo (Mario Roberto Durán Ortiz)", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:BYD_Han_EV_CRI_01_2022_3632.jpg", "https://creativecommons.org/licenses/by-sa/4.0"],
  "han-black-2": ["Mariordo (Mario Roberto Durán Ortiz)", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:BYD_Han_EV_CRI_01_2022_3639.jpg", "https://creativecommons.org/licenses/by-sa/4.0"],
  "modely-gray": ["Chanokchon", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:2025_Tesla_Model_Y_Juniper_Long_Range_AWD.jpg", "https://creativecommons.org/licenses/by-sa/4.0"],
  "ehs9-black": ["JoachimKohler-HB", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Hongqi_E-HS9_an_der_Weser_(2026).jpg", "https://creativecommons.org/licenses/by-sa/4.0"],
  "l9-gold": ["SAIC GM sucks", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Li_Auto_L9_003.jpg", "https://creativecommons.org/licenses/by-sa/4.0"],
  "l9-gold-2": ["SAIC GM sucks", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Li_Auto_L9_002.jpg", "https://creativecommons.org/licenses/by-sa/4.0"]
};
