// Module ID: 16179
// Function ID: 16180
// Name: LookupSupportedLocales
// Dependencies: [16180, 16191, 16192]
// Exports: match

// Module 16179 (LookupSupportedLocales)
import _mod16191 from "module_16191" /* 16191 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16191.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16192").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
