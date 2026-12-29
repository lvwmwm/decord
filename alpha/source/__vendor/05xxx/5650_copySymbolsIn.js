// Module ID: 5650
// Function ID: 5651
// Name: copySymbolsIn
// Dependencies: [5651, 5653]

// Module 5650 (copySymbolsIn)
import copyObject from "copyObject" /* 5651 */;
import _mod5653 from "module_5653" /* 5653 */;


export default function copySymbolsIn(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, _mod5653(arg0), arg1);
};
