// Module ID: 16787
// Function ID: 16788
// Name: LookupSupportedLocales
// Dependencies: [16788, 16799, 16800]
// Exports: match

// Module 16787 (LookupSupportedLocales)
import _mod16799 from "module_16799" /* 16799 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16799.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16800").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
