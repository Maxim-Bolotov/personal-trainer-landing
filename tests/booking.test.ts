import test from 'node:test';
import assert from 'node:assert/strict';
import { programs } from '../src/data/programs.ts';
import { formatPrice } from '../src/utils/formatPrice.ts';
import { sendLeadToTelegram } from '../src/utils/telegram.ts';
import { createInitialFormData } from '../src/components/modals/BookingModal/helpers.ts';
import { validateStepTwo, validateStepThree } from '../src/components/modals/BookingModal/validation.ts';

test('Тариф из карточки доступен в форме, неизвестный тариф отклоняется', () => {
  assert.equal(new Set(programs.map(p => p.id)).size, programs.length);
  for (const { id } of programs) {
    const { step2 } = createInitialFormData(id);
    assert.deepEqual(validateStepTwo({ ...step2, desiredResult: 'Сила и выносливость' }), {});
  }
  assert.ok(validateStepTwo(createInitialFormData('unknown').step2).programId);
  assert.equal(formatPrice(null), 'По запросу');
});

test('Для отправки достаточно одного корректного контакта', () => {
  const { step3 } = createInitialFormData();
  assert.ok(validateStepThree(step3).general);
  assert.ok(validateStepThree({ ...step3, phone: '+7' }).phone);
  assert.deepEqual(validateStepThree({ ...step3, telegram: '@example' }), {});
});

test('Только подтверждение Telegram означает успешную отправку', async (t) => {
  const { step1, step2, step3 } = createInitialFormData('split');
  const lead = { ...step1, ...step2, ...step3, name: '<Иван>', programTitle: 'Сплит-тренировки' };
  const send = () => sendLeadToTelegram(lead, { token: 'test', chatId: 'test' });
  const fetchMock = t.mock.method(globalThis, 'fetch', async () => Response.json({ ok: false }));
  assert.equal((await send()).ok, false);
  fetchMock.mock.mockImplementation(async () => Response.json({ ok: true }, { status: 400 }));
  assert.equal((await send()).ok, false);
  fetchMock.mock.mockImplementation(async () => { throw new Error('offline'); });
  assert.equal((await send()).ok, false);
  fetchMock.mock.mockImplementation(async () => Response.json({ ok: true }));
  assert.equal((await send()).ok, true);
  const body = fetchMock.mock.calls[0].arguments[1]?.body;
  assert.ok(typeof body === 'string');
  const message: string = JSON.parse(body).text;
  assert.match(message, /&lt;Иван&gt;/);
  assert.match(message, /Сплит-тренировки/);
});
