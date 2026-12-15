import type { Country } from '../types';

export const de: Country = { code: 'DE', name: 'Germany', dialCode: '+49' };
export const gb: Country = { code: 'GB', name: 'United Kingdom', dialCode: '+44' };
export const fr: Country = { code: 'FR', name: 'France', dialCode: '+33' };
export const es: Country = { code: 'ES', name: 'Spain', dialCode: '+34' };
export const tr: Country = { code: 'TR', name: 'Turkey', dialCode: '+90' };
export const ae: Country = { code: 'AE', name: 'United Arab Emirates', dialCode: '+971' };
export const sa: Country = { code: 'SA', name: 'Saudi Arabia', dialCode: '+966' };
export const ind: Country = { code: 'IN', name: 'India', dialCode: '+91' };
export const jp: Country = { code: 'JP', name: 'Japan', dialCode: '+81' };
export const sg: Country = { code: 'SG', name: 'Singapore', dialCode: '+65' };

export const countries: Country[] = [de, gb, fr, es, tr, ae, sa, ind, jp, sg];
