import '@fontsource-variable/manrope/wght.css';
import './styles.css';
import { site, services, categories, works, type CategoryId } from './config/site.ts';
import { isDesktop, normalizePhone, viberHref } from './lib/phone.ts';
import { submitInquiry, notifyCall } from './lib/submit.ts';

const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel);

// GA4 налаштовується цілком через GTM (контейнер з site.gtmId, вантажиться статично в
// <head>, див. render.ts headExtra/gtmNoscript). Сайт лише штовхає іменовані події в
// dataLayer; що з ними робити (GA4, Google Ads conversions) — налаштовується в GTM, без змін коду.
const pushEvent = (event: string, params: Record<string, unknown> = {}) => {
  const w = window as Window & { dataLayer?: unknown[] };
  w.dataLayer ??= [];
  w.dataLayer.push({ event, ...params });
};

// Google Ads conversions шлються напряму (не через GTM, див. коментар біля site.googleAdsId).
const reportAdsConversion = (label: string) => {
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  if (!site.googleAdsId || !label || typeof w.gtag !== 'function') return;
  w.gtag('event', 'conversion', { send_to: `${site.googleAdsId}/${label}` });
};

// --- мобільне меню ---
const header = $('.site-header');
const menuBtn = $<HTMLButtonElement>('.menu-btn');
const nav = $('#nav');

function setMenu(open: boolean) {
  header?.classList.toggle('nav-open', open);
  menuBtn?.setAttribute('aria-expanded', String(open));
  menuBtn?.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
}
menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
nav?.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuBtn?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuBtn.focus();
  }
});

// --- FAQ: кнопки + aria-expanded, стрілки/Home/End переміщують фокус ---
const faqButtons = [...document.querySelectorAll<HTMLButtonElement>('.faq-q')];
faqButtons.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    document.getElementById(btn.getAttribute('aria-controls') ?? '')?.toggleAttribute('hidden', open);
  });
  btn.addEventListener('keydown', (e) => {
    const last = faqButtons.length - 1;
    const target = { ArrowDown: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    faqButtons[target].focus();
  });
});

// --- форма ---
const form = $<HTMLFormElement>('#inquiry');
const phoneInput = $<HTMLInputElement>('#f-phone');
const phoneErr = $('#f-phone-err');
const catSel = $<HTMLSelectElement>('#f-category');
const svcSel = $<HTMLSelectElement>('#f-service');
const result = $('#form-result');

function fillServices(cat: string) {
  if (!svcSel) return;
  const solarHidden = cat === 'solar' && !site.flags.solarConfirmed;
  const hasServices = ['plumbing', 'electrical', 'tiling', 'drywall', 'plastering'].includes(cat)
    || (cat === 'solar' && !solarHidden);
  const list = hasServices ? services.filter((s) => s.category === cat) : [];
  const hint = !cat ? 'Спочатку оберіть напрямок' : cat === 'other' ? 'Опишіть завдання нижче' : 'Обговоримо по телефону';
  svcSel.replaceChildren(new Option(list.length ? 'Оберіть послугу' : hint, ''));
  list.forEach((s) => svcSel.add(new Option(s.title, s.id)));
  svcSel.disabled = list.length === 0;
}

catSel?.addEventListener('change', () => fillServices(catSel.value));

// "Дізнатися ціну" на картці передзаповнює напрямок і послугу.
document.querySelectorAll<HTMLAnchorElement>('[data-category]').forEach((a) =>
  a.addEventListener('click', () => {
    if (!catSel || !svcSel) return;
    catSel.value = a.dataset.category ?? '';
    fillServices(catSel.value);
    svcSel.value = a.dataset.service ?? '';
  }),
);

function showResult(html: string) {
  if (!result) return;
  result.innerHTML = html;
  result.hidden = false;
  result.focus();
}

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!phoneInput || !phoneErr || !catSel || !svcSel || !result) return;
  const phone = normalizePhone(phoneInput.value);
  if (!phone) {
    phoneErr.textContent = phoneInput.value.trim()
      ? 'Номер не схожий на український. Приклад: 098 936 61 51.'
      : 'Вкажіть номер телефону.';
    phoneInput.setAttribute('aria-invalid', 'true');
    result.hidden = true;
    phoneInput.focus();
    return;
  }
  phoneErr.textContent = '';
  phoneInput.removeAttribute('aria-invalid');

  const cat = catSel.value;
  const label = cat === 'other' ? 'Інше' : cat ? categories[cat as CategoryId].title : '';
  const service = services.find((s) => s.id === svcSel.value)?.title ?? '';
  pushEvent('generate_lead', { category: label, service });
  reportAdsConversion(site.googleAdsLabels.lead);
  const data = new FormData(form);
  try {
    const r = await submitInquiry({
      name: String(data.get('name') ?? '').trim(),
      phone,
      category: label,
      service,
      description: String(data.get('description') ?? '').trim(),
    });
    if (r.kind === 'sent') {
      showResult('<h3>Звернення надіслано</h3><p>Ми зв’яжемося з вами за вказаним номером.</p>');
      return;
    }
    showResult(
      `<h3>Звернення підготовлено, але ще не надіслано</h3>
       <p>Ця форма не передає дані нікуди. Щоб ми отримали ваше завдання, зателефонуйте або напишіть диспетчеру в Telegram чи Viber.</p>
       <div class="cta-row">
         <a class="btn btn-yellow" href="${r.callHref}">Зателефонувати</a>
         <a class="btn btn-navy" href="${r.viberHref}" id="viber-btn">Написати у Viber</a>
         <a class="btn btn-navy" href="${r.telegramHref}" target="_blank" rel="noopener noreferrer">Написати диспетчеру в Telegram: ${r.telegramDisplay}</a>
       </div>
       <p class="muted">Текст звернення (копіюється при натисканні на Viber, вставте його в чат):</p><p class="sms-preview"></p>`,
    );
    const preview = result.querySelector('.sms-preview');
    if (preview) preview.textContent = r.message;
    result.querySelector('#viber-btn')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(r.message).catch(() => {});
    });
  } catch {
    showResult('<h3>Не вдалося надіслати</h3><p>Зателефонуйте нам: звернення не збережено.</p>');
  }
});

// --- галерея робіт: фільтр і inline-відео ---
const filterBtns = document.querySelectorAll<HTMLButtonElement>('.chip[data-filter]');
const workItems = document.querySelectorAll<HTMLLIElement>('.gallery .work-item');
filterBtns.forEach((b) =>
  b.addEventListener('click', () => {
    filterBtns.forEach((x) => {
      x.classList.toggle('is-active', x === b);
      x.setAttribute('aria-pressed', String(x === b));
    });
    workItems.forEach((li) => (li.hidden = b.dataset.filter !== 'all' && li.dataset.stage !== b.dataset.filter));
  }),
);

// Inline відео: клік по постеру — показуємо відео всередині картки
document.querySelectorAll<HTMLElement>('.work-thumb').forEach((thumb) => {
  const card = thumb.closest<HTMLElement>('.work-card');
  if (!card) return;
  const videoWrap = card.querySelector<HTMLElement>('.work-video');
  const video = videoWrap?.querySelector('video');
  const closeBtn = videoWrap?.querySelector<HTMLButtonElement>('.work-close-video');

  const openVideo = () => {
    if (!videoWrap || !video) return;
    thumb.style.display = 'none';
    videoWrap.hidden = false;
    video.play().catch(() => {});
  };

  const closeVideo = () => {
    if (!videoWrap || !video) return;
    video.pause();
    video.currentTime = 0;
    videoWrap.hidden = true;
    thumb.style.display = '';
  };

  thumb.addEventListener('click', openVideo);
  thumb.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openVideo(); } });
  closeBtn?.addEventListener('click', closeVideo);
});

// Карусель: стрілки, автопрокрутка кожні 6 с (пауза при наведенні, фокусі, дотику та відкритому лайтбоксі)
const track_ = document.querySelector<HTMLUListElement>('.gallery');
if (track_) {
  let itemStep = 294;
  let maxScroll = 0;
  let currentScroll = 0;
  const measure = () => {
    const first = track_.querySelector<HTMLLIElement>('li:not([hidden])');
    const gap = Number.parseFloat(getComputedStyle(track_).columnGap) || 14;
    itemStep = (first?.getBoundingClientRect().width ?? 280) + gap;
    maxScroll = Math.max(0, track_.scrollWidth - track_.clientWidth);
    currentScroll = track_.scrollLeft;
  };
  // ResizeObserver runs after layout. Geometry is read together here, never
  // immediately after the filter changes `hidden` or after a scroll write.
  const resizeObserver = new ResizeObserver(measure);
  resizeObserver.observe(track_);
  workItems.forEach((item) => resizeObserver.observe(item));
  track_.addEventListener('scroll', () => { currentScroll = track_.scrollLeft; }, { passive: true });

  const move = (d: number) => {
    if (d > 0 && currentScroll >= maxScroll - 4) track_.scrollTo({ left: 0 });
    else if (d < 0 && currentScroll <= 4) track_.scrollTo({ left: maxScroll });
    else track_.scrollBy({ left: d * itemStep });
  };
  document.querySelector('.car-prev')?.addEventListener('click', () => move(-1));
  document.querySelector('.car-next')?.addEventListener('click', () => move(1));
  const car = track_.parentElement!;
  let paused = false;
  for (const [on, off] of [['pointerenter', 'pointerleave'], ['focusin', 'focusout'], ['touchstart', 'touchend']] as const) {
    car.addEventListener(on, () => (paused = true));
    car.addEventListener(off, () => (paused = false));
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => !paused && !document.hidden && !document.querySelector('#lightbox[open]') && move(1), 6000);
  }
}

// Лайтбокс — тільки для фото
const lb = $<HTMLDialogElement>('#lightbox');
if (lb) {
  const stage = lb.querySelector('.lb-stage')!;
  const cap = lb.querySelector('.lb-cap')!;
  let cur = 0;
  // Тільки фото-кнопки (клас .work, без video)
  const photoButtons = () => [...document.querySelectorAll<HTMLButtonElement>('.work')]
    .filter((b) => {
      const li = b.closest('li');
      return !li?.hidden;
    });
  const show = (btn: HTMLButtonElement) => {
    const list = photoButtons();
    cur = list.indexOf(btn);
    const w = works[Number(btn.dataset.i)];
    stage.replaceChildren();
    const img = document.createElement('img');
    img.src = `work/${w.file}.jpg`;
    img.alt = w.title;
    stage.append(img);
    cap.textContent = `${w.title}. ${w.text}`;
  };
  const step = (d: number) => {
    const list = photoButtons();
    if (!list.length) return;
    show(list[(cur + d + list.length) % list.length]);
  };
  document.querySelectorAll<HTMLButtonElement>('.work').forEach((b) =>
    b.addEventListener('click', () => {
      show(b);
      lb.showModal();
    }),
  );
  lb.querySelector('.lb-close')?.addEventListener('click', () => lb.close());
  lb.querySelector('.lb-prev')?.addEventListener('click', () => step(-1));
  lb.querySelector('.lb-next')?.addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => e.target === lb && lb.close());
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });
  lb.addEventListener('close', () => stage.replaceChildren());
}

// Android, десктоп та iOS потребують різні посилання Viber.
const android = /android/i.test(navigator.userAgent);
const desktop = isDesktop(navigator.userAgent, navigator.maxTouchPoints);
if (android || desktop) {
  document.querySelectorAll<HTMLAnchorElement>('a[data-viber]').forEach((a) => {
    a.href = viberHref(site.viber, android, desktop);
  });
}

document.addEventListener('click', (e) => {
  const href = (e.target as Element).closest('a')?.getAttribute('href') ?? '';
  if (href.startsWith('tel:')) {
    pushEvent('click_call', { phone: href.slice(4) });
    reportAdsConversion(site.googleAdsLabels.call);
    notifyCall(href.slice(4));
  }
  else if (href.startsWith('viber:') || href.includes('scheme=viber')) pushEvent('click_viber');
  else if (href.includes('t.me/')) pushEvent('click_telegram');
});

const year = $('#year');
if (year) year.textContent = String(new Date().getFullYear());
