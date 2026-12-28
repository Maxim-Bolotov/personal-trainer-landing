import type { Lead } from '../components/modals/BookingModal/helpers';

type SendResult =
  | { ok: true }
  | { ok: false; reason: 'not-configured' | 'api-error' | 'network-error' };

// Переменные VITE_* публичны. Скрыть токен можно только на стороне сервера.
const BOT_TOKEN = import.meta.env?.VITE_TELEGRAM_BOT_TOKEN;
const CHAT_ID = import.meta.env?.VITE_TELEGRAM_CHAT_ID;

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function formatLeadMessage(lead: Lead) {
  const lines = [
    '<b>Новая заявка</b>',
    '',
    `<b>Имя:</b> ${escapeHtml(lead.name)}`,
    `<b>Возраст:</b> ${escapeHtml(lead.age)}`,
    `<b>Вес:</b> ${escapeHtml(lead.weight)} кг`,
    `<b>Рост:</b> ${escapeHtml(lead.height)} см`,
    `<b>Ограничения/травмы:</b> ${lead.noHealthIssues ? 'нет' : escapeHtml(lead.healthNotes)}`,
    '',
    `<b>Программа:</b> ${escapeHtml(lead.programTitle)}`,
    `<b>Желаемый результат:</b> ${escapeHtml(lead.desiredResult)}`,
    '',
    '<b>Контакты:</b>',
  ];

  if (lead.phone) lines.push(`Телефон: ${escapeHtml(lead.phone)}`);
  if (lead.email) lines.push(`Email: ${escapeHtml(lead.email)}`);
  if (lead.telegram) lines.push(`Telegram: ${escapeHtml(lead.telegram)}`);
  if (lead.max) lines.push(`Max: ${escapeHtml(lead.max)}`);

  return lines.join('\n');
}

export async function sendLeadToTelegram(
  lead: Lead,
  { token = BOT_TOKEN, chatId = CHAT_ID }: { token?: string; chatId?: string } = {},
): Promise<SendResult> {
  if (!token || !chatId) {
    console.warn(
      '[telegram] VITE_TELEGRAM_BOT_TOKEN / VITE_TELEGRAM_CHAT_ID не заданы — заявка не отправлена. См. .env.example.'
    );
    return { ok: false, reason: 'not-configured' };
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      signal: AbortSignal.timeout(15000),
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: formatLeadMessage(lead),
        parse_mode: 'HTML',
      }),
    });

    if (!response.ok) return { ok: false, reason: 'api-error' };
    const result: unknown = await response.json();
    if (!result || typeof result !== 'object' || !('ok' in result) || result.ok !== true) {
      return { ok: false, reason: 'api-error' };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: 'network-error' };
  }
}
