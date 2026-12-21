// Module ID: 16538
// Function ID: 16539
// Name: CanonicalizeUValue
// Dependencies: [16532]
// Exports: CanonicalizeUValue

// Module 16538 (CanonicalizeUValue)
import _mod16532 from "module_16532" /* 16532 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16532.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
