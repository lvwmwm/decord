// Module ID: 16724
// Function ID: 16725
// Name: LookupSupportedLocales
// Dependencies: [16725, 16736, 16737]
// Exports: match

// Module 16724 (LookupSupportedLocales)
import _mod16736 from "module_16736" /* 16736 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16736.CanonicalizeLocaleList(arg0);
  let str;
  if (null != algorithm) {
    str = algorithm.algorithm;
  }
  if (!str) {
    str = "best fit";
  }
  const obj = { localeMatcher: str };
  return ResolveLocale(arg1, result, obj, [], {}, () => closure_0).locale;
}
export const LookupSupportedLocales = require("module_16737").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
