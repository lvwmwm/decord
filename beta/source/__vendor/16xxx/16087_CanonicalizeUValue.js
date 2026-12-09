// Module ID: 16087
// Function ID: 16088
// Name: CanonicalizeUValue
// Dependencies: [16081]
// Exports: CanonicalizeUValue

// Module 16087 (CanonicalizeUValue)
import _mod16081 from "module_16081" /* 16081 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16081.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
