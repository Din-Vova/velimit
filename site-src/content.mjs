// Тексты информационных страниц и заголовки. Главные тексты берутся из site/site.js (TEXT).
// Писать только проверенное. После правки: node tools/build-site.mjs
export const LANGS = ['da', 'en', 'uk', 'ru'];
export const PAGES = ['security', 'permissions', 'sources', 'coverage', 'help', 'versions'];
export const UPDATED = { da: 'Senest ændret', en: 'Last updated', uk: 'Востаннє змінено', ru: 'Последнее изменение' };
export const BACK = { da: 'Til forsiden', en: 'Home page', uk: 'На головну', ru: 'На главную' };

const L = {
  osm: 'https://www.openstreetmap.org/copyright',
  vm: 'https://vejman.dk/',
  police: 'https://data.gov.ua/dataset/75f81c43-c1e9-4caa-a396-8b4224823f0f',
  be: 'https://gdi.berlin.de/services/wfs/tempolimits',
  hh: 'https://geodienste.hamburg.de/HH_WFS_Zulaessige_Hoechstgeschwindigkeiten',
  ka: 'https://transparenz.karlsruhe.de/dataset/geschwindigkeiten',
  wu: 'https://daten.wuppertal.de/Transport_Verkehr/Tempo30-Zonen_EPSG4326_JSON.json',
  kbh: 'https://www.opendata.dk/',
};
// [название](ключ) превращается в ссылку.
export const LINKS = L;

export const HOME = {
  da: {
    title: 'Velimit til Android – fartgrænser og advarsler',
    description: 'Se din hastighed og vejens fartgrænse oven på navigationen. Få en advarsel, hvis du kører for hurtigt.',
    og: 'Din fart og fartgrænsen oven på navigationen',
  },
  en: {
    title: 'Velimit for Android – speed limits and warnings',
    description: 'See your speed and the road’s speed limit on top of your navigation. Get a warning when you drive too fast.',
    og: 'Your speed and the limit on top of navigation',
  },
  uk: {
    title: 'Velimit для Android – ліміти швидкості та попередження',
    description: 'Швидкість і ліміт дороги поверх навігатора. Попередження, якщо ви їдете занадто швидко.',
    og: 'Швидкість і ліміт поверх навігатора',
  },
  ru: {
    title: 'Velimit для Android – лимиты скорости и предупреждения',
    description: 'Скорость и лимит дороги поверх навигатора. Предупреждение, если вы едете слишком быстро.',
    og: 'Скорость и лимит поверх навигатора',
  },
};

// Блок: заголовок и абзацы. Строка, начинающаяся с «- », пункт списка.
export const DOCS = {
  security: {
    da: ['Sikkerhed og udgiver', [
      ['Hvem står bag', ['Velimit udgives under navnet Velimit i Danmark. Velimit er et uafhængigt hjælpeprogram og repræsenterer ingen myndighed.', 'Kontakt: {contact}']],
      ['Hent kun herfra', ['Appen ligger ikke i Google Play endnu. Den officielle fil hentes fra velimit.zgodia.dk. På forsiden står filens SHA-256-sum og signeringscertifikatets aftryk, så du kan kontrollere, at det er den rigtige fil. Det er ingen garanti for sikkerhed.']],
      ['Play Beskyttelse', ['Play Beskyttelse kan advare om, at den ikke kender appen, fordi den ikke er i butikken. Velimit beder dig aldrig om at slå Play Beskyttelse fra.']],
      ['Hvad appen ikke gør', ['- Ingen reklamer, ingen analyseværktøjer, ingen brugerkonto.', '- Ruter gemmes ikke, og din stemme optages ikke.', '- Forbindelserne er krypterede.', 'Hvilke data der sendes hvorhen, står i [privatlivspolitikken](privacy).']],
    ]],
    en: ['Security and publisher', [
      ['Who is behind it', ['Velimit is published under the name Velimit in Denmark. It is an independent aid and does not represent any authority.', 'Contact: {contact}']],
      ['Download only from here', ['The app is not in Google Play yet. The official file comes from velimit.zgodia.dk. The home page shows the SHA-256 sum of the file and the fingerprint of the signing certificate, so you can check that it is the right file. This is no guarantee of safety.']],
      ['Play Protect', ['Play Protect may warn that it does not know the app because it is not in the store. Velimit never asks you to turn Play Protect off.']],
      ['What the app does not do', ['- No ads, no analytics, no user account.', '- Routes are not saved and your voice is not recorded.', '- Connections are encrypted.', 'Which data is sent where is described in the [privacy policy](privacy) (Danish and Russian).']],
    ]],
    uk: ['Безпека та видавець', [
      ['Хто за цим стоїть', ['Velimit видається під назвою Velimit у Данії. Це незалежна допоміжна програма, вона не представляє органи влади.', 'Зв’язатися: {contact}']],
      ['Завантажуйте лише звідси', ['Програми поки немає в Google Play. Офіційний файл завантажується з velimit.zgodia.dk. На головній сторінці є SHA-256 файлу та відбиток сертифіката підпису, щоб перевірити, що це той самий файл. Це не гарантія безпеки.']],
      ['Play Захист', ['Play Захист може попередити, що не знає програму, бо її немає в магазині. Velimit ніколи не просить вимикати Play Захист.']],
      ['Чого програма не робить', ['- Немає реклами, аналітики та облікового запису.', '- Маршрути не зберігаються, голос не записується.', '- З’єднання зашифровані.', 'Які дані куди передаються, описано в [політиці конфіденційності](privacy) (данською та російською).']],
    ]],
    ru: ['Безопасность и издатель', [
      ['Кто за этим стоит', ['Velimit выпускается под названием Velimit в Дании. Это независимая вспомогательная программа, она не представляет органы власти.', 'Связаться: {contact}']],
      ['Скачивайте только отсюда', ['Программы пока нет в Google Play. Официальный файл скачивается с velimit.zgodia.dk. На главной странице есть SHA-256 файла и отпечаток сертификата подписи, чтобы проверить, что это тот самый файл. Это не гарантия безопасности.']],
      ['Play Защита', ['Play Защита может предупредить, что не знает программу, потому что её нет в магазине. Velimit никогда не просит выключать Play Защиту.']],
      ['Чего программа не делает', ['- Нет рекламы, аналитики и учётной записи.', '- Маршруты не сохраняются, голос не записывается.', '- Соединения зашифрованы.', 'Какие данные куда уходят, описано в [политике конфиденциальности](privacy).']],
    ]],
  },
  permissions: {
    da: ['Tilladelser', [
      ['Nødvendige', ['- Præcis placering: til at måle farten og finde vejen.', '- Visning over andre apps: til det lille vindue oven på navigationen.', '- Meddelelser og kørsel i forgrunden: så appen kan arbejde, mens en anden app er åben.']],
      ['Valgfrie', ['- Placering »hele tiden«: kun hvis vinduet skal starte af sig selv, når du kører. Placeringen bruges kun, mens vinduet er tændt.', '- Bluetooth: til at genkende din bil.', '- Mikrofon: kun til stemmekommandoer, efter at du har trykket på mikrofonen.']],
      ['Øvrige', ['- Internet og netværksstatus: til at hente veje, grænser og nye versioner.', '- Installere apps: så Velimit kan opdatere sig selv fra vores side.', '- Start efter genstart, vibration og holde telefonen vågen: til automatisk start og advarsler.']],
    ]],
    en: ['Permissions', [
      ['Required', ['- Precise location: to measure speed and find the road.', '- Display over other apps: for the small window on top of navigation.', '- Notifications and running in the foreground: so the app can work while another app is open.']],
      ['Optional', ['- Location “all the time”: only if the window should start by itself when you drive. Location is used only while the window is on.', '- Bluetooth: to recognise your car.', '- Microphone: only for voice commands, after you tap the microphone.']],
      ['Other', ['- Internet and network state: to download roads, limits and new versions.', '- Install apps: so Velimit can update itself from our site.', '- Start after restart, vibration and keeping the phone awake: for automatic start and warnings.']],
    ]],
    uk: ['Дозволи', [
      ['Обов’язкові', ['- Точна геопозиція: щоб вимірювати швидкість і знаходити дорогу.', '- Показ поверх інших програм: для маленького вікна поверх навігатора.', '- Сповіщення та робота на передньому плані: щоб програма працювала, поки відкрита інша.']],
      ['За бажанням', ['- Геопозиція «завжди»: лише якщо вікно має вмикатися саме, коли ви їдете. Геопозиція використовується, тільки поки вікно ввімкнене.', '- Bluetooth: щоб розпізнати вашу машину.', '- Мікрофон: лише для голосових команд, після натискання на мікрофон.']],
      ['Інші', ['- Інтернет і стан мережі: щоб завантажувати дороги, ліміти та нові версії.', '- Встановлення програм: щоб Velimit оновлювався сам із нашого сайту.', '- Запуск після перезавантаження, вібрація та щоб телефон не засинав: для автозапуску й попереджень.']],
    ]],
    ru: ['Разрешения', [
      ['Обязательные', ['- Точная геопозиция: чтобы измерять скорость и находить дорогу.', '- Показ поверх других программ: для маленького окна поверх навигатора.', '- Уведомления и работа на переднем плане: чтобы программа работала, пока открыта другая.']],
      ['По желанию', ['- Геопозиция «всегда»: только если окно должно включаться само, когда вы едете. Геопозиция используется, только пока окно включено.', '- Bluetooth: чтобы узнать вашу машину.', '- Микрофон: только для голосовых команд, после нажатия на микрофон.']],
      ['Остальные', ['- Интернет и состояние сети: чтобы скачивать дороги, лимиты и новые версии.', '- Установка программ: чтобы Velimit обновлялся сам с нашего сайта.', '- Запуск после перезагрузки, вибрация и чтобы телефон не засыпал: для автозапуска и предупреждений.']],
    ]],
  },
  sources: {
    da: ['Datakilder og licenser', [
      ['Kort og grænser', ['- Veje, grænser, steder, lyskryds, vejbump og markerede kameraer: [© OpenStreetMap-bidragydere](osm), ODbL 1.0.', '- Statsveje i Danmark: [vejman.dk](vm), Vejdirektoratet. Telefonen henter dem selv. Lagets beskrivelse angiver ingen licens.']],
      ['Byernes officielle grænser', ['Dataene er ændret: kun de nødvendige linjer og grænser er bevaret.', '- [Berlin](be): dl-de/zero-2-0.', '- [Hamburg](hh): Freie und Hansestadt Hamburg, Behörde für Verkehr und Mobilitätswende, dl-de/by-2-0.', '- [Karlsruhe](ka): Stadt Karlsruhe, CC BY 4.0.', '- [Wuppertal](wu): Stadt Wuppertal, CC BY 4.0.', '- [København](kbh): Københavns Kommune, Trafikhastigheder, CC BY 4.0.']],
      ['Kameraer i Ukraine', ['[Det ukrainske politis åbne datasæt](police), CC BY. Retning og om kameraet virker i dag er ikke bekræftet.']],
      ['Sådan læses tallet', ['- Et tal uden tegn kommer fra kortet, en officiel kilde eller din egen markering. Det kan stadig være forældet.', '- Et tal med »?« er en antagelse ud fra standardgrænsen.', '- Intet tal betyder, at der ikke er data.', 'Skiltene på vejen gælder altid.']],
    ]],
    en: ['Data sources and licences', [
      ['Maps and limits', ['- Roads, limits, places, traffic lights, speed bumps and mapped cameras: [© OpenStreetMap contributors](osm), ODbL 1.0.', '- State roads in Denmark: [vejman.dk](vm), Vejdirektoratet. The phone downloads them itself. The layer description states no licence.']],
      ['Official city limits', ['The data is modified: only the needed lines and limits are kept.', '- [Berlin](be): dl-de/zero-2-0.', '- [Hamburg](hh): Freie und Hansestadt Hamburg, Behörde für Verkehr und Mobilitätswende, dl-de/by-2-0.', '- [Karlsruhe](ka): Stadt Karlsruhe, CC BY 4.0.', '- [Wuppertal](wu): Stadt Wuppertal, CC BY 4.0.', '- [Copenhagen](kbh): Københavns Kommune, Trafikhastigheder, CC BY 4.0.']],
      ['Cameras in Ukraine', ['[Open dataset of the Ukrainian police](police), CC BY. Direction and whether a camera works today are not confirmed.']],
      ['How to read the number', ['- A number without a mark comes from the map, an official source or your own mark. It can still be out of date.', '- A number with “?” is an assumption based on the standard limit.', '- No number means there is no data.', 'Road signs always come first.']],
    ]],
    uk: ['Джерела даних і ліцензії', [
      ['Карти та ліміти', ['- Дороги, ліміти, місця, світлофори, лежачі поліцейські та позначені камери: [© учасники OpenStreetMap](osm), ODbL 1.0.', '- Державні дороги Данії: [vejman.dk](vm), Vejdirektoratet. Телефон завантажує їх сам. В описі шару ліцензію не вказано.']],
      ['Офіційні ліміти міст', ['Дані змінені: залишені лише потрібні лінії та ліміти.', '- [Берлін](be): dl-de/zero-2-0.', '- [Гамбург](hh): Freie und Hansestadt Hamburg, Behörde für Verkehr und Mobilitätswende, dl-de/by-2-0.', '- [Карлсруе](ka): Stadt Karlsruhe, CC BY 4.0.', '- [Вупперталь](wu): Stadt Wuppertal, CC BY 4.0.', '- [Копенгаген](kbh): Københavns Kommune, Trafikhastigheder, CC BY 4.0.']],
      ['Камери в Україні', ['[Відкритий набір Національної поліції](police), CC BY. Напрямок і те, чи працює камера зараз, не підтверджені.']],
      ['Як читати число', ['- Число без позначки взяте з карти, офіційного джерела або вашої позначки. Воно все одно може бути застарілим.', '- Число зі знаком «?» це припущення за стандартним лімітом.', '- Немає числа означає, що немає даних.', 'Вирішують завжди дорожні знаки.']],
    ]],
    ru: ['Источники данных и лицензии', [
      ['Карты и лимиты', ['- Дороги, лимиты, места, светофоры, лежачие полицейские и отмеченные камеры: [© участники OpenStreetMap](osm), ODbL 1.0.', '- Государственные дороги Дании: [vejman.dk](vm), Vejdirektoratet. Телефон скачивает их сам. В описании слоя лицензия не указана.']],
      ['Официальные лимиты городов', ['Данные изменены: оставлены только нужные линии и лимиты.', '- [Берлин](be): dl-de/zero-2-0.', '- [Гамбург](hh): Freie und Hansestadt Hamburg, Behörde für Verkehr und Mobilitätswende, dl-de/by-2-0.', '- [Карлсруэ](ka): Stadt Karlsruhe, CC BY 4.0.', '- [Вупперталь](wu): Stadt Wuppertal, CC BY 4.0.', '- [Копенгаген](kbh): Københavns Kommune, Trafikhastigheder, CC BY 4.0.']],
      ['Камеры в Украине', ['[Открытый набор Национальной полиции](police), CC BY. Направление и то, работает ли камера сейчас, не подтверждены.']],
      ['Как читать число', ['- Число без знака взято из карты, официального источника или вашей отметки. Оно всё равно может быть устаревшим.', '- Число со знаком «?» это предположение по стандартному лимиту.', '- Нет числа значит нет данных.', 'Решают всегда дорожные знаки.']],
    ]],
  },
  coverage: {
    da: ['Lande og dækning', [
      ['Danmark', ['Grænser mangler på nogle mindre gader. Statsvejenes grænser hentes fra vejman.dk. I København udfyldes huller med kommunens data. Lyskryds og vejbump er med. Kameraer: kun faste, og listen er ikke komplet. Vejkort 17 MB.']],
      ['Tyskland', ['Grænser fra kortet på ca. 46 % af vejkilometerne, ca. 16 % er antagelser med »?«, resten er tomt. Officielle data for Berlin, Hamburg, Karlsruhe og Wuppertal. Ingen kameraadvarsler, fordi loven forbyder det. Vejkort 155 MB.']],
      ['Polen', ['Grænser fra kortet på ca. 20 % af vejkilometerne, ca. 29 % er antagelser med »?«, resten er tomt. Kun faste kameraer, listen er ikke komplet. Vejkort 66 MB.']],
      ['Ukraine', ['Grænser fra kortet på ca. 11 % af vejkilometerne, resten er antagelser med »?«. Kameraer fra politiets åbne liste. Vejkort 41 MB, Odesa-regionen 2 MB.']],
      ['Vejarbejde', ['Midlertidige grænser ved vejarbejde er som regel ikke med. Følg skiltene.']],
    ]],
    en: ['Countries and coverage', [
      ['Denmark', ['Some small streets have no limit. State road limits come from vejman.dk. In Copenhagen gaps are filled with the municipality’s data. Traffic lights and speed bumps are included. Cameras: fixed only, and the list is not complete. Road data 17 MB.']],
      ['Germany', ['Limits from the map on about 46% of road kilometres, about 16% are assumptions marked “?”, the rest is empty. Official data for Berlin, Hamburg, Karlsruhe and Wuppertal. No camera warnings, because the law forbids them. Road data 155 MB.']],
      ['Poland', ['Limits from the map on about 20% of road kilometres, about 29% are assumptions marked “?”, the rest is empty. Fixed cameras only, the list is not complete. Road data 66 MB.']],
      ['Ukraine', ['Limits from the map on about 11% of road kilometres, the rest are assumptions marked “?”. Cameras from the open police list. Road data 41 MB, Odesa region 2 MB.']],
      ['Roadworks', ['Temporary limits at roadworks are usually not included. Follow the signs.']],
    ]],
    uk: ['Країни та покриття', [
      ['Данія', ['На деяких малих вулицях ліміту немає. Ліміти державних доріг беруться з vejman.dk. У Копенгагені прогалини закривають дані комуни. Є світлофори та лежачі поліцейські. Камери лише стаціонарні, список неповний. Дорожня база 17 МБ.']],
      ['Німеччина', ['Ліміт із карти приблизно на 46% кілометрів доріг, ще близько 16% припущення зі знаком «?», решта порожня. Офіційні дані Берліна, Гамбурга, Карлсруе та Вупперталя. Попереджень про камери немає, бо закон це забороняє. Дорожня база 155 МБ.']],
      ['Польща', ['Ліміт із карти приблизно на 20% кілометрів доріг, ще близько 29% припущення зі знаком «?», решта порожня. Камери лише стаціонарні, список неповний. Дорожня база 66 МБ.']],
      ['Україна', ['Ліміт із карти приблизно на 11% кілометрів доріг, решта припущення зі знаком «?». Камери з відкритого списку поліції. Дорожня база 41 МБ, Одеська область 2 МБ.']],
      ['Ремонт доріг', ['Тимчасові ліміти на ремонтах здебільшого не враховані. Дивіться на знаки.']],
    ]],
    ru: ['Страны и покрытие', [
      ['Дания', ['На некоторых малых улицах лимита нет. Лимиты государственных дорог берутся из vejman.dk. В Копенгагене пробелы закрывают данные коммуны. Есть светофоры и лежачие полицейские. Камеры только стационарные, список неполный. Дорожная база 17 МБ.']],
      ['Германия', ['Лимит из карты примерно на 46% километров дорог, ещё около 16% предположения со знаком «?», остальное пусто. Официальные данные Берлина, Гамбурга, Карлсруэ и Вупперталя. Предупреждений о камерах нет: это запрещено законом. Дорожная база 155 МБ.']],
      ['Польша', ['Лимит из карты примерно на 20% километров дорог, ещё около 29% предположения со знаком «?», остальное пусто. Камеры только стационарные, список неполный. Дорожная база 66 МБ.']],
      ['Украина', ['Лимит из карты примерно на 11% километров дорог, остальное предположения со знаком «?». Камеры из открытого списка полиции. Дорожная база 41 МБ, Одесская область 2 МБ.']],
      ['Ремонт дорог', ['Временные лимиты на ремонтах в основном не учтены. Смотрите на знаки.']],
    ]],
  },
  help: {
    da: ['Spørgsmål og svar', [
      ['Kan jeg se fartgrænsen oven på min navigation?', ['Ja. Giv Velimit lov til at vises over andre apps, så bliver det lille vindue på skærmen, mens navigationen eller musikken kører. Størrelse og udseende vælges i indstillingerne.']],
      ['Virker appen uden internet?', ['Ja, når landets vejkort er hentet. Så findes vejen og grænsen på telefonen. Uden hentet kort og uden internet vises din fart og dine egne markeringer.']],
      ['Hvordan indstiller jeg stemmen?', ['Stemmens sprog og kommandoernes sprog vælges hver for sig i indstillingerne. Telefonen skal have en stemme til talesyntese på det valgte sprog.']],
      ['Hvorfor vises der ingen grænse?', ['Vejen har ingen grænse i vores kilder, eller appen er endnu ikke sikker på, hvilken vej du kører på. Du kan selv markere grænsen, for eksempel ved at sige »skilt 80«. Se også [lande og dækning](coverage).']],
    ]],
    en: ['Questions and answers', [
      ['Can I see the speed limit on top of my navigation?', ['Yes. Allow Velimit to display over other apps and the small window stays on screen while navigation or music runs. Choose its size and look in the settings.']],
      ['Does it work without internet?', ['Yes, once the country’s road data is downloaded. The road and the limit are then found on the phone. Without downloaded data and without internet you see your speed and your own marks.']],
      ['How do I set up the voice?', ['The language of the voice and of the commands are chosen separately in the settings. The phone needs a text-to-speech voice for the chosen language.']],
      ['Why is no limit shown?', ['The road has no limit in our sources, or the app is not yet sure which road you are on. You can mark the limit yourself, for example by saying “sign 80”. See also [countries and coverage](coverage).']],
    ]],
    uk: ['Запитання та відповіді', [
      ['Чи можна бачити ліміт поверх навігатора?', ['Так. Дозвольте Velimit показуватися поверх інших програм, і маленьке вікно залишиться на екрані, поки працює навігатор або музика. Розмір і вигляд вибираються в налаштуваннях.']],
      ['Чи працює без інтернету?', ['Так, якщо завантажена дорожня база країни. Тоді дорогу й ліміт телефон визначає сам. Без бази та без інтернету видно швидкість і ваші позначки.']],
      ['Як налаштувати голос?', ['Мову голосу та мову команд вибирають окремо в налаштуваннях. У телефоні має бути голос синтезу мовлення для обраної мови.']],
      ['Чому не показано ліміт?', ['У наших джерелах для цієї дороги немає ліміту, або програма ще не впевнена, якою дорогою ви їдете. Ліміт можна позначити самому, наприклад сказати «знак 80». Див. також [країни та покриття](coverage).']],
    ]],
    ru: ['Вопросы и ответы', [
      ['Можно ли видеть лимит поверх навигатора?', ['Да. Разрешите Velimit показываться поверх других программ, и маленькое окно останется на экране, пока работает навигатор или музыка. Размер и вид выбираются в настройках.']],
      ['Работает ли без интернета?', ['Да, если скачана дорожная база страны. Тогда дорогу и лимит телефон определяет сам. Без базы и без интернета видны скорость и ваши отметки.']],
      ['Как настроить голос?', ['Язык голоса и язык команд выбираются отдельно в настройках. В телефоне должен быть голос синтеза речи для выбранного языка.']],
      ['Почему не показан лимит?', ['В наших источниках у этой дороги нет лимита, или программа ещё не уверена, по какой дороге вы едете. Лимит можно отметить самому, например сказать «знак 80». См. также [страны и покрытие](coverage).']],
    ]],
  },
};
export const VERSIONS_TITLE = { da: 'Versionshistorik', en: 'Version history', uk: 'Історія версій', ru: 'История версий' };
