// Module ID: 16652
// Function ID: 16653
// Name: LookupSupportedLocales
// Dependencies: [16653, 16664, 16665]
// Exports: match

// Module 16652 (LookupSupportedLocales)
import _mod16664 from "module_16664" /* 16664 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16664.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16665").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
