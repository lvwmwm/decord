// Module ID: 1467
// Function ID: 1468
// Name: hasToStringTagShams
// Dependencies: [1304]

// Module 1467 (hasToStringTagShams)
import hasSymbols from "hasSymbols" /* 1304 */;


export default function hasToStringTagShams() {
  let toStringTag = hasSymbols();
  if (toStringTag) {
    const _Symbol = Symbol;
    toStringTag = Symbol.toStringTag;
  }
  return toStringTag;
};
