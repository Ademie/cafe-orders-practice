// The café takes pickup orders from 07:00 to 19:00.
export const OPENS = 7;
export const CLOSES = 19;

export function isOpen(date) {
  const hour = date.getHours();
  return hour >= OPENS && hour < CLOSES;
}
