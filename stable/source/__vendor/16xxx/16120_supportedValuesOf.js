// Module ID: 16120
// Function ID: 16121
// Name: supportedValuesOf
// Dependencies: [16121, 16123, 16125, 16127, 16129, 16131]
// Exports: supportedValuesOf

// Module 16120 (supportedValuesOf)
import _mod16121 from "module_16121" /* 16121 */;
import collations from "collations" /* 16123 */;
import _mod16125 from "module_16125" /* 16125 */;
import _mod16127 from "module_16127" /* 16127 */;
import _mod16129 from "module_16129" /* 16129 */;
import _mod16131 from "module_16131" /* 16131 */;


export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16121.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16125.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16127.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16129.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16131.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
