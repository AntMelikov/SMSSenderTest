import type { LogEntry, PhoneNumber, Settings } from '../types';
import { pick } from '../utils/random';
import { fakeSend } from './fakeSend';

type SendResult = 'sent' | 'failed' | 'stopped';

export async function runCampaign(
  phones: PhoneNumber[],
  settings: Settings,
  onLog: (entry: LogEntry) => void,
  signal: AbortSignal,
) {
  onLog({ kind: 'start', time: Date.now(), settings, recipients: phones.length });

  const maxAttempts = settings.maxRetries + 1;
  let sent = 0;
  let failed = 0;
  let retries = 0;
  let spentCents = 0;

  for (const phone of phones) {
    if (sent >= settings.maxMessages) break;

    const priceCents = phone.operator.pricePerSmsCents;
    if (spentCents + priceCents > settings.budgetCents) {
      onLog({ kind: 'stopped', time: Date.now(), reason: 'budget' });
      break;
    }

    const text = pick(settings.texts);
    const { result, attempts } = await trySend(phone, maxAttempts, onLog, signal);
    retries += attempts - 1;

    if (result === 'stopped') {
      onLog({ kind: 'stopped', time: Date.now(), reason: 'user' });
      break;
    }

    if (result === 'sent') {
      sent++;
      spentCents += priceCents;
      onLog({ kind: 'sent', time: Date.now(), phone, text, priceCents });
    } else {
      failed++;
    }
  }

  onLog({ kind: 'finished', time: Date.now(), sent, failed, retries, spentCents });
}

async function trySend(
  phone: PhoneNumber,
  maxAttempts: number,
  onLog: (entry: LogEntry) => void,
  signal: AbortSignal,
): Promise<{ result: SendResult; attempts: number }> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const error = await fakeSend(signal);
    if (signal.aborted) return { result: 'stopped', attempts: attempt };
    if (error === null) return { result: 'sent', attempts: attempt };

    onLog({ kind: 'failed', time: Date.now(), phone, reason: error, attempt, maxAttempts });
  }
  return { result: 'failed', attempts: maxAttempts };
}
