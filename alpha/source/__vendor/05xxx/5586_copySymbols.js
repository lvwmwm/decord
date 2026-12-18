// Module ID: 5586
// Function ID: 5587
// Name: copySymbols
// Dependencies: [5579, 658]

// Module 5586 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5579 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
