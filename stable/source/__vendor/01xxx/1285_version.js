// Module ID: 1285
// Function ID: 1286
// Name: version
// Dependencies: [1274]
// Exports: default

// Module 1285 (version)
import validateDefault from "validate" /* 1274 */;


export default function version(arr) {
  if (validateDefault(arr)) {
    const _parseInt = parseInt;
    return parseInt(arr.slice(14, 15), 16);
  } else {
    const _TypeError = TypeError;
    throw TypeError("Invalid UUID");
  }
};
