// Module ID: 5903
// Function ID: 5904
// Name: copySymbols
// Dependencies: [5896, 658]

// Module 5903 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5896 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
