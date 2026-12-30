import { expect, it } from "vitest";
import { openKeys } from "../lib/content";
import { place } from "../lib/keyboard";

it.each([6, 10])("fills every row of a keyboard %i keys wide, without overlaps", (units) => {
  const keys = openKeys();
  const { keys: placed, rows } = place(keys, units);
  expect(placed.map((x) => x.id)).toEqual(keys.map((x) => x.id));
  for (let row = 0; row < rows; row++) {
    const line = placed.filter((x) => x.z === row - (rows - 1) / 2);
    let edge = -units / 2;
    for (const key of line) {
      expect(key.x - key.width / 2).toBeCloseTo(edge);
      edge += key.width;
    }
    expect(edge).toBeCloseTo(units / 2);
  }
});
