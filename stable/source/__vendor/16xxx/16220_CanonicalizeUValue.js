// Module ID: 16220
// Function ID: 16221
// Name: CanonicalizeUValue
// Dependencies: [16214]
// Exports: CanonicalizeUValue

// Module 16220 (CanonicalizeUValue)
import _mod16214 from "module_16214" /* 16214 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16214.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
