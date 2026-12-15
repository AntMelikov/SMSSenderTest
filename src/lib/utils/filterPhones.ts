import type { Filters, PhoneNumber } from '../types';
import { digitsOnly } from './format';

const ALLOWED_SEARCH = /^[\d\s+()-]*$/;

function matchesCountry(phone: PhoneNumber, countryCode: string): boolean {
  return !countryCode || phone.operator.country.code === countryCode;
}

function matchesOperator(phone: PhoneNumber, operatorId: string): boolean {
  return !operatorId || phone.operator.id === operatorId;
}

function matchesNumber(phone: PhoneNumber, query: string, fromStart: boolean): boolean {
  const digits = digitsOnly(phone.number);
  return fromStart ? digits.startsWith(query) : digits.includes(query);
}

export function filterPhones(phones: PhoneNumber[], filters: Filters): PhoneNumber[] {
  if (!ALLOWED_SEARCH.test(filters.search)) return [];

  const query = digitsOnly(filters.search);
  const fromStart = filters.search.trim().startsWith('+');

  return phones.filter(
    (phone) =>
      matchesCountry(phone, filters.countryCode) &&
      matchesOperator(phone, filters.operatorId) &&
      matchesNumber(phone, query, fromStart),
  );
}
