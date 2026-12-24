// Module ID: 16661
// Function ID: 16662
// Name: CanonicalizeUValue
// Dependencies: [16655]
// Exports: CanonicalizeUValue

// Module 16661 (CanonicalizeUValue)
import _mod16655 from "module_16655" /* 16655 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16655.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
