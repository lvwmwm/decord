// Module ID: 16096
// Function ID: 16097
// Dependencies: [1160]
// Exports: isMissingLocaleDataError

// Module 16096
import module_1160 from "module_1160" /* 1160 */;

module_1160.__extends(function MissingLocaleDataError() {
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
