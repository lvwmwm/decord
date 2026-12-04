// Module ID: 17994
// Function ID: 17995
// Name: isDateValidDateOfBirth
// Dependencies: [2173, 2]
// Exports: default

// Module 17994 (isDateValidDateOfBirth)
import _modDef2173 from "module_2173" /* 2173 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/experiment/isDateValidDateOfBirth.tsx");

export default function isDateValidDateOfBirth(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    const obj = _modDef2173();
    tmp = obj.diff(arg0, "days") >= 1;
  }
  return tmp;
};
