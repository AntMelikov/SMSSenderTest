import type { Client, MobileOperator, PhoneNumber } from '../types';
import { pick, randInt } from '../utils/random';
import { operators } from './operators';

function randomNumber(operator: MobileOperator): string {
    const digits = '### ### ####'.replace(/#/g, () => String(randInt(0, 9)));
    return `${operator.country.dialCode} ${digits}`;
}

function generatePhones(count: number): PhoneNumber[] {
    return Array.from({ length: count }, (_, i) => {
        const client: Client = { name: `Client${randInt(0, 9)}` };
        const operator = pick(operators);
        return { id: i + 1, number: randomNumber(operator), client, operator };
    });
}

export const mockPhones = generatePhones(100);
