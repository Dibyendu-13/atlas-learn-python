// Where every key goes. No drawing here, so that it can be tested on its own.
export type KeyInfo = {
  id: string; // "S02-L04", or "S02-quiz" for the wide key that ends a section
  title: string;
  section: string;
  sectionTitle: string;
  legend: string;
  minutes: number;
  href: string;
};
export type Placed = KeyInfo & { x: number; z: number; width: number };

const QUIZ = 1.75;

/** Lay the keys in rows of the same length. The last key of a row grows to close the gap, as on a real keyboard. */
export function place(keys: KeyInfo[], units: number): { keys: Placed[]; rows: number } {
  const rows: { key: KeyInfo; width: number }[][] = [[]];
  let used = 0;
  for (const key of keys) {
    const width = key.id.endsWith("-quiz") ? QUIZ : 1;
    if (used + width > units) {
      rows.at(-1)!.at(-1)!.width += units - used;
      rows.push([]);
      used = 0;
    }
    rows.at(-1)!.push({ key, width });
    used += width;
  }
  if (keys.length) rows.at(-1)!.at(-1)!.width += units - used;
  return {
    rows: rows.length,
    keys: rows.flatMap((row, line) => {
      let left = -units / 2;
      return row.map(({ key, width }) => {
        const x = left + width / 2;
        left += width;
        return { ...key, width, x, z: line - (rows.length - 1) / 2 };
      });
    }),
  };
}
