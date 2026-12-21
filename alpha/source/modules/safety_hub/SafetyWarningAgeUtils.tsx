// Module ID: 15258
// Function ID: 15259
// Name: SafetyWarningAgeUtils
// Dependencies: [2177, 1114, 2]
// Exports: formatSafetyWarningAge, getDaysAgo

// Module 15258 (SafetyWarningAgeUtils)
import intl3 from "intl" /* 1114 */;
import _modDef2177 from "module_2177" /* 2177 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/safety_hub/SafetyWarningAgeUtils.tsx");

export function getDaysAgo(parsed) {
  const diff = _modDef2177().diff;
  _modDef2177();
  const obj = _modDef2177;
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
