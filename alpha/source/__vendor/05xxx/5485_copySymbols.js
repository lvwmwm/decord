// Module ID: 5485
// Function ID: 5486
// Name: copySymbols
// Dependencies: [5478, 658]

// Module 5485 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5478 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
