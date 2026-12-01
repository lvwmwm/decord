// Module ID: 15722
// Function ID: 15723
// Name: supportedValuesOf
// Dependencies: [15723, 15725, 15727, 15729, 15731, 15733]
// Exports: supportedValuesOf

// Module 15722 (supportedValuesOf)
import _mod15723 from "module_15723" /* 15723 */;
import collations from "collations" /* 15725 */;
import _mod15727 from "module_15727" /* 15727 */;
import _mod15729 from "module_15729" /* 15729 */;
import _mod15731 from "module_15731" /* 15731 */;
import _mod15733 from "module_15733" /* 15733 */;


export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod15723.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod15727.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod15729.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod15731.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod15733.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
