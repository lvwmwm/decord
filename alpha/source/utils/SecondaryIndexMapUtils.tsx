// Module ID: 6256
// Function ID: 6257
// Name: SecondaryIndexMapUtils
// Dependencies: [1348, 2]
// Exports: isVersionEqual

// Module 6256 (SecondaryIndexMapUtils)
import _modDef1348 from "module_1348" /* 1348 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("utils/SecondaryIndexMapUtils.tsx");

export function isVersionEqual(arg0, arg1) {
  let tmp;
  let tmp2;
  let tmp3;
  let tmp4;
  [tmp, tmp2] = arg0;
  [tmp3, tmp4] = arg1;
  const tmp5 = tmp2 === tmp4 && _modDef1348(tmp, tmp3);
  return tmp5;
}
