// Module ID: 5421
// Function ID: 5422
// Name: copySymbols
// Dependencies: [5414, 658]

// Module 5421 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5414 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
