// Module ID: 18552
// Function ID: 18553
// Name: conjureProjectNameError
// Dependencies: [1112, 4284, 6993, 2]
// Exports: conjureProjectNameError

// Module 18552 (conjureProjectNameError)
import intl3 from "intl" /* 1112 */;
import _modDef4284 from "module_4284" /* 4284 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 6993 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/settings/conjureProjectNameError.tsx");

export function conjureProjectNameError(trimmed) {
  let stringResult;
  if ("" === trimmed) {
    const intl2 = intl3.intl;
    stringResult = intl2.string(_modDef4284.l669D8);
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
