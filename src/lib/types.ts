export interface MobileOperator {
  id: string;
  name: string;
  country: Country;
  pricePerSmsCents: number;
}

export interface Client {
  name: string;
}

export interface Country {
  code: string;
  name: string;
  dialCode: string;
}

export interface PhoneNumber {
  id: number;
  number: string;
  client: Client;
  operator: MobileOperator;
}

export interface Filters {
  search: string;
  countryCode: string;
  operatorId: string;
}

export interface Settings {
  maxRetries: number;
  texts: string[];
  budgetCents: number;
  maxMessages: number;
}

export type SendErrorReason = 'timeout' | 'invalid_number' | 'operator_limit';

export type StopReason = 'budget' | 'user';

export type LogEntry =
  | { kind: 'start'; time: number; settings: Settings; recipients: number }
  | {
    kind: 'sent';
    time: number;
    phone: PhoneNumber;
    text: string;
    priceCents: number;
  }
  | {
    kind: 'failed';
    time: number;
    phone: PhoneNumber;
    reason: SendErrorReason;
    attempt: number;
    maxAttempts: number;
  }
  | { kind: 'stopped'; time: number; reason: StopReason }
  | {
    kind: 'finished';
    time: number;
    sent: number;
    failed: number;
    retries: number;
    spentCents: number;
  };
