// Module ID: 18134
// Function ID: 18135
// Name: isDateValidDateOfBirth
// Dependencies: [2174, 2]
// Exports: default

// Module 18134 (isDateValidDateOfBirth)
import _modDef2174 from "module_2174" /* 2174 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/experiment/isDateValidDateOfBirth.tsx");

export default function isDateValidDateOfBirth(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    const obj = _modDef2174();
    tmp = obj.diff(arg0, "days") >= 1;
  }
  return tmp;
};
