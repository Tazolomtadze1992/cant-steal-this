// Look 18: the sum that arrives, the same one as in the loan card on /emigrants
import { calcLoans } from '../../emigrants/emigrants-data.mjs';
import { ka } from '../../emigrants/sections/loans-data.mjs';

export const ARRIVED = `+${ka(calcLoans.find(l => l.id === 'consumer').amount)} ₾`;
