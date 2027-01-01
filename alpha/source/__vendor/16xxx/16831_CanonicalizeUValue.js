// Module ID: 16831
// Function ID: 16832
// Name: CanonicalizeUValue
// Dependencies: [16825]
// Exports: CanonicalizeUValue

// Module 16831 (CanonicalizeUValue)
import _mod16825 from "module_16825" /* 16825 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16825.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
