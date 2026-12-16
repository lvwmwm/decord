// Module ID: 16320
// Function ID: 16321
// Dependencies: [1161]
// Exports: isMissingLocaleDataError

// Module 16320
import module_1161 from "module_1161" /* 1161 */;

module_1161.__extends(function MissingLocaleDataError() {
  const self = this;
  let applyResult = null !== Error;
  const obj = Error;
  if (applyResult) {
    applyResult = obj(...arguments);
  }
  if (!applyResult) {
    applyResult = self;
  }
  applyResult.type = "MISSING_LOCALE_DATA";
  return applyResult;
}, Error);

export function isMissingLocaleDataError(type) {
  return "MISSING_LOCALE_DATA" === type.type;
}
