export function formatPhoneValue(rawInput: string) {
  let digits = rawInput.replace(/\D/g, '');
  if (!digits) return '';

  if (digits.startsWith('8')) {
    digits = `7${digits.slice(1)}`;
  } else if (!digits.startsWith('7')) {
    digits = `7${digits}`;
  }
  digits = digits.slice(0, 11);

  const rest = digits.slice(1);
  let result = '+7';
  if (rest.length > 0) result += ` (${rest.slice(0, 3)}`;
  if (rest.length >= 3) result += ')';
  if (rest.length > 3) result += ` ${rest.slice(3, 6)}`;
  if (rest.length > 6) result += `-${rest.slice(6, 8)}`;
  if (rest.length > 8) result += `-${rest.slice(8, 10)}`;
  return result;
}

export function countDigitsAfter(value: string, caretIndex: number) {
  return value.slice(caretIndex).replace(/\D/g, '').length;
}

export function caretPositionFromDigitsAfter(formatted: string, digitsAfterCount: number) {
  if (digitsAfterCount <= 0) return formatted.length;

  const digitIndexes = [];
  for (let i = 0; i < formatted.length; i++) {
    if (/\d/.test(formatted[i])) digitIndexes.push(i);
  }

  const targetIndex = digitIndexes.length - digitsAfterCount;
  if (targetIndex < 0) return 0;
  return digitIndexes[targetIndex];
}
