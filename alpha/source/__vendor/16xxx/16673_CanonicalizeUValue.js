// Module ID: 16673
// Function ID: 16674
// Name: CanonicalizeUValue
// Dependencies: [16667]
// Exports: CanonicalizeUValue

// Module 16673 (CanonicalizeUValue)
import _mod16667 from "module_16667" /* 16667 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16667.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
