// Module ID: 5575
// Function ID: 5576
// Name: copySymbols
// Dependencies: [5568, 658]

// Module 5575 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5568 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
