// Module ID: 16188
// Function ID: 16189
// Name: CanonicalizeUValue
// Dependencies: [16182]
// Exports: CanonicalizeUValue

// Module 16188 (CanonicalizeUValue)
import _mod16182 from "module_16182" /* 16182 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16182.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
