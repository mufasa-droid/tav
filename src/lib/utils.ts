import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amountInMinorUnits: number, currency: string = 'NGN'): string {
  const majorUnits = amountInMinorUnits / 100;
  
  if (currency.toUpperCase() === 'NGN') {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(majorUnits);
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(majorUnits);
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs > 0 ? `${secs}s` : ''}`.trim();
}

export function getFirstName(
  fullName?: string | null,
  email?: string | null,
  fallback: string = 'Learner'
): string {
  const trimmed = fullName?.trim();
  if (trimmed) {
    return trimmed.split(/\s+/)[0];
  }
  const emailPrefix = email?.split('@')[0]?.trim();
  return emailPrefix || fallback;
}
