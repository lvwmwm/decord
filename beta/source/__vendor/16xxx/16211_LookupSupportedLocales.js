// Module ID: 16211
// Function ID: 16212
// Name: LookupSupportedLocales
// Dependencies: [16212, 16223, 16224]
// Exports: match

// Module 16211 (LookupSupportedLocales)
import _mod16223 from "module_16223" /* 16223 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16223.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16224").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
