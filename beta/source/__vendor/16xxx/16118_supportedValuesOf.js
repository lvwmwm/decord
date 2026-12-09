// Module ID: 16118
// Function ID: 16119
// Name: supportedValuesOf
// Dependencies: [16119, 16121, 16123, 16125, 16127, 16129]
// Exports: supportedValuesOf

// Module 16118 (supportedValuesOf)
import _mod16119 from "module_16119" /* 16119 */;
import collations from "collations" /* 16121 */;
import _mod16123 from "module_16123" /* 16123 */;
import _mod16125 from "module_16125" /* 16125 */;
import _mod16127 from "module_16127" /* 16127 */;
import _mod16129 from "module_16129" /* 16129 */;


export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16119.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16123.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16125.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16127.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16129.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
