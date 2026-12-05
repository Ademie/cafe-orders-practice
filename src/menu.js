// Prices are in pounds, as shown on the ordering page.
export const MENU = [
  { id: 'latte', name: 'Latte', price: 4.5 },
  { id: 'flat-white', name: 'Flat white', price: 3.8 },
  { id: 'americano', name: 'Americano', price: 3.1 },
  { id: 'croissant', name: 'Croissant', price: 2.9 },
  { id: 'muffin', name: 'Blueberry muffin', price: 3.25 },
];

export function findItem(id) {
  return MENU.find((item) => item.id === id);
}
