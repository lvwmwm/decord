// Module ID: 17931
// Function ID: 17932
// Name: isDateValidDateOfBirth
// Dependencies: [2172, 2]
// Exports: default

// Module 17931 (isDateValidDateOfBirth)
import _modDef2172 from "module_2172" /* 2172 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/experiment/isDateValidDateOfBirth.tsx");

export default function isDateValidDateOfBirth(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    const obj = _modDef2172();
    tmp = obj.diff(arg0, "days") >= 1;
  }
  return tmp;
};
