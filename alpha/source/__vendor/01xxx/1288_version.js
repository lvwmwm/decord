// Module ID: 1288
// Function ID: 1289
// Name: version
// Dependencies: [1277]
// Exports: default

// Module 1288 (version)
import validateDefault from "validate" /* 1277 */;


export default function version(arr) {
  if (validateDefault(arr)) {
    const _parseInt = parseInt;
    return parseInt(arr.slice(14, 15), 16);
  } else {
    const _TypeError = TypeError;
    throw TypeError("Invalid UUID");
  }
};
