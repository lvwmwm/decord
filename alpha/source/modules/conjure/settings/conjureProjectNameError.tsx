// Module ID: 19400
// Function ID: 19401
// Name: conjureProjectNameError
// Dependencies: [1114, 4462, 5482, 2]
// Exports: conjureProjectNameError

// Module 19400 (conjureProjectNameError)
import intl3 from "intl" /* 1114 */;
import _modDef4462 from "module_4462" /* 4462 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5482 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/settings/conjureProjectNameError.tsx");

export function conjureProjectNameError(trimmed) {
  let stringResult;
  if ("" === trimmed) {
    const intl2 = intl3.intl;
    stringResult = intl2.string(_modDef4462.l669D8);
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
