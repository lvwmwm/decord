// Module ID: 15690
// Function ID: 15691
// Name: CanonicalizeUValue
// Dependencies: [15684]
// Exports: CanonicalizeUValue

// Module 15690 (CanonicalizeUValue)
import _mod15684 from "module_15684" /* 15684 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod15684.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
