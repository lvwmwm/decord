// Module ID: 15779
// Function ID: 15780
// Name: supportedValuesOf
// Dependencies: [15780, 15782, 15784, 15786, 15788, 15790]
// Exports: supportedValuesOf

// Module 15779 (supportedValuesOf)
import _mod15780 from "module_15780" /* 15780 */;
import collations from "collations" /* 15782 */;
import _mod15784 from "module_15784" /* 15784 */;
import _mod15786 from "module_15786" /* 15786 */;
import _mod15788 from "module_15788" /* 15788 */;
import _mod15790 from "module_15790" /* 15790 */;


export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod15780.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod15784.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod15786.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod15788.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod15790.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
