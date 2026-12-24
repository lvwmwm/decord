// Module ID: 1473
// Function ID: 1474
// Name: availableTypedArrays
// Dependencies: [1474]

// Module 1473 (availableTypedArrays)
import _mod1474 from "module_1474" /* 1474 */;

if (typeof globalThis !== "undefined") {
  global = globalThis;
}

export default function availableTypedArrays() {
  let tmp2;
  const items = [];
  let num = 0;
  if (0 < _mod1474.length) {
    do {
      tmp2 = require;
      if (typeof global[_mod1474[num]] === "function") {
        items[items.length] = tmp2(1474)[num];
      }
      num = num + 1;
    } while (num < tmp2(1474).length);
  }
  return items;
};
