'use client';

import ProductCard from '../../../components/ProductCard';
import { loans } from '../../loans/loans-data.mjs';
import Photo from './Photo';

const { title, href } = loans.find(loan => loan.id === 'mortgage');

// The mortgage card: a villa whose rooms light up under the cursor.
export default function MortgageCard() {
  return <ProductCard kind="mortgage" title={title} onExplore={() => window.location.assign(href)}><Photo /></ProductCard>;
}
