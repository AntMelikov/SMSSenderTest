import type { LogEntry, PhoneNumber } from '../types';
import { formatPrice } from './format';

function formatTime(time: number): string {
  return new Date(time).toLocaleTimeString('en-GB');
}

function formatPhone(phone: PhoneNumber): string {
  return `${phone.number} (${phone.operator.name}, ${formatPrice(phone.operator.pricePerSmsCents)})`;
}

function formatMessage(entry: LogEntry): string {
  switch (entry.kind) {
    case 'start':
      return `Started: ${entry.recipients} numbers selected, max ${entry.settings.maxMessages} messages, ${entry.settings.maxRetries} retries, budget ${formatPrice(entry.settings.budgetCents)}, ${entry.settings.texts.length} text variants`;
    case 'sent':
      return `Sent to ${formatPhone(entry.phone)}: "${entry.text}"`;
    case 'failed':
      return `Failed to send to ${formatPhone(entry.phone)}: ${entry.reason.replace('_', ' ')}, attempt ${entry.attempt} of ${entry.maxAttempts}`;
    case 'stopped':
      return entry.reason === 'budget' ? 'Stopped: not enough budget' : 'Stopped by user';
    case 'finished':
      return `Finished: sent ${entry.sent}, failed ${entry.failed}, retries ${entry.retries}, spent ${formatPrice(entry.spentCents)}`;
  }
}

export function formatLogEntry(entry: LogEntry): string {
  return `[${formatTime(entry.time)}] ${formatMessage(entry)}`;
}
