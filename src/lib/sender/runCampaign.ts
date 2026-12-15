import type { LogEntry, PhoneNumber, Settings } from '../types';
import { pick } from '../utils/random';
import { fakeSend } from './fakeSend';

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

  queue: for (const phone of phones) {
    if (sent >= settings.maxMessages) break;

    const priceCents = phone.operator.pricePerSmsCents;
    if (spentCents + priceCents > settings.budgetCents) {
      onLog({ kind: 'stopped', time: Date.now(), reason: 'budget' });
      break;
    }

    const text = pick(settings.texts);

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      if (attempt > 1) retries++;

      const error = await fakeSend(signal);
      if (signal.aborted) {
        onLog({ kind: 'stopped', time: Date.now(), reason: 'user' });
        break queue;
      }

      if (error === null) {
        sent++;
        spentCents += priceCents;
        onLog({ kind: 'sent', time: Date.now(), phone, text, priceCents });
        continue queue;
      }

      onLog({ kind: 'failed', time: Date.now(), phone, reason: error, attempt, maxAttempts });
    }

    failed++; // all attempts failed
  }

  onLog({ kind: 'finished', time: Date.now(), sent, failed, retries, spentCents });
}
