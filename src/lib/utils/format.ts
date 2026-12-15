export function formatPrice(cents: number): string {
  return `${(cents / 100).toFixed(2)} €`;
}

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, '');
}
