// Tazo's photo for each product row, homepage only (25 Dec 2026). Credo's orange-red or blue is in every picture.
// DRAFTS: all but Binoteka are small previews of other people's Midjourney pictures. Make our own before this page goes live, and put them under the same names.
const draft = (name, at) => ({ src: () => `/assets/products-draft/${name}.webp`, at });
export const rowPhotos = {
  mortgage: draft('mortgage', '0% 50%'),
  consumer: draft('consumer', '20% 50%'),
  credit: draft('credit', '50% 45%'),
  term: draft('term', '50% 68%'),
  growing: draft('growing'),
  saving: draft('saving', '50% 90%'),
  cards: draft('cards', '50% 25%'),
  remittances: draft('remittances'),
  transfers: draft('transfers', '100% 50%'),
  binoteka: { src: w => `https://images.unsplash.com/photo-1707908884432-26832ebb2e12?w=${w}&q=75&auto=format&fit=crop`, at: '50% 0%' },
  keepz: draft('keepz', '50% 60%'),
  video: draft('video', '50% 40%'),
};
