// Module ID: 18158
// Function ID: 18159
// Name: isDateValidDateOfBirth
// Dependencies: [2175, 2]
// Exports: default

// Module 18158 (isDateValidDateOfBirth)
import _modDef2175 from "module_2175" /* 2175 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/experiment/isDateValidDateOfBirth.tsx");

export default function isDateValidDateOfBirth(arg0) {
  let tmp = null != arg0;
  if (tmp) {
    const obj = _modDef2175();
    tmp = obj.diff(arg0, "days") >= 1;
  }
  return tmp;
};
