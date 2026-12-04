// Module ID: 1471
// Function ID: 1472
// Name: availableTypedArrays
// Dependencies: [1472]

// Module 1471 (availableTypedArrays)
import _mod1472 from "module_1472" /* 1472 */;

if (typeof globalThis !== "undefined") {
  global = globalThis;
}

export default function availableTypedArrays() {
  let tmp2;
  const items = [];
  let num = 0;
  if (0 < _mod1472.length) {
    do {
      tmp2 = require;
      if (typeof global[_mod1472[num]] === "function") {
        items[items.length] = tmp2(1472)[num];
      }
      num = num + 1;
    } while (num < tmp2(1472).length);
  }
  return items;
};
