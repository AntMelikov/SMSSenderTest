import { FAILURE_RATE, SEND_DELAY_MAX_MS, SEND_DELAY_MIN_MS } from '../config';
import type { SendErrorReason } from '../types';
import { pick, randInt } from '../utils/random';

const errors: SendErrorReason[] = ['timeout', 'invalid_number', 'operator_limit'];

function delay(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      resolve();
    }, { once: true });
  });
}

export async function fakeSend(signal: AbortSignal): Promise<SendErrorReason | null> {
  await delay(randInt(SEND_DELAY_MIN_MS, SEND_DELAY_MAX_MS), signal);
  return Math.random() < FAILURE_RATE ? pick(errors) : null;
}
