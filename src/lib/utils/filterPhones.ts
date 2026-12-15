import type { Filters, PhoneNumber } from '../types';
import { digitsOnly } from './format';

export function filterPhones(phones: PhoneNumber[], filters: Filters): PhoneNumber[] {
  const { search } = filters;
  if (!/^[\d\s+()-]*$/.test(search)) return [];

  const query = digitsOnly(search);
  const startsWithPlus = search.trim().startsWith('+');

  return phones.filter((phone) => {
    if (filters.countryCode && phone.operator.country.code !== filters.countryCode) return false;

    if (filters.operatorId && phone.operator.id !== filters.operatorId) return false;


    const digits = digitsOnly(phone.number);
    return startsWithPlus ? digits.startsWith(query) : digits.includes(query);
  });
}
