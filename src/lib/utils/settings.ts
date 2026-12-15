import { SMS_LIMIT_LATIN, SMS_LIMIT_UNICODE } from '../config';
import type { PhoneNumber } from '../types';

export function parseTexts(input: string): string[] {
  return input
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '');
}

export function estimateCost(phones: PhoneNumber[], maxMessages: number): number {
  return phones
    .slice(0, maxMessages)
    .reduce((sum, phone) => sum + phone.operator.pricePerSmsCents, 0);
}

export function smsLimit(text: string): number {
  return /^[\x00-\x7F]*$/.test(text) ? SMS_LIMIT_LATIN : SMS_LIMIT_UNICODE;
}

export function fitsSmsLimit(input: string): boolean {
  return input.split('\n').every((line) => line.length <= smsLimit(line));
}

export function cutToSmsLimit(input: string): string {
  return input
    .split('\n')
    .map((line) => line.slice(0, smsLimit(line)))
    .join('\n');
}
