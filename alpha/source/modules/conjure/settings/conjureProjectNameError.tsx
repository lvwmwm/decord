// Module ID: 11016
// Function ID: 11017
// Name: conjureProjectNameError
// Dependencies: [1114, 4434, 5454, 2]
// Exports: conjureProjectNameError

// Module 11016 (conjureProjectNameError)
import intl3 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5454 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/settings/conjureProjectNameError.tsx");

export function conjureProjectNameError(trimmed) {
  let stringResult;
  if ("" === trimmed) {
    const intl2 = intl3.intl;
    stringResult = intl2.string(_modDef4434.l669D8);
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
