// ===== საერთო: მოძრაობის პარამეტრი და დამხმარე ფუნქციები =====
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// ===== თარგმანები: ყველა ტექსტი სამ ენაზე =====
const translations = {
  GE: {
    nav_services: 'სერვისები', nav_booking: 'დაჯავშნა', nav_cta: 'დაჯავშნა',
    hero_title: 'შევქმნათ თქვენი კომპანიისთვის მორგებული ვებსაიტი',
    hero_desc: 'თანამედროვე დიზაინი, სწრაფი მუშაობა და სრული მხარდაჭერა.',
    hero_btn: 'დაჯავშნეთ ახლავე', hero_btn2: 'სერვისების ნახვა',
    step_1: 'ბრიფი', step_2: 'დიზაინი', step_3: 'აწყობა', step_4: 'გაშვება',
    manifesto: 'კარგი საიტი მხოლოდ ლამაზი გვერდი არ არის. ის თქვენი საუკეთესო გამყიდველია, რომელიც დღე-ღამის ნებისმიერ დროს მუშაობს.',
    services_title: 'რას გთავაზობთ',
    service_1_title: 'საინფორმაციო საიტები',
    service_1_desc: 'თქვენი ბიზნესის სრული წარდგენა ინტერნეტში თანამედროვე დიზაინით.',
    service_2_title: 'ციფრული მენიუები',
    service_2_desc: 'QR მენიუები კაფეებისა და რესტორნებისთვის მოსახერხებელი ინტერფეისით.',
    service_3_title: 'მორგებული პროექტები',
    service_3_desc: 'ნებისმიერი სირთულის ვებ-აპლიკაცია და ინდივიდუალური გადაწყვეტილებები.',
    booking_title: 'დაგვიკავშირდით და დაჯავშნეთ',
    form_name: 'სახელი', form_email: 'ელ. ფოსტა', form_service: 'სერვისი',
    form_name_ph: 'თქვენი სახელი', form_email_ph: 'ელ. ფოსტა',
    form_select_default: 'აირჩიეთ სერვისი...',
    form_opt_1: 'საინფორმაციო საიტი', form_opt_2: 'ციფრული მენიუ', form_opt_4: 'მორგებული პროექტი', form_opt_3: 'სხვა',
    form_submit: 'გაგზავნა', form_sending: 'იგზავნება...',
    form_success: 'მოთხოვნა გაიგზავნა. მალე დაგიკავშირდებით!',
    form_error: 'გაგზავნა ვერ მოხერხდა. სცადეთ თავიდან ან დაგვირეკეთ.',
    form_invalid: 'შეავსეთ ყველა ველი სწორად.',
    contact_title: 'საკონტაქტო ინფორმაცია', footer_city: 'საქართველო',
    chips: [
      ['ახალი მოთხოვნა', 'კაფე: QR მენიუ სამ ენაზე', 'ახალი'],
      ['დიზაინი დამტკიცდა', 'კლიენტმა ორი ვარიანტიდან აირჩია', 'მზადაა'],
      ['საიტი აწყობილია', 'შემოწმდა მობილურზე და კომპიუტერზე', 'ტესტი'],
      ['საიტი გაშვებულია', 'QR კოდები მაგიდებზეა', 'Live'],
    ],
  },
  EN: {
    nav_services: 'Services', nav_booking: 'Booking', nav_cta: 'Book now',
    hero_title: "Let's create a custom website for your company",
    hero_desc: 'Modern design, fast performance and full support.',
    hero_btn: 'Book now', hero_btn2: 'See services',
    step_1: 'Brief', step_2: 'Design', step_3: 'Build', step_4: 'Launch',
    manifesto: "A good website isn't just a pretty page. It's your best salesperson, working every hour of the day.",
    services_title: 'What we offer',
    service_1_title: 'Business websites',
    service_1_desc: 'A complete online presence for your business with modern design.',
    service_2_title: 'Digital menus',
    service_2_desc: 'QR menus for cafes and restaurants with an easy-to-use interface.',
    service_3_title: 'Custom projects',
    service_3_desc: 'Web applications of any complexity and tailored solutions.',
    booking_title: 'Contact us and book',
    form_name: 'Name', form_email: 'Email', form_service: 'Service',
    form_name_ph: 'Your name', form_email_ph: 'Email',
    form_select_default: 'Choose a service...',
    form_opt_1: 'Business website', form_opt_2: 'Digital menu', form_opt_4: 'Custom project', form_opt_3: 'Other',
    form_submit: 'Send', form_sending: 'Sending...',
    form_success: "Request sent. We'll get back to you soon!",
    form_error: "Couldn't send. Please try again or call us.",
    form_invalid: 'Please fill in all fields correctly.',
    contact_title: 'Contact information', footer_city: 'Georgia',
    chips: [
      ['New request', 'Cafe: QR menu in three languages', 'New'],
      ['Design approved', 'Client picked one of two options', 'Done'],
      ['Site built', 'Checked on mobile and desktop', 'Testing'],
      ['Site launched', 'QR codes are on the tables', 'Live'],
    ],
  },
  RU: {
    nav_services: 'Услуги', nav_booking: 'Бронирование', nav_cta: 'Записаться',
    hero_title: 'Создадим индивидуальный сайт для вашей компании',
    hero_desc: 'Современный дизайн, быстрая работа и полная поддержка.',
    hero_btn: 'Записаться сейчас', hero_btn2: 'Посмотреть услуги',
    step_1: 'Бриф', step_2: 'Дизайн', step_3: 'Сборка', step_4: 'Запуск',
    manifesto: 'Хороший сайт — это не просто красивая страница. Это ваш лучший продавец, который работает круглосуточно.',
    services_title: 'Что мы предлагаем',
    service_1_title: 'Информационные сайты',
    service_1_desc: 'Полное представление вашего бизнеса в интернете с современным дизайном.',
    service_2_title: 'Цифровые меню',
    service_2_desc: 'QR-меню для кафе и ресторанов с удобным интерфейсом.',
    service_3_title: 'Индивидуальные проекты',
    service_3_desc: 'Веб-приложения любой сложности и индивидуальные решения.',
    booking_title: 'Свяжитесь с нами и запишитесь',
    form_name: 'Имя', form_email: 'Эл. почта', form_service: 'Услуга',
    form_name_ph: 'Ваше имя', form_email_ph: 'Эл. почта',
    form_select_default: 'Выберите услугу...',
    form_opt_1: 'Информационный сайт', form_opt_2: 'Цифровое меню', form_opt_4: 'Индивидуальный проект', form_opt_3: 'Другое',
    form_submit: 'Отправить', form_sending: 'Отправка...',
    form_success: 'Запрос отправлен. Скоро свяжемся с вами!',
    form_error: 'Не удалось отправить. Попробуйте ещё раз или позвоните нам.',
    form_invalid: 'Пожалуйста, заполните все поля правильно.',
    contact_title: 'Контактная информация', footer_city: 'Грузия',
    chips: [
      ['Новый запрос', 'Кафе: QR-меню на трёх языках', 'Новый'],
      ['Дизайн утверждён', 'Клиент выбрал из двух вариантов', 'Готово'],
      ['Сайт собран', 'Проверен на телефоне и компьютере', 'Тест'],
      ['Сайт запущен', 'QR-коды уже на столах', 'Live'],
    ],
  },
};
const htmlLang = { GE: 'ka', EN: 'en', RU: 'ru' };
let lang = 'GE';
const t = key => translations[lang][key];

// ===== ენის შენახვა ბრაუზერში: გვერდის განახლების შემდეგაც იგივე ენა დარჩეს =====
function saveLang(l) { try { localStorage.setItem('gws-lang', l); } catch (e) { /* შენახვა მიუწვდომელია */ } }
function loadLang() { try { return localStorage.getItem('gws-lang'); } catch (e) { return null; } }

// ===== მანიფესტი: ტექსტის სიტყვებად დაყოფა (ბოლო 6 სიტყვა ცისფრად ნათდება) =====
const manifesto = document.getElementById('manifesto');
let wordSpans = [];
function splitManifesto() {
  const words = manifesto.textContent.trim().split(/\s+/);
  const accentFrom = words.length - 6;
  manifesto.innerHTML = words.map((w, i) => `<span class="w${i >= accentFrom ? ' accent' : ''}">${w}</span>`).join(' ');
  wordSpans = manifesto.querySelectorAll('.w');
  update();
}

// ===== ენის შეცვლა: ყველა მონიშნული ტექსტი, placeholder და მანიფესტი =====
function changeLanguage(l) {
  if (!translations[l]) return;
  lang = l;
  document.documentElement.lang = htmlLang[l];
  document.getElementById('currentLang').textContent = l;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = t(el.dataset.i18n);
    if (val) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('#langMenu [data-lang]').forEach(b => b.setAttribute('aria-current', b.dataset.lang === l));
  splitManifesto();
  renderChip(chipIndex, true);
  // ფორმის შეტყობინება ძველ ენაზე რომ არ დარჩეს
  formMsg.textContent = ''; formMsg.className = 'form-msg';
  saveLang(l);
}

// ===== ენის მენიუ: გახსნა, დახურვა, Escape და გარეთ დაწკაპუნება =====
const langBtn = document.getElementById('langBtn');
const langMenu = document.getElementById('langMenu');
function setMenu(open) {
  langMenu.hidden = !open;
  langBtn.setAttribute('aria-expanded', open);
  if (open) langMenu.querySelector('button').focus();
}
langBtn.addEventListener('click', () => setMenu(langMenu.hidden));
langMenu.addEventListener('click', e => {
  const b = e.target.closest('[data-lang]');
  if (!b) return;
  changeLanguage(b.dataset.lang);
  setMenu(false);
  langBtn.focus();
});
document.addEventListener('click', e => { if (!e.target.closest('.lang')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !langMenu.hidden) { setMenu(false); langBtn.focus(); } });

// ===== სქროლის ციკლი: ჰედერის ფონი და მანიფესტის სიტყვების განათება =====
const nav = document.getElementById('nav');
function update() {
  nav.classList.toggle('scrolled', scrollY > 20);
  if (!wordSpans.length) return;
  const r = manifesto.getBoundingClientRect();
  const p = reduceMotion ? 1 : clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35));
  const lit = Math.floor(p * wordSpans.length * 1.05);
  wordSpans.forEach((s, i) => s.classList.toggle('on', i < lit));
}
let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { update(); ticking = false; });
}, { passive: true });

// ===== პროექტის კადრი: შეტყობინებები, ეტაპები და საიტის მაკეტი ერთად იცვლება =====
const stack = document.getElementById('stack');
const steps = document.querySelectorAll('#steps li');
const preview = document.getElementById('preview');
const liveBadge = document.getElementById('liveBadge');
let chipIndex = 0;

function renderChip(i, replace = false) {
  const [title, sub, tag] = t('chips')[i];
  // ენის შეცვლისას ძველ შეტყობინებებს ვშლით, რომ ენები არ აირიოს
  if (replace) stack.innerHTML = '';
  const chip = document.createElement('div');
  chip.className = 'chip';
  chip.innerHTML = `<div><strong>${title}</strong><small>${sub}</small></div><span class="chip-tag">${tag}</span>`;
  if (!replace && !reduceMotion) { chip.style.transform = 'translateY(-30px)'; chip.style.opacity = 0; }
  stack.prepend(chip);

  // დასტის განლაგება: წინა სრული, უკანები პატარა და ჩამქრალი
  requestAnimationFrame(() => {
    [...stack.children].forEach((c, k) => {
      c.style.transform = `translateY(${k * 12}px) scale(${1 - k * .05})`;
      c.style.opacity = k > 2 ? 0 : 1 - k * .35;
      c.style.zIndex = 10 - k;
    });
  });
  if (stack.children.length > 4) stack.lastElementChild.remove();

  steps.forEach((s, k) => s.classList.toggle('on', k <= i));
  preview.dataset.stage = i;
  liveBadge.classList.toggle('on', i === 3);
}

// ===== ფორმა: შემოწმება, გაგზავნა Formspree-ზე და შედეგის ჩვენება =====
const form = document.getElementById('bookingForm');
const submitBtn = document.getElementById('submitBtn');
const formMsg = document.getElementById('formMsg');

function showMsg(text, type) { formMsg.textContent = text; formMsg.className = 'form-msg ' + type; }

form.addEventListener('submit', async e => {
  e.preventDefault();

  // ველების შემოწმება: ცარიელი ან არასწორი ველები წითლად მოინიშნება
  let valid = true;
  form.querySelectorAll('[required]').forEach(f => {
    const ok = f.checkValidity();
    f.classList.toggle('invalid', !ok);
    f.setAttribute('aria-invalid', !ok);
    if (!ok) valid = false;
  });
  if (!valid) { showMsg(t('form_invalid'), 'err'); return; }

  // ორმაგი გაგზავნის თავიდან აცილება
  submitBtn.disabled = true;
  submitBtn.textContent = t('form_sending');
  formMsg.textContent = '';

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    showMsg(t('form_success'), 'ok');
  } catch (err) {
    showMsg(t('form_error'), 'err');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = t('form_submit');
  }
});
// ველის შესწორებისას წითელი მონიშვნა ქრება
form.addEventListener('input', e => {
  if (e.target.classList.contains('invalid') && e.target.checkValidity()) {
    e.target.classList.remove('invalid');
    e.target.setAttribute('aria-invalid', false);
  }
});

// ===== გაშვება: შენახული ენა, პირველი შეტყობინება და ციკლი =====
changeLanguage(translations[loadLang()] ? loadLang() : 'GE');
if (!reduceMotion) {
  setInterval(() => { chipIndex = (chipIndex + 1) % 4; renderChip(chipIndex); }, 2800);
} else {
  chipIndex = 3; renderChip(3, true);
}