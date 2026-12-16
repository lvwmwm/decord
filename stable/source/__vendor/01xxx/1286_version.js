// Module ID: 1286
// Function ID: 1287
// Name: version
// Dependencies: [1275]
// Exports: default

// Module 1286 (version)
import validateDefault from "validate" /* 1275 */;


export default function version(arr) {
  if (validateDefault(arr)) {
    const _parseInt = parseInt;
    return parseInt(arr.slice(14, 15), 16);
  } else {
    const _TypeError = TypeError;
    throw TypeError("Invalid UUID");
  }
};
