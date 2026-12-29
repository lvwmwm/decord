// Module ID: 16733
// Function ID: 16734
// Name: CanonicalizeUValue
// Dependencies: [16727]
// Exports: CanonicalizeUValue

// Module 16733 (CanonicalizeUValue)
import _mod16727 from "module_16727" /* 16727 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16727.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
