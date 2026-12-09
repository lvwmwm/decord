// Module ID: 14616
// Function ID: 14617
// Name: SafetyWarningAgeUtils
// Dependencies: [2170, 1112, 2]
// Exports: formatSafetyWarningAge, getDaysAgo

// Module 14616 (SafetyWarningAgeUtils)
import intl3 from "intl" /* 1112 */;
import _modDef2170 from "module_2170" /* 2170 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/safety_hub/SafetyWarningAgeUtils.tsx");

export function getDaysAgo(parsed) {
  const diff = _modDef2170().diff;
  _modDef2170();
  const obj = _modDef2170;
  return diff(obj.unix(parsed), "days");
}
export function formatSafetyWarningAge(daysAgo, isSafetyWarningAgeTextEnabled) {
  const tmp = isSafetyWarningAgeTextEnabled;
  if (tmp) {
    let stringResult;
    if (daysAgo > 30) {
      const intl2 = intl3.intl;
      stringResult = intl2.string(intl3.t["8qYr4l"]);
    }
    return stringResult;
  }
  const intl = intl3.intl;
  const obj = { daysAgo };
  stringResult = intl.formatToPlainString(intl3.t.eevFb6, obj);
}
