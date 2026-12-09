// Module ID: 16078
// Function ID: 16079
// Name: LookupSupportedLocales
// Dependencies: [16079, 16090, 16091]
// Exports: match

// Module 16078 (LookupSupportedLocales)
import _mod16090 from "module_16090" /* 16090 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16090.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16091").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
