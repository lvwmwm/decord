// Module ID: 18721
// Function ID: 18722
// Name: isDateValidDateOfBirth
// Dependencies: [2178, 2]
// Exports: default

// Module 18721 (isDateValidDateOfBirth)
import _modDef2178 from "module_2178" /* 2178 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/experiment/isDateValidDateOfBirth.tsx");

export default function isDateValidDateOfBirth(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    const obj = _modDef2178();
    tmp = obj.diff(arg0, "days") >= 1;
  }
  return tmp;
};
