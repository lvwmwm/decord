// Module ID: 5500
// Function ID: 5501
// Name: copySymbolsIn
// Dependencies: [5501, 5503]

// Module 5500 (copySymbolsIn)
import copyObject from "copyObject" /* 5501 */;
import _mod5503 from "module_5503" /* 5503 */;


export default function copySymbolsIn(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, _mod5503(arg0), arg1);
};
