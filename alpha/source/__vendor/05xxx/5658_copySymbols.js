// Module ID: 5658
// Function ID: 5659
// Name: copySymbols
// Dependencies: [5651, 658]

// Module 5658 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5651 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
