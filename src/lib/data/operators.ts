import type { MobileOperator } from '../types';
import * as countryList from './countries';

export const operators: MobileOperator[] = [
    { id: 'vodafone-de', name: 'Vodafone', country: countryList.de, pricePerSmsCents: 5 },
    { id: 'telekom-de', name: 'Telekom', country: countryList.de, pricePerSmsCents: 6 },

    { id: 'ee-gb', name: 'EE', country: countryList.gb, pricePerSmsCents: 4 },
    { id: 'vodafone-gb', name: 'Vodafone', country: countryList.gb, pricePerSmsCents: 6 },

    { id: 'orange-fr', name: 'Orange', country: countryList.fr, pricePerSmsCents: 5 },
    { id: 'sfr-fr', name: 'SFR', country: countryList.fr, pricePerSmsCents: 4 },

    { id: 'movistar-es', name: 'Movistar', country: countryList.es, pricePerSmsCents: 4 },
    { id: 'vodafone-es', name: 'Vodafone', country: countryList.es, pricePerSmsCents: 5 },

    { id: 'turkcell-tr', name: 'Turkcell', country: countryList.tr, pricePerSmsCents: 3 },
    { id: 'vodafone-tr', name: 'Vodafone', country: countryList.tr, pricePerSmsCents: 3 },

    { id: 'etisalat-ae', name: 'Etisalat', country: countryList.ae, pricePerSmsCents: 7 },
    { id: 'du-ae', name: 'du', country: countryList.ae, pricePerSmsCents: 8 },

    { id: 'stc-sa', name: 'STC', country: countryList.sa, pricePerSmsCents: 7 },
    { id: 'mobily-sa', name: 'Mobily', country: countryList.sa, pricePerSmsCents: 6 },

    { id: 'jio-in', name: 'Jio', country: countryList.ind, pricePerSmsCents: 2 },
    { id: 'airtel-in', name: 'Airtel', country: countryList.ind, pricePerSmsCents: 2 },

    { id: 'docomo-jp', name: 'NTT Docomo', country: countryList.jp, pricePerSmsCents: 8 },
    { id: 'softbank-jp', name: 'SoftBank', country: countryList.jp, pricePerSmsCents: 7 },

    { id: 'singtel-sg', name: 'Singtel', country: countryList.sg, pricePerSmsCents: 3 },
    { id: 'starhub-sg', name: 'StarHub', country: countryList.sg, pricePerSmsCents: 4 },
];
