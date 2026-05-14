'use strict';

const WA_NUMBER = '+77052242422';
let currentLang = localStorage.getItem('lang') || 'ru';

const LANG = {
  ru: {
    nav_logo:      'Модульные кухни',
    nav_order:     'Заказать',
    hero_title:    'Модульные кухни\nпрямо с мастерской',
    hero_sub:      'Готовые модули для самостоятельной сборки — выбирайте нужное',
    hero_cta:      'Рассчитать стоимость',
    hero_cta2:     'Смотреть каталог',
    adv_title:     'Почему выбирают нас',
    adv1_t:        'Прямо с мастерской',
    adv1_d:        'Без посредников — заказ идёт напрямую от нас',
    adv2_t:        'Готовые модули',
    adv2_d:        'Не нужно ждать индивидуального изготовления',
    adv3_t:        'На ваш выбор',
    adv3_d:        'Собираете именно ту комплектацию, которая нужна',
    adv4_t:        'Быстро и надёжно',
    adv4_d:        'Уточните сроки у менеджера — ответим в течение часа',
    cat_title:     'Каталог',
    cat_download:  'Скачать каталог (PDF)',
    cat_from:      'от',
    cat_currency:  '₸',
    calc_title:    'Калькулятор стоимости',
    calc_tab_sqm:  'По площади (м²)',
    calc_tab_mod:  'По модулям',
    calc_w:        'Ширина кухни (м)',
    calc_d:        'Глубина (м)',
    calc_sqm_res:  'Площадь',
    calc_total:    'Итого: от',
    calc_cta:      'Узнать точную цену в WhatsApp',
    calc_msg:      'Здравствуйте! Хочу узнать стоимость кухни',
    book_title:    'Записаться',
    book_cons:     'Консультация',
    book_install:  'Монтаж',
    book_name:     'Ваше имя',
    book_phone:    'Номер телефона',
    book_submit:   'Отправить в WhatsApp',
    book_msg_cons: 'Хочу записаться на консультацию',
    book_msg_inst: 'Хочу записаться на монтаж',
    contact_title: 'Связаться с нами',
    contact_sub:   'Ответим в течение часа',
    contact_wa:    'Написать в WhatsApp',
    contact_ig:    'Instagram',
    footer_copy:   '© 2026 Модульные кухни. Все права защищены.',
    months: ['Январь','Февраль','Март','Апрель','Май','Июнь',
             'Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'],
    days_short: ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],
  },
  kz: {
    nav_logo:      'Модульді асүйлер',
    nav_order:     'Тапсырыс беру',
    hero_title:    'Модульді асүйлер\nшеберханадан тікелей',
    hero_sub:      'Өзіңіз жинауға арналған дайын модульдер — қажеттісін таңдаңыз',
    hero_cta:      'Құнын есептеу',
    hero_cta2:     'Каталогты қарау',
    adv_title:     'Неліктен бізді таңдайды',
    adv1_t:        'Шеберханадан тікелей',
    adv1_d:        'Делдалсыз — тапсырыс тікелей бізден',
    adv2_t:        'Дайын модульдер',
    adv2_d:        'Жеке дайындауды күтудің қажеті жоқ',
    adv3_t:        'Өзіңіз таңдайсыз',
    adv3_d:        'Дәл қажет жиынтықты өзіңіз құрастырасыз',
    adv4_t:        'Жылдам және сенімді',
    adv4_d:        'Мерзімді менеджерден сұраңыз — бір сағатта жауап береміз',
    cat_title:     'Каталог',
    cat_download:  'Каталогты жүктеу (PDF)',
    cat_from:      'бастап',
    cat_currency:  '₸',
    calc_title:    'Құн калькуляторы',
    calc_tab_sqm:  'Ауданы бойынша (м²)',
    calc_tab_mod:  'Модульдер бойынша',
    calc_w:        'Асүй ені (м)',
    calc_d:        'Тереңдігі (м)',
    calc_sqm_res:  'Аудан',
    calc_total:    'Барлығы: бастап',
    calc_cta:      'WhatsApp арқылы нақты бағасын білу',
    calc_msg:      'Сәлеметсіз! Асүйдің құнын білгім келеді',
    book_title:    'Жазылу',
    book_cons:     'Консультация',
    book_install:  'Монтаж',
    book_name:     'Есіміңіз',
    book_phone:    'Телефон нөмірі',
    book_submit:   'WhatsApp-қа жіберу',
    book_msg_cons: 'Консультацияға жазылғым келеді',
    book_msg_inst: 'Монтажға жазылғым келеді',
    contact_title: 'Бізбен байланыс',
    contact_sub:   'Бір сағатта жауап береміз',
    contact_wa:    'WhatsApp-қа жазу',
    contact_ig:    'Instagram',
    footer_copy:   '© 2026 Модульді асүйлер. Барлық құқықтар қорғалған.',
    months: ['Қаңтар','Ақпан','Наурыз','Сәуір','Мамыр','Маусым',
             'Шілде','Тамыз','Қыркүйек','Қазан','Қараша','Желтоқсан'],
    days_short: ['Дс','Сс','Ср','Бс','Жм','Сб','Жк'],
  }
};

// Add module name keys to both languages
LANG.ru.mod_base_60 = 'Нижний модуль 60 см';
LANG.ru.mod_base_80 = 'Нижний модуль 80 см';
LANG.ru.mod_wall_60 = 'Верхний модуль 60 см';
LANG.ru.mod_corner  = 'Угловой модуль';
LANG.ru.mod_drawer  = 'Модуль с ящиками';
LANG.kz.mod_base_60 = 'Төменгі модуль 60 см';
LANG.kz.mod_base_80 = 'Төменгі модуль 80 см';
LANG.kz.mod_wall_60 = 'Жоғарғы модуль 60 см';
LANG.kz.mod_corner  = 'Бұрыштық модуль';
LANG.kz.mod_drawer  = 'Жәшікті модуль';

const CATALOG_DATA = {
  pricePerSqm: { min: 85000, max: 150000 },
  modules: [
    { id: 'base_60', icon: '▭', nameKey: 'mod_base_60', price: 45000 },
    { id: 'base_80', icon: '▭', nameKey: 'mod_base_80', price: 55000 },
    { id: 'wall_60', icon: '▯', nameKey: 'mod_wall_60', price: 32000 },
    { id: 'corner',  icon: '◱', nameKey: 'mod_corner',  price: 75000 },
    { id: 'drawer',  icon: '▤', nameKey: 'mod_drawer',  price: 38000 },
  ],
  catalogPdf: 'catalog.pdf',
  phone:      WA_NUMBER.replace(/(\+7)(\d{3})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5'),
  instagram:  'https://instagram.com/',
};

function t(key) {
  return LANG[currentLang][key] ?? key;
}

function switchLang(lang) {
  if (!LANG[lang]) return;
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  renderAll();
}

document.addEventListener('DOMContentLoaded', () => {
  renderAll();
});

function renderAll() {
  document.documentElement.lang = currentLang;
  renderNavbar();
  renderHero();
  renderAdvantages();
  renderCatalog();
  renderCalculator();
  renderBooking();
  renderContact();
  renderFooter();
}

function renderNavbar() {
  document.getElementById('navbar').innerHTML = `
    <div class="container nav-inner">
      <a class="nav-logo" href="#">${t('nav_logo')}</a>
      <div class="nav-right">
        <div class="lang-switch">
          <button class="lang-btn${currentLang==='ru'?' active':''}" data-lang="ru" onclick="switchLang('ru')">RU</button>
          <span class="lang-sep">|</span>
          <button class="lang-btn${currentLang==='kz'?' active':''}" data-lang="kz" onclick="switchLang('kz')">KZ</button>
        </div>
        <a class="btn btn-gold" href="#booking">${t('nav_order')}</a>
      </div>
    </div>
  `;
}
function renderHero() {
  document.getElementById('hero').innerHTML = `
    <div class="hero-inner">
      <div class="hero-content">
        <h1 class="hero-title">${t('hero_title').replace(/\n/g,'<br>')}</h1>
        <p class="hero-sub">${t('hero_sub')}</p>
        <div class="hero-actions">
          <a class="btn btn-gold" href="#calculator">${t('hero_cta')}</a>
          <a class="btn btn-outline" href="#catalog">${t('hero_cta2')}</a>
        </div>
      </div>
    </div>
  `;
}
function renderAdvantages() {
  const icons = ['🏭', '📦', '✅', '⚡'];
  const cards = [
    [t('adv1_t'), t('adv1_d')],
    [t('adv2_t'), t('adv2_d')],
    [t('adv3_t'), t('adv3_d')],
    [t('adv4_t'), t('adv4_d')],
  ];
  document.getElementById('advantages').innerHTML = `
    <div class="container">
      <h2 class="section-title">${t('adv_title')}</h2>
      <div class="adv-grid">
        ${cards.map((c, i) => `
          <div class="adv-card">
            <div class="adv-icon">${icons[i]}</div>
            <h3 class="adv-card-title">${c[0]}</h3>
            <p class="adv-card-desc">${c[1]}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
function renderCatalog() {
  const modules = CATALOG_DATA.modules;
  document.getElementById('catalog').innerHTML = `
    <div class="container">
      <h2 class="section-title">${t('cat_title')}</h2>
      <div class="cat-grid">
        ${modules.map(m => `
          <div class="cat-card">
            <div class="cat-icon">${m.icon}</div>
            <div class="cat-info">
              <h3 class="cat-name">${t(m.nameKey)}</h3>
              <p class="cat-price">${t('cat_from')} ${m.price.toLocaleString()} ${t('cat_currency')}</p>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="cat-download">
        <a class="btn btn-outline" href="${CATALOG_DATA.catalogPdf}" target="_blank" download>
          📄 ${t('cat_download')}
        </a>
      </div>
    </div>
  `;
}
function renderCalculator() {}
function renderBooking() {}
function renderContact() {}
function renderFooter() {}
