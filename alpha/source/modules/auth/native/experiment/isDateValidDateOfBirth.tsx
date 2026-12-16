// Module ID: 18370
// Function ID: 18371
// Name: isDateValidDateOfBirth
// Dependencies: [2176, 2]
// Exports: default

// Module 18370 (isDateValidDateOfBirth)
import _modDef2176 from "module_2176" /* 2176 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/experiment/isDateValidDateOfBirth.tsx");

export default function isDateValidDateOfBirth(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    const obj = _modDef2176();
    tmp = obj.diff(arg0, "days") >= 1;
  }
  return tmp;
};
