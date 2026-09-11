export const AGE_BANDS = [
  { label: '4–5', value: 5, emoji: '🐣' },
  { label: '6–7', value: 7, emoji: '🦊' },
  { label: '8–10', value: 9, emoji: '🦉' },
] as const;

export type AgeBandValue = (typeof AGE_BANDS)[number]['value'];

export const ageBandLabel = (age: number | null): string => {
  if (age == null) return '4–10';
  return AGE_BANDS.find((b) => b.value === age)?.label ?? String(age);
};
