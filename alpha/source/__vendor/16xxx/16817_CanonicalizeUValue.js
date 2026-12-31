// Module ID: 16817
// Function ID: 16818
// Name: CanonicalizeUValue
// Dependencies: [16811]
// Exports: CanonicalizeUValue

// Module 16817 (CanonicalizeUValue)
import _mod16811 from "module_16811" /* 16811 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16811.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
