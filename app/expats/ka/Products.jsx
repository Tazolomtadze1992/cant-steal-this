'use client';

// "პროდუქტები და სერვისები" in the homepage's cards: white on a gray band, with a coral tile
import { useLang } from '../../../components/lang';
import MoreLink from '../../../components/MoreLink';
import SectionHeading from '../../../components/SectionHeading';
import ProductCards from '../../home/ProductCards';
import { PRODUCTS, SERVICES_HREF } from './data.mjs';

export default function Products({ className }) {
  const { t, data } = useLang();
  return <section className={className} id="products" aria-labelledby="products-title">
    <SectionHeading id="products-title" title={t('პროდუქტები და სერვისები', 'Products and services')}><MoreLink href={SERVICES_HREF}>{t('ყველა სერვისი', 'All services')}</MoreLink></SectionHeading>
    <ProductCards items={data(PRODUCTS)} look="white" icons="tiles" even />
  </section>;
}
