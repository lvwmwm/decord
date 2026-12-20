// Module ID: 18586
// Function ID: 18587
// Name: isDateValidDateOfBirth
// Dependencies: [2177, 2]
// Exports: default

// Module 18586 (isDateValidDateOfBirth)
import _modDef2177 from "module_2177" /* 2177 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/experiment/isDateValidDateOfBirth.tsx");

export default function isDateValidDateOfBirth(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    const obj = _modDef2177();
    tmp = obj.diff(arg0, "days") >= 1;
  }
  return tmp;
};
