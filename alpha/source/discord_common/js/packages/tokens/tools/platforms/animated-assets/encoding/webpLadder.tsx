// Module ID: 18010
// Function ID: 18011
// Name: webpLadder
// Dependencies: [2]
// Exports: webpLadder

// Module 18010 (webpLadder)
import size from "module_2" /* 2 */;

let items = [480, 720, 1080, 1440];
const result = size.fileFinishedImporting("../discord_common/js/packages/tokens/tools/platforms/animated-assets/encoding/webpLadder.tsx");

export const WEBP_LADDER_WIDTHS = items;
export const WEBP_LADDER_MIN_SHRINK = 1.3;
export function webpLadder(width) {
  width = width.width;
  const height = width.height;
  const found = items.filter((item) => width / item >= 1.3);
  items = [];
  items[HermesBuiltin.arraySpread(items, found.map((width) => {
    size = { width, height: Math.max(2, 2 * Math.round(width * closure_1_1 / index / 2)) };
    return size;
  }), 0)] = { width, height };
  return items;
}
