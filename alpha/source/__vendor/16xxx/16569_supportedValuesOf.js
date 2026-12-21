// Module ID: 16569
// Function ID: 16570
// Name: supportedValuesOf
// Dependencies: [16570, 16572, 16574, 16576, 16578, 16580]
// Exports: supportedValuesOf

// Module 16569 (supportedValuesOf)
import _mod16570 from "module_16570" /* 16570 */;
import collations from "collations" /* 16572 */;
import _mod16574 from "module_16574" /* 16574 */;
import _mod16576 from "module_16576" /* 16576 */;
import _mod16578 from "module_16578" /* 16578 */;
import _mod16580 from "module_16580" /* 16580 */;


export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16570.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16574.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16576.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16578.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16580.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
