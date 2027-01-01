'use strict';
const TEXT = {
  ru: {
    tTitle: 'Станьте тестировщиком Velimit',
    tLead: 'Ездите каждый день? Помогите сделать Velimit точнее на ваших дорогах.',
    tGet: 'Что получаете',
    tGet1: 'Более подробные карты лимитов, которые ещё не открыты для всех.',
    tGet2: 'Новые функции раньше остальных.',
    tGet3: 'Прямую связь с разработчиком: ваши замечания влияют на программу.',
    tAsk: 'Что просим',
    tAsk1: 'Ездить с Velimit хотя бы две недели.',
    tAsk2: 'Сообщать, где лимит неверный или что-то мешает.',
    tFree: 'Это бесплатно, места ограничены. Расскажите, где вы ездите и какой у вас телефон, и мы ответим на почту.',
    tApply: 'Подать заявку',
    tOr: 'Кнопка откроет письмо в вашей почте. Если не открылось, напишите сами: ',
    letter: { subject: 'Заявка в тестировщики Velimit', questions: ['Имя или псевдоним', 'Ваша почта', 'Модель телефона и версия Android', 'Где вы обычно ездите (город или район)', 'Что готовы проверять'] },
    nomaps: 'Velimit работает и без скачанных карт: если есть интернет, лимиты подгружаются сами. Без карт и без интернета программа показывает скорость и лимиты по вашим отметкам. Со скачанными картами всё быстрее и работает без связи. Некоторые карты пока закрыты и доступны только тестировщикам.',
    check: 'Проверка файла',
    checkText: 'Скачайте файл и, если хотите, проверьте его до установки: контрольная сумма SHA-256 должна совпасть с этой. Это не гарантия безопасности, а способ убедиться, что файл тот самый.',
    sha: 'SHA-256 этой версии',
    cert: 'SHA-256 сертификата подписи',
    copy: 'Копировать',
    copied: 'Скопировано',
    virus: 'Проверка на VirusTotal',
    checked: 'дата проверки',
    developer: 'Разработчик: Velimit, Дания.',
    contact: 'Связаться: ',
    privacy: 'Политика конфиденциальности',
    protectPublic: 'Play Защита может предупредить, что не знает эту программу: Velimit пока нет в магазине. Если вы скачали файл с этого сайта, нажмите «Подробнее» и «Всё равно установить».',
    stuckPublic: 'Напишите нам и приложите фото экрана с сообщением.',
    title: 'Скорость и лимит поверх любых программ',
    lead: 'Velimit показывает, как быстро вы едете и сколько здесь можно. Маленькое окно остаётся на экране, пока открыт навигатор или музыка.',
    closed: 'Пока Velimit раздаётся по личным приглашениям. Если оно у вас есть, откройте свою ссылку.',
    connect: 'Подключить обновления',
    own: 'Это ваша личная ссылка. Сохраните её: по ней программу можно поставить снова.',
    support: 'Поддержать Velimit',
    supportText: 'Velimit бесплатный. Если он вам помогает, можно добровольно поддержать разработку. На работу программы это не влияет.',
    donate: 'Поддержать',
    get: 'Скачать для Android', trial: 'Пробная версия для Дании, Германии, Польши и Украины. Решают всегда дорожные знаки.',
    alt: 'Главный экран Velimit: скорость 47, лимит 50, через 180 метров лимит 40, карта улиц',
    looks: 'Как это выглядит', facts: 'Подробнее', how: 'Как установить', keep: 'Обновления',
    keepManual: 'Пока открытая версия не обновляется сама: когда здесь появится новая, скачайте её и установите поверх. Настройки, отметки и дорожная база остаются.',
    keepText: 'Программа раз в день сама проверяет, нет ли новой версии, и ставит её по Wi-Fi, когда вы не едете. Настройки, отметки и дорожная база остаются. Пароли не нужны.',
    legal: 'Velimit независимая вспомогательная программа и не представляет органы власти. Данные могут запаздывать или быть неполными. За управление отвечает водитель.',
    version: (v, d, s) => `Версия ${v} от ${d}, ${s} МБ, Android 8 и новее`,
    shots: [['over', 'Едете быстрее лимита', 'Цифры и рамка становятся красными, и Velimit предупреждает голосом. На карте виден следующий знак и сколько до него осталось.'],
      ['digits', 'Выберите вид, который вам удобнее', 'Можно показывать просто крупные цифры: скорость и лимит. Когда лимит превышен, всё окно становится красным, сплошным или полупрозрачным на выбор.'],
      ['dials', 'Или спидометр', 'Окно остаётся поверх навигатора или музыки. Вид и размер меняются в настройках: маленькое, среднее или большое.'],
      ['wrongway', 'Навстречу одностороннему движению', 'Программа скажет «Не туда!» и покажет, куда идёт движение. Если вы пешком, нажмите «Я пешеход».'],
      ['marks', 'Свои отметки', 'Скажите «знак 80» или «камера», не отрываясь от дороги. На стоянке можно и кнопкой.'],
      ['places', 'Куда едем?', 'Назовите магазин, аптеку или заправку. Velimit покажет ближайшие и часы работы, а маршрут откроет в Waze, Google Maps или другом вашем навигаторе. Пока для Дании, Германии и Польши, база мест скачивается отдельно: 1,7, 33 и 9 МБ.']],
    list: [['Сейчас идёт тестирование', 'Программа бесплатная, возможны ошибки. Она работает 30 дней после последней связи с сайтом и продлевается сама, когда телефон в интернете. Если мы остановим тест, программа об этом скажет.'],
      ['Где работает', 'Дания, Германия, Польша и Украина. Страны выбираете вы и меняете в любое время. В Дании лимит есть не на всех малых улицах, в Германии и Польше он есть не на всех дорогах. В Берлине, Гамбурге, Вуппертале, Карлсруэ и Копенгагене пробелы закрывают официальные лимиты города. В Украине большинство лимитов, а в Германии и Польше часть пока предположительные, такие отмечены знаком «?».'],
      ['Без интернета', 'Дороги лежат в телефоне: Дания 17 МБ, Германия 155 МБ, Польша 66 МБ, вся Украина 41 МБ, Одесская область 2 МБ. Они обновляются сами.'],
      ['На карте', 'Светофоры и лежачие полицейские в Дании, стрелки одностороннего движения и ваши отметки: ремонт, перекрытие, сужение, временный светофор. Лишнее можно выключить.'],
      ['Камеры', 'Только стационарные и ваши отметки, и только в странах, где предупреждать о них разрешено. Список неполный.'],
      ['Ваши данные', 'Маршруты и голос не записываются, рекламы нет. Отметки остаются в телефоне. Ответы о камерах в Украине уходят, только если вы разрешили.'],
      ['Что нужно', 'Телефон с Android 8 или новее, доступ к геопозиции и показ поверх других программ. Микрофон нужен только для голосовых команд.'],
      ['Языки', 'Русский, украинский, датский и английский. Язык голоса и язык команд можно выбрать отдельно.']],
    steps: {
      get: 'Нажмите «Скачать для Android» и дождитесь конца загрузки.',
      open: 'Откройте файл Velimit: из уведомления или в программе «Файлы» («Мои файлы»), папка «Загрузки».',
      allow: 'Если телефон напишет, что установка из этого источника запрещена, нажмите там же «Настройки», включите «Разрешить установку из этого источника» и вернитесь назад.',
      closed: 'Android 11 после этого может закрыть браузер. Так и должно быть: откройте файл из «Загрузок» ещё раз.',
      closedMaybe: 'Если браузер после этого закрылся, откройте файл из «Загрузок» ещё раз.',
      protect: 'Play Защита может предупредить, что не знает эту программу: Velimit пока нет в магазине. Если доверяете тому, кто дал приглашение, нажмите «Подробнее» и «Всё равно установить».',
      samsung: 'На Samsung установку может остановить «Автоматическая блокировка». Она в «Настройках», раздел «Безопасность и конфиденциальность». Выключите её на время установки. Пока она включена, не встанут и обновления.',
      connect: 'Вернитесь сюда и нажмите «Подключить обновления». В Velimit нажмите «Разрешить», и дальше он обновляется сам.',
    },
    yours: (v) => `У вас Android ${v}, он подходит.`,
    old: (v) => `На этом телефоне Android ${v}, а Velimit нужен Android 8 или новее. Установить его здесь не получится.`,
    other: 'Velimit работает на телефонах с Android. Откройте эту ссылку на таком телефоне.',
    trouble: 'Не устанавливается?',
    problems: [['Нет вопроса о разрешении, только отказ',
        'Откройте «Настройки», найдите поиском «Установка неизвестных приложений», выберите свой браузер и разрешите.'],
      ['Настройка серая или написано, что запрещено администратором',
        'Установку запретил тот, кто управляет телефоном: работа, родительский контроль или прошивка. Обойти это Velimit не может.'],
      ['«Приложение не установлено» или файл повреждён',
        'Освободите место, удалите скачанный файл и скачайте заново.'],
      ['Всё равно никак',
        'Пришлите фото экрана с сообщением тому, кто дал вам приглашение.']],
  },
  uk: {
    tTitle: 'Станьте тестувальником Velimit',
    tLead: 'Їздите щодня? Допоможіть зробити Velimit точнішим на ваших дорогах.',
    tGet: 'Що отримуєте',
    tGet1: 'Докладніші карти лімітів, які ще не відкриті для всіх.',
    tGet2: 'Нові функції раніше за інших.',
    tGet3: 'Прямий зв’язок із розробником: ваші зауваження впливають на програму.',
    tAsk: 'Що просимо',
    tAsk1: 'Їздити з Velimit щонайменше два тижні.',
    tAsk2: 'Повідомляти, де ліміт неправильний або щось заважає.',
    tFree: 'Це безкоштовно, місця обмежені. Розкажіть, де ви їздите і який у вас телефон, і ми відповімо на пошту.',
    tApply: 'Подати заявку',
    tOr: 'Кнопка відкриє лист у вашій пошті. Якщо не відкрилося, напишіть самі: ',
    letter: { subject: 'Заявка в тестувальники Velimit', questions: ['Ім’я або псевдонім', 'Ваша пошта', 'Модель телефона і версія Android', 'Де ви зазвичай їздите (місто або район)', 'Що готові перевіряти'] },
    nomaps: 'Velimit працює і без завантажених карт: якщо є інтернет, ліміти підвантажуються самі. Без карт і без інтернету програма показує швидкість і ліміти за вашими позначками. Із завантаженими картами все швидше й працює без зв’язку. Деякі карти поки закриті й доступні лише тестувальникам.',
    check: 'Перевірка файлу',
    checkText: 'Завантажте файл і, якщо хочете, перевірте його до встановлення: контрольна сума SHA-256 має збігтися з цією. Це не гарантія безпеки, а спосіб переконатися, що файл саме той.',
    sha: 'SHA-256 цієї версії',
    cert: 'SHA-256 сертифіката підпису',
    copy: 'Копіювати',
    copied: 'Скопійовано',
    virus: 'Перевірка на VirusTotal',
    checked: 'дата перевірки',
    developer: 'Розробник: Velimit, Данія.',
    contact: 'Зв’язатися: ',
    privacy: 'Політика конфіденційності',
    protectPublic: 'Play Захист може попередити, що не знає цю програму: Velimit поки немає в магазині. Якщо ви завантажили файл із цього сайту, натисніть «Докладніше» і «Усе одно встановити».',
    stuckPublic: 'Напишіть нам і додайте фото екрана з повідомленням.',
    title: 'Швидкість і ліміт поверх будь-яких програм',
    lead: 'Velimit показує, як швидко ви їдете і скільки тут можна. Маленьке вікно залишається на екрані, поки відкрито навігатор або музику.',
    closed: 'Поки що Velimit роздають за особистими запрошеннями. Якщо воно у вас є, відкрийте своє посилання.',
    connect: 'Підключити оновлення',
    own: 'Це ваше особисте посилання. Збережіть його: за ним програму можна встановити знову.',
    support: 'Підтримати Velimit',
    supportText: 'Velimit безкоштовний. Якщо він вам допомагає, можна добровільно підтримати розробку. На роботу програми це не впливає.',
    donate: 'Підтримати',
    get: 'Завантажити для Android', trial: 'Пробна версія для Данії, Німеччини, Польщі та України. Вирішують завжди дорожні знаки.',
    alt: 'Головний екран Velimit: швидкість 47, ліміт 50, через 180 метрів ліміт 40, карта вулиць',
    looks: 'Як це виглядає', facts: 'Докладніше', how: 'Як установити', keep: 'Оновлення',
    keepManual: 'Поки що відкрита версія не оновлюється сама: коли тут з’явиться нова, завантажте її та встановіть поверх. Налаштування, позначки й дорожня база залишаються.',
    keepText: 'Програма раз на день сама перевіряє, чи немає нової версії, і встановлює її через Wi-Fi, коли ви не їдете. Налаштування, позначки й дорожня база залишаються. Паролі не потрібні.',
    legal: 'Velimit незалежна допоміжна програма і не представляє органи влади. Дані можуть запізнюватися або бути неповними. За керування відповідає водій.',
    version: (v, d, s) => `Версія ${v} від ${d}, ${s} МБ, Android 8 і новіші`,
    shots: [['over', 'Їдете швидше за ліміт', 'Цифри й рамка стають червоними, і Velimit попереджає голосом. На карті видно наступний знак і скільки до нього залишилося.'],
      ['digits', 'Виберіть вигляд, який вам зручніший', 'Можна показувати просто великі цифри: швидкість і ліміт. Коли ліміт перевищено, усе вікно стає червоним, суцільним або напівпрозорим на вибір.'],
      ['dials', 'Або спідометр', 'Вікно залишається поверх навігатора або музики. Вигляд і розмір змінюються в налаштуваннях: маленьке, середнє або велике.'],
      ['wrongway', 'Назустріч односторонньому руху', 'Програма скаже «Не туди!» і покаже, куди йде рух. Якщо ви йдете пішки, натисніть «Я пішохід».'],
      ['marks', 'Свої позначки', 'Скажіть «знак 80» або «камера», не відриваючись від дороги. На стоянці можна й кнопкою.'],
      ['places', 'Куди їдемо?', 'Назвіть магазин, аптеку або заправку. Velimit покаже найближчі та години роботи, а маршрут відкриє у Waze, Google Maps або іншому вашому навігаторі. Поки що для Данії, Німеччини та Польщі, база місць завантажується окремо: 1,7, 33 і 9 МБ.']],
    list: [['Зараз триває тестування', 'Програма безкоштовна, можливі помилки. Вона працює 30 днів після останнього зв’язку із сайтом і продовжується сама, коли телефон в інтернеті. Якщо ми зупинимо тест, програма про це скаже.'],
      ['Де працює', 'Данія, Німеччина, Польща та Україна. Країни обираєте ви й змінюєте будь-коли. У Данії ліміт є не на всіх малих вулицях, у Німеччині та Польщі він є не на всіх дорогах. У Берліні, Гамбурзі, Вупперталі, Карлсруе та Копенгагені прогалини закривають офіційні ліміти міста. В Україні більшість лімітів, а в Німеччині та Польщі частина поки що приблизні, такі позначено знаком «?».'],
      ['Без інтернету', 'Дороги лежать у телефоні: Данія 17 МБ, Німеччина 155 МБ, Польща 66 МБ, уся Україна 41 МБ, Одеська область 2 МБ. Вони оновлюються самі.'],
      ['На карті', 'Світлофори та лежачі поліцейські в Данії, стрілки одностороннього руху й ваші позначки: ремонт, перекриття, звуження, тимчасовий світлофор. Зайве можна вимкнути.'],
      ['Камери', 'Лише стаціонарні та ваші позначки, і лише в країнах, де попереджати про них дозволено. Список неповний.'],
      ['Ваші дані', 'Маршрути й голос не записуються, реклами немає. Позначки залишаються в телефоні. Відповіді про камери в Україні надсилаються, лише якщо ви дозволили.'],
      ['Що потрібно', 'Телефон з Android 8 або новішим, доступ до геопозиції та показ поверх інших програм. Мікрофон потрібен лише для голосових команд.'],
      ['Мови', 'Українська, російська, данська та англійська. Мову голосу й мову команд можна вибрати окремо.']],
    steps: {
      get: 'Натисніть «Завантажити для Android» і дочекайтеся кінця завантаження.',
      open: 'Відкрийте файл Velimit: зі сповіщення або в програмі «Файли» («Мої файли»), папка «Завантаження».',
      allow: 'Якщо телефон напише, що встановлення з цього джерела заборонено, натисніть там же «Налаштування», увімкніть «Дозволити встановлення з цього джерела» й поверніться назад.',
      closed: 'Android 11 після цього може закрити браузер. Так і має бути: відкрийте файл із «Завантажень» ще раз.',
      closedMaybe: 'Якщо браузер після цього закрився, відкрийте файл із «Завантажень» ще раз.',
      protect: 'Play Захист може попередити, що не знає цю програму: Velimit поки немає в магазині. Якщо довіряєте тому, хто дав запрошення, натисніть «Докладніше» і «Усе одно встановити».',
      samsung: 'На Samsung установлення може зупинити «Автоматичне блокування». Воно в «Налаштуваннях», розділ «Безпека та конфіденційність». Вимкніть його на час установлення. Поки воно ввімкнене, не встановляться й оновлення.',
      connect: 'Поверніться сюди й натисніть «Підключити оновлення». У Velimit натисніть «Дозволити», і далі він оновлюється сам.',
    },
    yours: (v) => `У вас Android ${v}, він підходить.`,
    old: (v) => `На цьому телефоні Android ${v}, а Velimit потребує Android 8 або новішого. Установити його тут не вийде.`,
    other: 'Velimit працює на телефонах з Android. Відкрийте це посилання на такому телефоні.',
    trouble: 'Не встановлюється?',
    problems: [['Немає запитання про дозвіл, лише відмова',
        'Відкрийте «Налаштування», знайдіть пошуком «Установлення невідомих додатків», виберіть свій браузер і дозвольте.'],
      ['Налаштування сіре або написано, що заборонено адміністратором',
        'Установлення заборонив той, хто керує телефоном: робота, батьківський контроль або прошивка. Обійти це Velimit не може.'],
      ['«Додаток не встановлено» або файл пошкоджено',
        'Звільніть місце, видаліть завантажений файл і завантажте знову.'],
      ['Усе одно ніяк',
        'Надішліть фото екрана з повідомленням тому, хто дав вам запрошення.']],
  },
  da: {
    tTitle: 'Bliv tester for Velimit',
    tLead: 'Kører du hver dag? Hjælp os med at gøre Velimit mere præcis på dine veje.',
    tGet: 'Det får du',
    tGet1: 'Mere detaljerede kort over fartgrænser, som endnu ikke er åbne for alle.',
    tGet2: 'Nye funktioner før alle andre.',
    tGet3: 'Direkte kontakt med udvikleren: dine kommentarer påvirker appen.',
    tAsk: 'Det beder vi om',
    tAsk1: 'At du kører med Velimit i mindst to uger.',
    tAsk2: 'At du fortæller os, hvor fartgrænsen er forkert, eller hvad der generer.',
    tFree: 'Det er gratis, og der er et begrænset antal pladser. Fortæl, hvor du kører, og hvilken telefon du har, så svarer vi på mail.',
    tApply: 'Send ansøgning',
    tOr: 'Knappen åbner en mail i dit mailprogram. Åbner den ikke, så skriv selv til: ',
    letter: { subject: 'Ansøgning som tester for Velimit', questions: ['Navn eller kaldenavn', 'Din e-mail', 'Telefonmodel og Android-version', 'Hvor du plejer at køre (by eller område)', 'Hvad du gerne vil teste'] },
    nomaps: 'Velimit virker også uden hentede kort: er der internet, hentes hastighedsgrænserne af sig selv. Uden kort og internet viser appen farten og grænserne efter dine egne markeringer. Med hentede kort går det hurtigere og virker uden forbindelse. Nogle kort er foreløbig lukkede og kun for testere.',
    check: 'Kontrol af filen',
    checkText: 'Hent filen, og kontrollér den, før du installerer, hvis du vil: SHA-256-summen skal være den samme som her. Det er ingen garanti for sikkerhed, men viser, at det er den rigtige fil.',
    sha: 'SHA-256 for denne version',
    cert: 'SHA-256 for signeringscertifikatet',
    copy: 'Kopiér',
    copied: 'Kopieret',
    virus: 'Tjek på VirusTotal',
    checked: 'tjekket',
    developer: 'Udvikler: Velimit, Danmark.',
    contact: 'Kontakt: ',
    privacy: 'Privatlivspolitik',
    protectPublic: 'Play Protect kan advare om, at den ikke kender appen, for Velimit er endnu ikke i butikken. Har du hentet filen fra denne side, så tryk på »Flere oplysninger« og »Installer alligevel«.',
    stuckPublic: 'Skriv til os, og send et billede af beskeden.',
    title: 'Din fart og fartgrænsen oven på alle apps',
    lead: 'Velimit viser, hvor hurtigt du kører, og hvor hurtigt du må køre her. Det lille vindue bliver på skærmen, mens du bruger navigation eller musik.',
    closed: 'Velimit deles indtil videre kun med personlige invitationer. Har du en, så åbn dit link.',
    connect: 'Tilslut opdateringer',
    own: 'Dette er dit personlige link. Gem det, så kan du installere appen igen.',
    support: 'Støt Velimit',
    supportText: 'Velimit er gratis. Hvis den hjælper dig, kan du frivilligt støtte udviklingen. Det ændrer ikke, hvad appen kan.',
    donate: 'Støt',
    get: 'Hent til Android', trial: 'Prøveversion til Danmark, Tyskland, Polen og Ukraine. Vejskiltene gælder altid.',
    alt: 'Velimits hovedskærm: fart 47, grænse 50, om 180 meter grænse 40, kort over gader',
    looks: 'Sådan ser den ud', facts: 'Mere om appen', how: 'Sådan installerer du', keep: 'Opdateringer',
    keepManual: 'Indtil videre opdaterer den åbne version ikke sig selv: når der kommer en ny her, så hent den og installér den oven på den gamle. Indstillinger, markeringer og vejdatabasen bevares.',
    keepText: 'Appen ser selv efter en ny version én gang om dagen og installerer den via Wi-Fi, når du ikke kører. Indstillinger, markeringer og vejdatabasen bevares. Du skal ikke bruge adgangskoder.',
    legal: 'Velimit er en uafhængig hjælpeapp og repræsenterer ingen myndighed. Data kan være forsinkede eller mangelfulde. Føreren har ansvaret for kørslen.',
    version: (v, d, s) => `Version ${v} fra ${d}, ${s} MB, Android 8 og nyere`,
    shots: [['over', 'Når du kører for stærkt', 'Tal og ramme bliver røde, og Velimit advarer med stemmen. På kortet ser du det næste skilt og hvor langt der er til det.'],
      ['digits', 'Vælg det udseende, der passer dig bedst', 'Du kan nøjes med store tal: din fart og grænsen. Når du kører for stærkt, bliver hele vinduet rødt, helt dækkende eller halvgennemsigtigt efter dit valg.'],
      ['dials', 'Eller et speedometer', 'Vinduet bliver oven på din navigation eller musik. Du vælger udseende og størrelse i indstillingerne: lille, mellem eller stort.'],
      ['wrongway', 'Mod ensretningen', 'Appen siger »Forkert vej!« og viser, hvilken vej trafikken kører. Er du til fods, så tryk på »Jeg går«.'],
      ['marks', 'Dine egne markeringer', 'Sig »skilt 80« eller »kamera« uden at tage øjnene fra vejen. Når du holder stille, kan du også bruge knapperne.'],
      ['places', 'Hvor skal vi hen?', 'Sig navnet på en butik, et apotek eller en tankstation. Velimit viser de nærmeste med åbningstider og åbner ruten i Waze, Google Maps eller en anden navigation, du har. Indtil videre i Danmark, Tyskland og Polen, og stederne hentes for sig: 1,7, 33 og 9 MB.']],
    list: [['Appen er under test', 'Den er gratis, og der kan være fejl. Den virker i 30 dage efter sidste kontakt med siden og forlænges af sig selv, når telefonen er på nettet. Hvis vi stopper testen, siger appen det.'],
      ['Hvor den virker', 'Danmark, Tyskland, Polen og Ukraine. Du vælger selv landene og kan altid ændre dem. I Danmark mangler grænsen på nogle små veje, i Tyskland og Polen på en del veje. I Berlin, Hamborg, Wuppertal, Karlsruhe og København udfyldes hullerne med byens officielle grænser. I Ukraine er de fleste grænser foreløbig antagelser, i Tyskland og Polen nogle af dem, og de er mærket med »?«.'],
      ['Uden internet', 'Vejene ligger på telefonen: Danmark 17 MB, Tyskland 155 MB, Polen 66 MB, hele Ukraine 41 MB, Odesa-regionen 2 MB. De opdateres af sig selv.'],
      ['På kortet', 'Trafiklys og vejbump i Danmark, pile for ensretning og dine egne markeringer: vejarbejde, spærring, indsnævring, midlertidigt trafiklys. Du kan slå det fra, du ikke vil se.'],
      ['Kameraer', 'Kun faste kameraer og dine egne markeringer, og kun i lande, hvor det er tilladt at advare om dem. Listen er ikke komplet.'],
      ['Dine data', 'Ruter og stemme bliver ikke optaget, og der er ingen reklamer. Markeringer bliver på telefonen. Svar om kameraer i Ukraine sendes kun, hvis du har givet lov.'],
      ['Det skal du bruge', 'En telefon med Android 8 eller nyere, adgang til placering og visning oven på andre apps. Mikrofonen bruges kun til stemmekommandoer.'],
      ['Sprog', 'Dansk, engelsk, ukrainsk og russisk. Du kan vælge sprog for stemme og kommandoer hver for sig.']],
    steps: {
      get: 'Tryk på »Hent til Android«, og vent, til filen er hentet.',
      open: 'Åbn filen Velimit: fra notifikationen eller i appen »Filer« (»Mine filer«), mappen »Downloads«.',
      allow: 'Hvis telefonen skriver, at den ikke må installere fra denne kilde, så tryk på »Indstillinger« samme sted, slå »Tillad fra denne kilde« til, og gå tilbage.',
      closed: 'Android 11 kan lukke browseren bagefter. Det er helt normalt: åbn filen fra »Downloads« igen.',
      closedMaybe: 'Hvis browseren lukker bagefter, så åbn filen fra »Downloads« igen.',
      protect: 'Play Protect kan advare om, at den ikke kender appen, for Velimit er endnu ikke i butikken. Hvis du stoler på den, der inviterede dig, så tryk på »Flere oplysninger« og »Installer alligevel«.',
      samsung: 'På Samsung kan »Automatisk blokering« stoppe installationen. Den findes i »Indstillinger« under »Sikkerhed og privatliv«. Slå den fra, mens du installerer. Så længe den er slået til, kan opdateringer heller ikke installeres.',
      connect: 'Kom tilbage hertil, og tryk på »Tilslut opdateringer«. Tryk på »Giv lov« i Velimit, og derefter opdaterer den sig selv.',
    },
    yours: (v) => `Du har Android ${v}. Det er nyt nok.`,
    old: (v) => `Denne telefon har Android ${v}, men Velimit kræver Android 8 eller nyere. Den kan ikke installeres her.`,
    other: 'Velimit virker på telefoner med Android. Åbn linket på sådan en telefon.',
    trouble: 'Kan den ikke installeres?',
    problems: [['Telefonen spørger ikke, den afviser bare',
        'Åbn »Indstillinger«, søg efter »Installer ukendte apps«, vælg din browser, og giv lov.'],
      ['Indstillingen er grå, eller administratoren har blokeret den',
        'Den, der styrer telefonen, har spærret for det: arbejdet, forældrekontrol eller selve systemet. Det kan Velimit ikke komme uden om.'],
      ['»Appen blev ikke installeret«, eller filen er beskadiget',
        'Frigør plads, slet den hentede fil, og hent den igen.'],
      ['Det virker stadig ikke',
        'Send et billede af beskeden til den, der inviterede dig.']],
  },
  en: {
    tTitle: 'Become a Velimit tester',
    tLead: 'Do you drive every day? Help make Velimit more accurate on your roads.',
    tGet: 'What you get',
    tGet1: 'More detailed speed limit maps that are not open to everyone yet.',
    tGet2: 'New features before everyone else.',
    tGet3: 'A direct line to the developer: your remarks shape the app.',
    tAsk: 'What we ask',
    tAsk1: 'Drive with Velimit for at least two weeks.',
    tAsk2: 'Tell us where a limit is wrong or something gets in the way.',
    tFree: 'It is free and places are limited. Tell us where you drive and which phone you have, and we will answer by email.',
    tApply: 'Apply',
    tOr: 'The button opens a message in your mail app. If nothing opens, write to: ',
    letter: { subject: 'Velimit tester application', questions: ['Name or nickname', 'Your email', 'Phone model and Android version', 'Where you usually drive (town or area)', 'What you are ready to test'] },
    nomaps: 'Velimit works without downloaded maps too: with internet, the limits load by themselves. Without maps and without internet the app shows your speed and the limits from your own marks. With downloaded maps everything is faster and works offline. Some maps are closed for now and only for testers.',
    check: 'Checking the file',
    checkText: 'Download the file and, if you like, check it before installing: its SHA-256 sum must match this one. It is no guarantee of safety, only a way to see that the file is the right one.',
    sha: 'SHA-256 of this version',
    cert: 'SHA-256 of the signing certificate',
    copy: 'Copy',
    copied: 'Copied',
    virus: 'VirusTotal check',
    checked: 'checked',
    developer: 'Developer: Velimit, Denmark.',
    contact: 'Contact: ',
    privacy: 'Privacy policy',
    protectPublic: 'Play Protect may warn that it does not know this app, because Velimit is not in the store yet. If you downloaded the file from this site, tap “More details” and “Install anyway”.',
    stuckPublic: 'Write to us and attach a photo of the message.',
    title: 'Your speed and the limit on top of any app',
    lead: 'Velimit shows how fast you are going and how fast you may go here. The small window stays on screen while you use navigation or music.',
    closed: 'For now Velimit is shared by personal invitation. If you have one, open your link.',
    connect: 'Connect updates',
    own: 'This is your personal link. Keep it: you can use it to install the app again.',
    support: 'Support Velimit',
    supportText: 'Velimit is free. If it helps you, you can choose to support its development. It does not change what the app does.',
    donate: 'Support',
    get: 'Download for Android', trial: 'Trial version for Denmark, Germany, Poland and Ukraine. Road signs always come first.',
    alt: 'Velimit main screen: speed 47, limit 50, limit 40 in 180 metres, street map',
    looks: 'What it looks like', facts: 'More about the app', how: 'How to install', keep: 'Updates',
    keepManual: 'For now the open version does not update itself: when a new one appears here, download it and install it over the old one. Your settings, marks and road data stay.',
    keepText: 'The app checks for a new version once a day and installs it over Wi-Fi while you are not driving. Settings, marks and the road database stay. No passwords needed.',
    legal: 'Velimit is an independent aid and does not represent any authority. Data may be late or incomplete. The driver is responsible for driving.',
    version: (v, d, s) => `Version ${v}, ${d}, ${s} MB, Android 8 and newer`,
    shots: [['over', 'When you go over the limit', 'The numbers and the ring turn red and Velimit warns you by voice. The map shows the next sign and how far away it is.'],
      ['digits', 'Choose the look that suits you', 'You can show just large numbers: your speed and the limit. When you go over the limit, the whole window turns red, solid or see-through as you prefer.'],
      ['dials', 'Or a speedometer', 'The window stays on top of your navigation or music. Choose the look and the size in the settings: small, medium or large.'],
      ['wrongway', 'Against one-way traffic', 'The app says “Wrong way!” and shows which way the traffic goes. If you are walking, tap “I am on foot”.'],
      ['marks', 'Your own marks', 'Say “sign 80” or “camera” without taking your eyes off the road. When parked, you can use the buttons too.'],
      ['places', 'Where to?', 'Name a shop, a pharmacy or a petrol station. Velimit shows the nearest ones with opening hours and opens the route in Waze, Google Maps or another navigator you have. Denmark, Germany and Poland for now, and the places are a separate download: 1.7, 33 and 9 MB.']],
    list: [['The app is being tested', 'It is free, and there may be mistakes. It works for 30 days after its last contact with this site and renews itself whenever the phone is online. If we stop the test, the app will tell you.'],
      ['Where it works', 'Denmark, Germany, Poland and Ukraine. You choose the countries and can change them at any time. In Denmark some small streets have no limit yet, in Germany and Poland a number of roads do not have one either. In Berlin, Hamburg, Wuppertal, Karlsruhe and Copenhagen the gaps are filled with the city’s official limits. In Ukraine most limits are assumed for now, in Germany and Poland some are, and these are marked with “?”.'],
      ['Offline', 'The roads are stored on the phone: Denmark 17 MB, Germany 155 MB, Poland 66 MB, all of Ukraine 41 MB, the Odesa region 2 MB. They update themselves.'],
      ['On the map', 'Traffic lights and speed bumps in Denmark, one-way arrows and your own marks: roadworks, closures, narrowings, temporary traffic lights. You can turn off what you do not need.'],
      ['Cameras', 'Only fixed cameras and your own marks, and only in countries where warning about them is allowed. The list is not complete.'],
      ['Your data', 'Routes and voice are not recorded, and there are no ads. Marks stay on the phone. Answers about cameras in Ukraine are sent only if you allow it.'],
      ['What you need', 'A phone with Android 8 or newer, access to location and permission to show over other apps. The microphone is only for voice commands.'],
      ['Languages', 'English, Danish, Ukrainian and Russian. The language of the voice and of the commands can be chosen separately.']],
    steps: {
      get: 'Tap “Download for Android” and wait for the download to finish.',
      open: 'Open the Velimit file: from the notification, or in “Files” (“My Files”), folder “Downloads”.',
      allow: 'If the phone says it may not install from this source, tap “Settings” right there, turn on “Allow from this source” and go back.',
      closed: 'Android 11 may close the browser after that. This is normal: open the file from “Downloads” again.',
      closedMaybe: 'If the browser closes after that, open the file from “Downloads” again.',
      protect: 'Play Protect may warn that it does not know this app, because Velimit is not in the store yet. If you trust the person who invited you, tap “More details” and “Install anyway”.',
      samsung: 'On Samsung, “Auto Blocker” may stop the installation. It is in “Settings” under “Security and privacy”. Turn it off while you install. As long as it is on, updates cannot be installed either.',
      connect: 'Come back here and tap “Connect updates”. Tap “Allow” in Velimit, and after that it updates itself.',
    },
    yours: (v) => `You have Android ${v}, which is new enough.`,
    old: (v) => `This phone has Android ${v}, but Velimit needs Android 8 or newer. It cannot be installed here.`,
    other: 'Velimit works on Android phones. Open this link on one of them.',
    trouble: 'Will not install?',
    problems: [['The phone does not ask, it just refuses',
        'Open “Settings”, search for “Install unknown apps”, choose your browser and allow it.'],
      ['The setting is grey or blocked by the administrator',
        'Whoever manages the phone has blocked it: work, parental controls or the system itself. Velimit cannot get around that.'],
      ['“App not installed” or the file is damaged',
        'Free up some space, delete the downloaded file and download it again.'],
      ['Still no luck',
        'Send a photo of the message to the person who invited you.']],
  },
};
const LOCALES = { ru: 'ru', uk: 'uk', da: 'da', en: 'en-GB' };
const $ = (id) => document.getElementById(id);
/** Личная страница: /i/<приглашение>/. Папки без действующего приглашения сервер не отдаёт. */
const invite = /^\/i\/([0-9a-f]{32})\/$/.exec(location.pathname)?.[1];
let info = null;
let phone = { android: true, version: null, samsung: false };
let language = 'ru';
/**
 * Открытая раздача. Пока в velimit.json есть поле open, всем без приглашения отдаётся этот файл,
 * а тестировщики по-прежнему получают app. Когда полем app станет адрес без {invite}, open не нужен.
 */
const open = () => !!info && (!!info.open || !info.app.url.includes('{invite}'));
/** Версия, которую показывают этому посетителю. */
const shown = () => (!invite && info.open) || info.app;
/** Отпечаток ключа подписи: один на все версии. */
const CERT = '80:B6:FB:6C:C9:8A:ED:E8:E2:C5:77:C0:1C:B4:CF:9F:B9:B6:5E:C3:FA:84:3C:12:AD:5A:7C:D5:09:70:D2:17';

function el(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

/**
 * Chrome пишет в userAgent «Android 10» на любом телефоне, а настоящую версию говорит отдельно.
 * Если версия неизвестна, version равна null, и подсказки остаются общими.
 */
async function readPhone() {
  const agent = navigator.userAgent;
  const found = { android: /Android/.test(agent), version: null, samsung: /SM-|SamsungBrowser/.test(agent) };
  if (!found.android) return found;
  const written = /Android (\d+)/.exec(agent);
  if (written && !/Android 10; K\)/.test(agent)) found.version = Number(written[1]);
  try {
    const told = await navigator.userAgentData.getHighEntropyValues(['platformVersion', 'model']);
    found.version = parseInt(told.platformVersion, 10) || found.version;
    found.samsung ||= told.model.startsWith('SM-');
  } catch { /* другой браузер: хватит того, что есть */ }
  return found;
}

const tooOld = ({ version }) => version !== null && version < 8;

function steps({ version, samsung }) {
  return ['get', 'open', 'allow',
    ...(version === 11 ? ['closed'] : version === null ? ['closedMaybe'] : []), 'protect',
    // «Автоматическая блокировка» появилась в One UI 6, это Android 14.
    ...(samsung && (version === null || version >= 14) ? ['samsung'] : []), ...(invite ? ['connect'] : [])];
}

function showPhone(t) {
  const blocked = tooOld(phone);
  const may = !!invite || open();
  $('get').hidden = !may || blocked;
  $('install').hidden = !may || blocked;
  const text = blocked ? t.old(phone.version) : !phone.android ? t.other
    : phone.version === null ? '' : t.yours(phone.version);
  $('phone').textContent = text;
  $('phone').hidden = !may || !text;
  $('closed').hidden = may;
  $('connect').hidden = !invite;
  $('own').hidden = !invite;
}

/** Окна одинаковы на всех языках, кроме «м» и «m». Остальные снимки свои у каждого языка. */
const WINDOWS = { digits: { files: ['digits', 'digits-over'], size: [739, 370] }, dials: { files: ['dials'], size: [1400, 403] } };

/** Меняется вместе со снимками, иначе браузер покажет старые. */
const PICTURES = '?1.53';

/** Снимок с подписью; нажатие открывает его целиком. */
function shot(code, name, title, text) {
  const wide = WINDOWS[name];
  const suffix = !wide ? code : code === 'ru' || code === 'uk' ? 'cyr' : 'lat';
  const pictures = document.createElement('div');
  pictures.className = 'pictures';
  for (const file of wide ? wide.files : [name]) {
    const link = document.createElement('a');
    const image = document.createElement('img');
    image.loading = 'lazy';
    [image.width, image.height] = wide ? wide.size : [720, 1480];
    image.alt = title;
    link.href = image.src = `/img/${file}-${suffix}.webp${PICTURES}`;
    link.append(image);
    pictures.append(link);
  }
  const words = document.createElement('div');
  words.append(el('h3', title), el('p', text));
  const card = document.createElement('article');
  card.className = wide ? `wide ${name}` : '';
  card.append(pictures, words);
  return card;
}

function show(code) {
  language = code;
  const t = TEXT[code];
  document.documentElement.lang = code;
  document.querySelectorAll('[data-t]').forEach((n) => { n.textContent = t[n.dataset.t]; });
  document.querySelectorAll('[data-alt]').forEach((n) => { n.alt = t[n.dataset.alt]; });
  $('screen').src = `/img/main-${code}.webp${PICTURES}`;
  $('shots').replaceChildren(...t.shots.map(([name, title, text]) => shot(code, name, title, text)));
  $('facts').replaceChildren(...t.list.map(([title, text]) => {
    const li = document.createElement('li');
    li.append(el('b', title), el('span', text));
    return li;
  }));
  $('how').replaceChildren(...steps(phone).map((name) => el('li',
    name === 'protect' && !invite ? t.protectPublic : t.steps[name])));
  $('problems').replaceChildren(...t.problems.flatMap(([title, text], i) => [el('dt', title),
    el('dd', i === t.problems.length - 1 && !invite ? t.stuckPublic : text)]));
  showPhone(t);
  // По приглашению язык переключается на месте. Открытые страницы ведут на адрес языка.
  $('langs').replaceChildren(...Object.keys(TEXT).map((c) => {
    const b = el(invite ? 'button' : 'a', c.toUpperCase());
    if (invite) b.setAttribute('aria-pressed', c === code);
    else {
      b.href = `/${c}/`;
      b.hreflang = c;
      if (c === code) b.setAttribute('aria-current', 'page');
    }
    b.onclick = () => { localStorage.setItem('language', c); if (invite) show(c); };
    return b;
  }));
  document.querySelectorAll('#pages span').forEach((n) => { n.hidden = n.lang !== code; });
  if (!info) return;
  $('support').hidden = !info.donate?.startsWith('https://');
  if (info.donate) $('donate').href = info.donate;
  const app = shown();
  $('get').href = info.store || app.url.replace('{invite}', invite);
  // Без приглашения программа пока не обновляется сама: пишем, как обновить.
  if (!invite && info.open) document.querySelector('[data-t="keepText"]').textContent = t.keepManual;
  showOpen(t);
  showTester(t);
  $('version').textContent = t.version(app.name,
    new Date(app.date).toLocaleDateString(LOCALES[code], { day: 'numeric', month: 'long', year: 'numeric' }),
    (app.size / 1e6).toLocaleString(LOCALES[code], { maximumFractionDigits: 1 }));
}

/** Заявка в тестировщики: письмо с готовыми вопросами, сервер для этого не нужен. */
function showTester(t) {
  // Тем, у кого уже есть приглашение, заявка не нужна.
  $('tester').hidden = !!invite || !open() || !info.contact;
  if ($('tester').hidden) return;
  const questions = t.letter.questions.map((q, i) =>
    `${q}: ${i === 2 && phone.version ? `Android ${phone.version}, ` : ''}`).join('\r\n\r\n');
  $('apply').href = `mailto:${info.contact}?subject=${encodeURIComponent(t.letter.subject)}&body=${encodeURIComponent(questions)}`;
  $('testerMail').textContent = info.contact;
  $('testerMail').href = `mailto:${info.contact}`;
}

/** Всё, что видно только при открытой раздаче. */
function showOpen(t) {
  $('check').hidden = $('about').hidden = !open();
  if (!open()) return;
  const app = shown();
  $('sha').textContent = app.sha256;
  $('cert').textContent = CERT;
  document.querySelectorAll('[data-copy]').forEach((b) => {
    b.textContent = t.copy;
    b.onclick = () => navigator.clipboard.writeText($(b.dataset.copy).textContent)
      .then(() => { b.textContent = t.copied; });
  });
  // Ссылку даём, только если эту самую версию действительно проверяли.
  const virus = app.virustotal;
  $('virus').hidden = !virus?.startsWith('https://');
  if (virus) {
    $('virusLink').href = virus;
    $('virusDate').textContent = virus && app.checked ? `, ${t.checked} ${app.checked}` : '';
  }
  $('contact').hidden = !info.contact;
  if (info.contact) {
    $('mail').textContent = info.contact;
    $('mail').href = `mailto:${info.contact}`;
  }
  $('privacy').hidden = !info.privacy?.startsWith('https://');
  if (info.privacy) $('privacy').href = info.privacy;
}

const wanted = [localStorage.getItem('language'), ...navigator.languages.map((l) => l.slice(0, 2)), 'en'];
/** На /da/, /en/ и т. д. язык задан адресом. */
const fixed = document.documentElement.dataset.lang;
show(fixed || wanted.find((c) => c in TEXT));
if (invite) {
  // Личную страницу не индексировать, даже если заголовок сервера когда-нибудь пропадёт.
  document.head.append(Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex,nofollow' }));
} else if (!fixed) {
  document.head.append(Object.assign(document.createElement('link'), { rel: 'canonical', href: 'https://velimit.zgodia.dk/' }));
}
readPhone().then((found) => { phone = found; show(language); });
$('closed').hidden = !!invite;
$('own').hidden = !invite;
if (invite) $('connect').href = `velimit://invite/${invite}`;
fetch('/velimit.json', { cache: 'no-cache' }).then((r) => r.json()).then((j) => {
  info = j;
  show(language);
  // Программа открывает /#support, а раздел до этой минуты был скрыт.
  if (location.hash === '#support') $('support').scrollIntoView();
});
