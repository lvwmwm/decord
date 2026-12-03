// Module ID: 19043
// Function ID: 19044
// Name: conjureProjectNameError
// Dependencies: [1112, 4356, 5339, 2]
// Exports: conjureProjectNameError

// Module 19043 (conjureProjectNameError)
import intl3 from "intl" /* 1112 */;
import _modDef4356 from "module_4356" /* 4356 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5339 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/settings/conjureProjectNameError.tsx");

export function conjureProjectNameError(trimmed) {
  let stringResult;
  if ("" === trimmed) {
    const intl2 = intl3.intl;
    stringResult = intl2.string(_modDef4356.l669D8);
  } else {
    stringResult = null;
    if (trimmed.length < ConjureProjectTypes.MIN_PROJECT_NAME_LENGTH) {
      const intl = tmp5(1112).intl;
      const formatToPlainString = intl.formatToPlainString;
      const range = { min: ConjureProjectTypes.MIN_PROJECT_NAME_LENGTH, max: ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH };
      const ONSqYd = tmp5(1112).t.ONSqYd;
      stringResult = formatToPlainString(ONSqYd, range);
    }
  }
  return stringResult;
}
