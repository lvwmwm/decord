// Module ID: 11172
// Function ID: 11173
// Name: conjureSettingsSaveError
// Dependencies: [1114, 4499, 2]
// Exports: conjureSettingsSaveErrorMessage

// Module 11172 (conjureSettingsSaveError)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import size from "module_2" /* 2 */;

function parseConjureSettingsSaveError(detail, arr) {
  let intl;
  if (detail instanceof ConjureSettingsSaveError) {
    if (null != detail.detail) {
      const match = re3.exec(detail.detail);
      if (null != match) {
        let closure_0 = tmp3;
        let found;
        if (arr != null) {
          found = arr.find((key) => key.key === closure_0);
        }
        if (null != found) {
          const detail1 = detail.detail;
          const _HermesInternal = HermesInternal;
          detail = "\"" + found.label + "\"" + detail1.slice(match[0].length - 1);
        } else {
          detail = detail.detail;
        }
        return { message: detail, fieldKey: match[1] };
      } else {
        return { message: detail.detail, fieldKey: null };
      }
    }
  }
  const obj3 = { message: intl.string(_modDef4499["A5TC+K"]), fieldKey: null };
  intl = intl2.intl;
  return obj3;
}
const re3 = /^(?:secret )?"([A-Z][A-Z0-9_]{0,63})" /;
class ConjureSettingsSaveError extends Error {
  constructor(status, detail) {
    const tmp3 = new tmp(concat(status, ")"), tmp2, concat);
    tmp3.status = status;
    tmp3.detail = detail;
    return tmp3;
  }
}
const result = size.fileFinishedImporting("modules/conjure/settings/conjureSettingsSaveError.tsx");

export { ConjureSettingsSaveError };
export { parseConjureSettingsSaveError };
export function conjureSettingsSaveErrorMessage(detail, arr) {
  return parseConjureSettingsSaveError(detail, arr).message;
}
