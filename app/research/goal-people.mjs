// The opening screen: eight people around one goal. Real photos, free from Unsplash (its license asks for no credit); a photo's page:
// unsplash.com/photos/<page>. Unsplash finds the face and cuts around it, so all the faces are one size.
// `at`: where the middle of the face stands, across and down, in parts of the stage. After Tazo's drawing, 24 December 2026.
const face = id => `https://images.unsplash.com/photo-${id}?w=480&h=480&q=80&auto=format&fit=facearea&facepad=2.6`;

export const PEOPLE = [
  { page: '0NDVW4wO1Ms', src: face('1652226825940-46ad2a55d132'), at: [.27, .15], alt: 'ქალი, მუქი თმით', task: 'ფული უნდა გავგზავნო' },
  { page: 'E1_AxI0712Y', src: face('1789997589383-728cc3773a41'), at: [.67, .12], alt: 'ახალგაზრდა კაცი წვერით', task: 'ბინა უნდა ვიყიდო' },
  { page: '7d4NFMwNx00', src: face('1665327476806-2010a688e300'), at: [.92, .34], alt: 'ქალი, გრძელი ჭაღარა თმით', task: 'კურსი უნდა ვნახო' },
  { page: 'K7l-JATho3E', src: face('1792007194901-f201c440c151'), at: [.87, .8], alt: 'კაცი ცისფერ პერანგში', task: 'ანაბარი უნდა შევარჩიო' },
  { page: 't9tDSXN2U2E', src: face('1665062173657-3912ae7991e0'), at: [.61, .87], alt: 'ხანდაზმული ქალი იღიმის', task: 'ფილიალი უნდა ვიპოვო' },
  { page: 'HtxjRNmy9oY', src: face('1675625766167-40a7f052a84f'), at: [.33, .85], alt: 'ხანდაზმული კაცი სათვალითა და კეპით', task: 'სესხი უნდა გადავიხადო' },
  { page: 'kxkxJpZGiLM', src: face('1773356884155-99c1fdf1e9c4'), at: [.12, .76], alt: 'ახალგაზრდა ქალი', task: 'ბარათი უნდა შევუკვეთო' },
  { page: 'nLqJXtdPvEs', src: face('1797693250997-ee99fd54b46a'), at: [.08, .36], alt: 'კაცი სათვალითა და ჭაღარა წვერით', task: 'დაზღვევა მჭირდება' },
];
export const GOAL = ['სწრაფად და მარტივად', 'მოაგვაროს საქმე'];
