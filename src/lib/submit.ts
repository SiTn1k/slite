import { site, visiblePhones } from '../config/site.ts';
import { isDesktop, viberHref } from './phone.ts';

export interface Inquiry {
  name: string;
  /** Уже нормалізований, +380XXXXXXXXX */
  phone: string;
  category: string;
  service: string;
  description: string;
}

export type SubmitResult =
  | { kind: 'sent' }
  | { kind: 'fallback'; callHref: string; viberHref: string; telegramHref: string; telegramDisplay: string; message: string };

export function buildMessage(i: Inquiry): string {
  const lines = ['Доброго дня! Потрібна послуга.'];
  if (i.category) lines.push(`Напрямок: ${i.category}${i.service ? `, ${i.service}` : ''}.`);
  if (i.description) lines.push(`Завдання: ${i.description}`);
  lines.push(`Мій телефон: ${i.phone}${i.name ? `, ${i.name}` : ''}.`);
  return lines.join('\n');
}

/**
 * Єдина точка, де звернення залишає сторінку.
 * - formEndpoint порожній: нічого не надсилається, лише готуємо дзвінок і Viber.
 * - formEndpoint заданий: JSON POST на цей URL. Це передача персональних даних стороннім сервісом,
 *   тому вмикайте її свідомо (див. README).
 */
export async function submitInquiry(i: Inquiry): Promise<SubmitResult> {
  const endpoint = site.formEndpoint || 'notify.php';
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'form', ...i }),
    });
    if (res.ok) {
      const json = await res.json() as { ok: boolean };
      if (json.ok) return { kind: 'sent' };
    }
  } catch {}
  const to = visiblePhones()[0];
  const message = buildMessage(i);
  return { kind: 'fallback', callHref: `tel:${to.e164}`, viberHref: viberHref(site.viber, typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent), typeof navigator !== 'undefined' && isDesktop(navigator.userAgent, navigator.maxTouchPoints)), telegramHref: `https://t.me/${site.telegramContact}`, telegramDisplay: `@${site.telegramContact}`, message };
}

export async function notifyCall(phone: string): Promise<void> {
  try {
    await fetch('notify.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'call', phone }),
    });
  } catch {}
}
