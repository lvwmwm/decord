// Module ID: 5504
// Function ID: 5505
// Name: copySymbols
// Dependencies: [5497, 658]

// Module 5504 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5497 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
