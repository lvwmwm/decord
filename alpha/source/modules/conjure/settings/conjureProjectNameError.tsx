// Module ID: 19319
// Function ID: 19320
// Name: conjureProjectNameError
// Dependencies: [1114, 4454, 5496, 2]
// Exports: conjureProjectNameError

// Module 19319 (conjureProjectNameError)
import intl3 from "intl" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5496 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/settings/conjureProjectNameError.tsx");

export function conjureProjectNameError(trimmed) {
  let stringResult;
  if ("" === trimmed) {
    const intl2 = intl3.intl;
    stringResult = intl2.string(_modDef4454.l669D8);
  } else {
    stringResult = null;
    if (trimmed.length < ConjureProjectTypes.MIN_PROJECT_NAME_LENGTH) {
      const intl = tmp5(1114).intl;
      const formatToPlainString = intl.formatToPlainString;
      const range = { min: ConjureProjectTypes.MIN_PROJECT_NAME_LENGTH, max: ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH };
      const ONSqYd = tmp5(1114).t.ONSqYd;
      stringResult = formatToPlainString(ONSqYd, range);
    }
  }
  return stringResult;
}
