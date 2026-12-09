// Module ID: 1465
// Function ID: 1466
// Name: hasToStringTagShams
// Dependencies: [1302]

// Module 1465 (hasToStringTagShams)
import hasSymbols from "hasSymbols" /* 1302 */;


export default function hasToStringTagShams() {
  let toStringTag = hasSymbols();
  if (toStringTag) {
    const _Symbol = Symbol;
    toStringTag = Symbol.toStringTag;
  }
  return toStringTag;
};
