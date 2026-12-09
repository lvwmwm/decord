// Module ID: 16159
// Function ID: 16160
// Name: supportedValuesOf
// Dependencies: [16160, 16162, 16164, 16166, 16168, 16170]
// Exports: supportedValuesOf

// Module 16159 (supportedValuesOf)
import _mod16160 from "module_16160" /* 16160 */;
import collations from "collations" /* 16162 */;
import _mod16164 from "module_16164" /* 16164 */;
import _mod16166 from "module_16166" /* 16166 */;
import _mod16168 from "module_16168" /* 16168 */;
import _mod16170 from "module_16170" /* 16170 */;


export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16160.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16164.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16166.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16168.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16170.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
