/**
 * Helper utility functions for formatting currency and numbers
 */

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export function formatNumber(val: number): string {
  return val.toLocaleString('id-ID');
}
