import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function convertToPersianNumbers(number: number) {
  return number.toString().replace(/\d/g, (digit) => {
    return String.fromCharCode(0x06f0 + parseInt(digit));
  });
}