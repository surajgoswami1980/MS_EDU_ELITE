export function classify(id: string): { type: 'email' | 'mobile'; value: string } {
  const trimmed = id.trim();
  if (/^\d{10}$/.test(trimmed)) return { type: 'mobile', value: trimmed };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return { type: 'email', value: trimmed };
  throw new Error('Invalid identifier');
}