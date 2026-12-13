// Module ID: 16208
// Function ID: 16209
// Name: LookupSupportedLocales
// Dependencies: [16209, 16220, 16221]
// Exports: match

// Module 16208 (LookupSupportedLocales)
import _mod16220 from "module_16220" /* 16220 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16220.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16221").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
