// Module ID: 15739
// Function ID: 15740
// Name: LookupSupportedLocales
// Dependencies: [15740, 15751, 15752]
// Exports: match

// Module 15739 (LookupSupportedLocales)
import _mod15751 from "module_15751" /* 15751 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod15751.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_15752").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
